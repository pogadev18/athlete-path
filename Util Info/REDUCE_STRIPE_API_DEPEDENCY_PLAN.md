# Database Caching Implementation Plan (Drizzle ORM)

## Reducing Stripe API Dependency for AthletePath.pro

This document outlines the strategy for implementing database caching to reduce Stripe API dependency in the campaign progress tracking system using Drizzle ORM.

## Background

Currently, AthletePath.pro relies directly on Stripe API calls to fetch payment data and calculate campaign progress. As the platform grows, this approach may encounter:

- Stripe API rate limits
- Performance bottlenecks
- Dependency on external service availability
- Increased costs and latency

This plan proposes a phased approach to introduce database caching while maintaining real-time data accuracy.

## Implementation Phases

### Phase 1: Database Schema and Initial Webhook Integration

**Estimated Timeline: 1-2 weeks**

#### 1.1 Database Schema Design

```typescript
// Add to schema.ts

import { pgTable, serial, text, timestamp, numeric, index, json, boolean } from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'

// Payment records for each successful Stripe transaction
export const payments = pgTable(
  'ap_payments',
  {
    id: serial('id').primaryKey(),
    createdAt: timestamp('created_at', { mode: 'date' }).defaultNow().notNull(),
    stripePaymentIntentId: text('stripe_payment_intent_id').notNull().unique(),
    campaignId: text('campaign_id').notNull(),
    amount: numeric('amount', { precision: 10, scale: 2 }).notNull(),
    platformFee: numeric('platform_fee', { precision: 10, scale: 2 }).notNull(),
    stripeFee: numeric('stripe_fee', { precision: 10, scale: 2 }),
    netAmount: numeric('net_amount', { precision: 10, scale: 2 }).notNull(),
    currency: text('currency').default('eur').notNull(),
    status: text('status').notNull(), // 'succeeded', 'failed', 'processing'
    customerEmail: text('customer_email'),
    customerStripeId: text('customer_stripe_id'),
    metadata: json('metadata')
  },
  (table) => ({
    campaignIdIdx: index('payments_campaign_id_idx').on(table.campaignId),
    createdAtIdx: index('payments_created_at_idx').on(table.createdAt)
  })
)

// Aggregated campaign statistics for quick access
export const campaignStats = pgTable(
  'ap_campaign_stats',
  {
    id: serial('id').primaryKey(),
    campaignId: text('campaign_id').notNull().unique(),
    amountRaised: numeric('amount_raised', { precision: 10, scale: 2 }).notNull().default('0'),
    netAmount: numeric('net_amount', { precision: 10, scale: 2 }).notNull().default('0'),
    supporterCount: serial('supporter_count').notNull().default(0),
    lastUpdated: timestamp('last_updated', { mode: 'date' }).defaultNow().notNull(),
    lastSyncWithStripe: timestamp('last_sync_with_stripe', { mode: 'date' }).defaultNow().notNull()
  },
  (table) => ({
    campaignIdIdx: index('campaign_stats_campaign_id_idx').on(table.campaignId)
  })
)

// Campaign data model (if you don't already have one)
export const campaigns = pgTable('ap_campaigns', {
  id: serial('id').primaryKey(),
  campaignId: text('campaign_id').notNull().unique(), // External ID used in URLs/Stripe
  athleteName: text('athlete_name').notNull(),
  sport: text('sport').notNull(),
  objective: text('objective').notNull(),
  totalNeeded: numeric('total_needed', { precision: 10, scale: 2 }).notNull(),
  startDate: timestamp('start_date', { mode: 'date' }).defaultNow().notNull(),
  endDate: timestamp('end_date', { mode: 'date' }).notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  imagePath: text('image_path')
})

// Define relationships
export const campaignRelations = relations(campaigns, ({ many }) => ({
  payments: many(payments)
}))

export const paymentRelations = relations(payments, ({ one }) => ({
  campaign: one(campaigns, {
    fields: [payments.campaignId],
    references: [campaigns.campaignId]
  })
}))

// Export types
export type Payment = typeof payments.$inferSelect
export type NewPayment = typeof payments.$inferInsert

export type CampaignStat = typeof campaignStats.$inferSelect
export type NewCampaignStat = typeof campaignStats.$inferInsert

export type Campaign = typeof campaigns.$inferSelect
export type NewCampaign = typeof campaigns.$inferInsert
```

#### 1.2 Webhook Handler Update

Modify the Stripe webhook handler to store payment data:

```typescript
// app/api/webhooks/stripe/route.ts

import { env } from '@/env'
import { stripe } from '@/lib/stripe'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import type Stripe from 'stripe'
import { db } from '@/lib/db'
import { payments, campaignStats } from '@/db/schema'
import { eq } from 'drizzle-orm'

export async function POST(req: Request) {
  const body = await req.text()
  const signature = headers().get('Stripe-Signature') as string

  if (!signature) {
    console.error('No Stripe signature found in headers')
    return new Response('Webhook Error: No Stripe signature found in headers', { status: 400 })
  }

  let event: Stripe.Event

  try {
    // Important: Pass the raw body text exactly as received
    event = stripe.webhooks.constructEvent(body, signature, env.STRIPE_WEBHOOK_SECRET)
  } catch (error) {
    return new Response(`Webhook Error: ${error instanceof Error ? error.message : 'Unknown error'}`, { status: 400 })
  }

  try {
    switch (event.type) {
      // Handle successful payments for campaign donations
      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent
        const campaignId = paymentIntent.metadata?.campaignId
        const athleteName = paymentIntent.metadata?.athleteName

        if (campaignId) {
          console.log(`🎉 Payment succeeded for campaign: ${campaignId}, athlete: ${athleteName || 'Unknown'}`)
          console.log(`💰 Amount: ${paymentIntent.amount / 100} ${paymentIntent.currency.toUpperCase()}`)

          try {
            // Process payment and update stats
            await recordPayment(paymentIntent)
          } catch (dbError) {
            console.error('Failed to record payment in database:', dbError)
            // Continue even if database operation fails - don't block webhook
          }

          // Invalidate any cached data for this campaign to refresh the UI
          revalidatePath(`/campaign/${campaignId}`)
          revalidatePath(`/`)
        }
        break
      }

      // Handle checkout session completed
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        const campaignId = session.metadata?.campaignId

        if (campaignId) {
          console.log(`✅ Checkout completed for campaign: ${campaignId}`)

          // If the session has a payment_intent, fetch and record it
          if (session.payment_intent && typeof session.payment_intent === 'string') {
            try {
              const paymentIntent = await stripe.paymentIntents.retrieve(session.payment_intent)
              await recordPayment(paymentIntent)
            } catch (error) {
              console.error('Failed to process checkout session payment:', error)
            }
          }

          revalidatePath(`/campaign/${campaignId}`)
          revalidatePath(`/`)
        }
        break
      }

      // Other event handlers...
    }

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error(`Error processing webhook event ${event.type}:`, error)

    // Still return 200 to prevent Stripe from retrying
    return new Response(JSON.stringify({ received: true, error: 'Processing error' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    })
  }
}

// Helper function to record payment and update stats
async function recordPayment(paymentIntent: Stripe.PaymentIntent) {
  if (paymentIntent.status !== 'succeeded' || !paymentIntent.metadata?.campaignId) {
    return
  }

  const campaignId = paymentIntent.metadata.campaignId
  const amount = paymentIntent.amount / 100
  const platformFee = amount * 0.2 // 20% platform fee

  // Calculate Stripe fee (use actual fee if available, otherwise estimate)
  let stripeFee = 0
  if (
    paymentIntent.latest_charge &&
    typeof paymentIntent.latest_charge !== 'string' &&
    'fee' in paymentIntent.latest_charge
  ) {
    stripeFee = (paymentIntent.latest_charge.fee || 0) / 100
  } else {
    // Approximate Stripe fee: 1.4% + €0.25
    stripeFee = amount * 0.014 + 0.25
  }

  const netAmount = amount - platformFee - stripeFee

  // Start a transaction to ensure data consistency
  await db.transaction(async (tx) => {
    // 1. Record the payment
    await tx.insert(payments).values({
      stripePaymentIntentId: paymentIntent.id,
      campaignId,
      amount,
      platformFee,
      stripeFee,
      netAmount,
      currency: paymentIntent.currency,
      status: paymentIntent.status,
      customerEmail: getCustomerEmail(paymentIntent),
      customerStripeId: typeof paymentIntent.customer === 'string' ? paymentIntent.customer : null,
      metadata: paymentIntent.metadata
    })

    // 2. Update campaign stats
    const existingStats = await tx.select().from(campaignStats).where(eq(campaignStats.campaignId, campaignId))

    if (existingStats.length > 0) {
      // Update existing stats
      await tx
        .update(campaignStats)
        .set({
          amountRaised: Number(existingStats[0].amountRaised) + amount,
          netAmount: Number(existingStats[0].netAmount) + netAmount,
          supporterCount: existingStats[0].supporterCount + 1,
          lastUpdated: new Date()
        })
        .where(eq(campaignStats.campaignId, campaignId))
    } else {
      // Create new stats record
      await tx.insert(campaignStats).values({
        campaignId,
        amountRaised: amount,
        netAmount,
        supporterCount: 1,
        lastUpdated: new Date(),
        lastSyncWithStripe: new Date()
      })
    }
  })

  console.log(`✅ Recorded payment ${paymentIntent.id} for campaign ${campaignId}`)
}

// Helper to extract customer email from payment intent
function getCustomerEmail(paymentIntent: Stripe.PaymentIntent): string | null {
  // Try to get email from receipt email
  if (paymentIntent.receipt_email) {
    return paymentIntent.receipt_email
  }

  // Try to get from charges
  if (paymentIntent.charges?.data && paymentIntent.charges.data.length > 0) {
    const charge = paymentIntent.charges.data[0]
    if (charge.billing_details?.email) {
      return charge.billing_details.email
    }
  }

  return null
}
```

#### 1.3 Migration Plan

1. Create the new database tables using Drizzle's migration tools
   ```bash
   npm run drizzle:generate
   npm run drizzle:migrate
   ```
2. Deploy webhook changes
3. Backfill existing data (manual process - see Phase 2)

### Phase 2: Hybrid Model and Data Backfill

**Estimated Timeline: 1-2 weeks**

#### 2.1 Hybrid Data Fetching

Modify the `getCampaignProgress` function to try database first, with Stripe API as fallback:

```typescript
// lib/services/stripe-campaign-service.ts

import { stripe } from '@/lib/stripe'
import { db } from '@/lib/db'
import { campaignStats } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { PublicError } from '@/use-cases/errors'
import { cache } from 'react'

export type CampaignProgressData = {
  amountRaised: number
  netAmountForAthlete: number
  progressPercentage: number
  supporterCount: number
  totalNeeded: number
}

const PLATFORM_FEE_PERCENTAGE = 20 // 20%

export const getCampaignProgress = cache(
  async (campaignId: string, totalNeeded: number): Promise<CampaignProgressData> => {
    if (!campaignId) {
      throw new PublicError('Invalid campaign ID')
    }

    try {
      // 1. Try to get data from database first
      const stats = await db.select().from(campaignStats).where(eq(campaignStats.campaignId, campaignId))

      // If we have database stats, use them
      if (stats.length > 0) {
        const dbStats = stats[0]

        // Check if data is fresh (less than 1 hour old)
        if (isDataFresh(dbStats.lastUpdated)) {
          return {
            amountRaised: Number(dbStats.amountRaised),
            netAmountForAthlete: Number(dbStats.netAmount),
            progressPercentage: Math.min((Number(dbStats.amountRaised) / totalNeeded) * 100, 100),
            supporterCount: dbStats.supporterCount,
            totalNeeded
          }
        }

        // Data exists but is stale - we'll still use it but trigger a background refresh
        // This keeps the UI responsive while ensuring data eventually becomes fresh
        refreshCampaignDataFromStripe(campaignId).catch(console.error)

        return {
          amountRaised: Number(dbStats.amountRaised),
          netAmountForAthlete: Number(dbStats.netAmount),
          progressPercentage: Math.min((Number(dbStats.amountRaised) / totalNeeded) * 100, 100),
          supporterCount: dbStats.supporterCount,
          totalNeeded
        }
      }

      // 2. Fallback to Stripe API if no database data
      return fetchFromStripe(campaignId, totalNeeded)
    } catch (error) {
      console.error('Error fetching campaign progress from database:', error)

      // Fallback to Stripe API on any database error
      return fetchFromStripe(campaignId, totalNeeded)
    }
  }
)

// Helper to check if data is fresh (e.g., less than 1 hour old)
function isDataFresh(lastUpdated: Date): boolean {
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000)
  return lastUpdated > oneHourAgo
}

// Existing Stripe API fetching logic moved to a separate function
async function fetchFromStripe(campaignId: string, totalNeeded: number): Promise<CampaignProgressData> {
  try {
    const paymentIntents = await stripe.paymentIntents.list({
      limit: 100,
      expand: ['data.latest_charge'],
      metadata: {
        campaignId: campaignId
      }
    })

    const campaignPaymentIntents = paymentIntents.data.filter(
      (paymentIntent) => paymentIntent.metadata?.campaignId === campaignId && paymentIntent.status === 'succeeded'
    )

    // Calculate total amount (in EUR cents)
    const totalAmountInCents = campaignPaymentIntents.reduce((sum, pi) => sum + pi.amount, 0)

    // Calculate total amount in EUR
    const amountRaised = totalAmountInCents / 100

    // Calculate platform fee
    const platformFee = (amountRaised * PLATFORM_FEE_PERCENTAGE) / 100

    // Calculate Stripe fees
    let stripeFees = 0
    for (const pi of campaignPaymentIntents) {
      if (pi.latest_charge && typeof pi.latest_charge !== 'string' && 'fee' in pi.latest_charge) {
        stripeFees += (typeof pi.latest_charge.fee === 'number' ? pi.latest_charge.fee : 0) / 100
      } else {
        // Approximate Stripe fee: 1.4% + €0.25
        stripeFees += (pi.amount / 100) * 0.014 + 0.25
      }
    }

    // Net amount the athlete receives
    const netAmountForAthlete = amountRaised - platformFee - stripeFees

    // Calculate progress percentage, capped at 100%
    const progressPercentage = Math.min((amountRaised / totalNeeded) * 100, 100)

    // Count unique supporters
    const supporterEmails = new Set()
    const supporterIds = new Set()

    for (const pi of campaignPaymentIntents) {
      const customer = pi.customer
      const email = pi.receipt_email

      if (customer) supporterIds.add(customer)
      if (email) supporterEmails.add(email)
    }

    const supporterCount = Math.max(supporterEmails.size, supporterIds.size)

    // Store this fresh data in our database for future queries
    try {
      await storeStripeDataInDatabase(campaignId, amountRaised, netAmountForAthlete, supporterCount)
    } catch (dbError) {
      // Log but don't fail if we can't store the data
      console.error('Failed to store Stripe data in database:', dbError)
    }

    return {
      amountRaised,
      netAmountForAthlete,
      progressPercentage,
      supporterCount,
      totalNeeded
    }
  } catch (error) {
    console.error('Error fetching campaign progress from Stripe:', error)

    // Return default values in case of error
    return {
      amountRaised: 0,
      netAmountForAthlete: 0,
      progressPercentage: 0,
      supporterCount: 0,
      totalNeeded
    }
  }
}

// Store Stripe-fetched data in our database for future queries
async function storeStripeDataInDatabase(
  campaignId: string,
  amountRaised: number,
  netAmount: number,
  supporterCount: number
): Promise<void> {
  const stats = await db.select().from(campaignStats).where(eq(campaignStats.campaignId, campaignId))

  if (stats.length > 0) {
    // Update existing stats
    await db
      .update(campaignStats)
      .set({
        amountRaised,
        netAmount,
        supporterCount,
        lastUpdated: new Date(),
        lastSyncWithStripe: new Date()
      })
      .where(eq(campaignStats.campaignId, campaignId))
  } else {
    // Create new stats record
    await db.insert(campaignStats).values({
      campaignId,
      amountRaised,
      netAmount,
      supporterCount,
      lastUpdated: new Date(),
      lastSyncWithStripe: new Date()
    })
  }
}

// Function to refresh campaign data from Stripe in the background
async function refreshCampaignDataFromStripe(campaignId: string): Promise<void> {
  try {
    // We need to lookup the total needed amount
    const campaign = await db
      .select({ totalNeeded: campaigns.totalNeeded })
      .from(campaigns)
      .where(eq(campaigns.campaignId, campaignId))
      .limit(1)

    if (campaign.length === 0) {
      throw new Error(`Campaign not found: ${campaignId}`)
    }

    // Fetch fresh data from Stripe
    const totalNeeded = Number(campaign[0].totalNeeded)
    await fetchFromStripe(campaignId, totalNeeded)

    console.log(`✅ Successfully refreshed data for campaign ${campaignId}`)
  } catch (error) {
    console.error(`Failed to refresh campaign data for ${campaignId}:`, error)
  }
}
```

#### 2.2 Data Backfill Script

Create a script to backfill historical payment data:

```typescript
// scripts/backfill-payment-data.ts

import { db } from '@/lib/db'
import { payments, campaignStats } from '@/db/schema'
import { eq } from 'drizzle-orm'
import Stripe from 'stripe'
import { env } from '@/env'

const stripe = new Stripe(env.STRIPE_SECRET_KEY)

async function backfillPaymentData() {
  console.log('Starting payment data backfill...')

  // 1. Get all campaigns
  const campaigns = await db.select().from(campaigns)

  for (const campaign of campaigns) {
    console.log(`Processing campaign: ${campaign.campaignId}`)

    try {
      // 2. Fetch all payments for this campaign from Stripe
      let hasMore = true
      let startingAfter: string | undefined
      const processedPayments = new Set<string>()

      while (hasMore) {
        const paymentIntents = await stripe.paymentIntents.list({
          limit: 100,
          starting_after: startingAfter,
          expand: ['data.latest_charge'],
          metadata: { campaignId: campaign.campaignId }
        })

        // Process each payment intent
        for (const pi of paymentIntents.data) {
          if (pi.status === 'succeeded') {
            processedPayments.add(pi.id)

            // Check if payment already exists
            const existingPayment = await db
              .select()
              .from(payments)
              .where(eq(payments.stripePaymentIntentId, pi.id))
              .limit(1)

            if (existingPayment.length === 0) {
              // Calculate amounts
              const amount = pi.amount / 100
              const platformFee = amount * 0.2 // 20% platform fee

              // Calculate Stripe fee
              let stripeFee = 0
              if (pi.latest_charge && typeof pi.latest_charge !== 'string' && 'fee' in pi.latest_charge) {
                stripeFee = (pi.latest_charge.fee || 0) / 100
              } else {
                // Approximate Stripe fee: 1.4% + €0.25
                stripeFee = amount * 0.014 + 0.25
              }

              const netAmount = amount - platformFee - stripeFee

              // Get customer email
              let customerEmail = pi.receipt_email
              if (!customerEmail && pi.charges?.data && pi.charges.data.length > 0) {
                customerEmail = pi.charges.data[0].billing_details?.email || null
              }

              // Create payment record
              await db.insert(payments).values({
                stripePaymentIntentId: pi.id,
                campaignId: campaign.campaignId,
                amount,
                platformFee,
                stripeFee,
                netAmount,
                currency: pi.currency,
                status: pi.status,
                customerEmail,
                customerStripeId: typeof pi.customer === 'string' ? pi.customer : null,
                metadata: pi.metadata,
                createdAt: new Date(pi.created * 1000) // Use original creation time
              })

              console.log(`Created payment record for: ${pi.id}`)
            }
          }
        }

        // Check if there are more payments to fetch
        hasMore = paymentIntents.has_more
        if (hasMore && paymentIntents.data.length > 0) {
          startingAfter = paymentIntents.data[paymentIntents.data.length - 1].id
        }
      }

      // 3. Update campaign stats based on all processed payments
      await updateCampaignStats(campaign.campaignId)
      console.log(`Processed ${processedPayments.size} payments for campaign ${campaign.campaignId}`)
    } catch (error) {
      console.error(`Error processing campaign ${campaign.campaignId}:`, error)
    }
  }

  console.log('Backfill complete!')
}

async function updateCampaignStats(campaignId: string) {
  // Calculate aggregate data from payments table
  const result = await db
    .select({
      totalAmount: sql`sum(${payments.amount})`,
      totalNetAmount: sql`sum(${payments.netAmount})`,
      supporterCount: sql`count(distinct ${payments.customerEmail})`
    })
    .from(payments)
    .where(eq(payments.campaignId, campaignId))

  const amountRaised = result[0]?.totalAmount || 0
  const netAmount = result[0]?.totalNetAmount || 0
  const supporterCount = result[0]?.supporterCount || 0

  // Update or create stats record
  const existingStats = await db.select().from(campaignStats).where(eq(campaignStats.campaignId, campaignId))

  if (existingStats.length > 0) {
    await db
      .update(campaignStats)
      .set({
        amountRaised,
        netAmount,
        supporterCount,
        lastUpdated: new Date(),
        lastSyncWithStripe: new Date()
      })
      .where(eq(campaignStats.campaignId, campaignId))
  } else {
    await db.insert(campaignStats).values({
      campaignId,
      amountRaised,
      netAmount,
      supporterCount,
      lastUpdated: new Date(),
      lastSyncWithStripe: new Date()
    })
  }

  console.log(`Updated stats for campaign ${campaignId}`)
}

// Start the backfill process
backfillPaymentData()
  .catch(console.error)
  .finally(() => {
    console.log('Script execution completed')
    process.exit(0)
  })
```

#### 2.3 Testing Plan

1. Verify webhook processing with test payments
2. Run backfill script on staging environment
3. Compare database stats with Stripe data
4. Test hybrid fetching with various scenarios

### Phase 3: Full Database Integration and Reconciliation

**Estimated Timeline: 2 weeks**

#### 3.1 Scheduled Reconciliation Job

Create a regular job to ensure database and Stripe remain in sync:

```typescript
// lib/scheduled-tasks/reconcile-stripe-data.ts

import { db } from '@/lib/db'
import { payments, campaignStats, campaigns } from '@/db/schema'
import { eq, gt, and } from 'drizzle-orm'
import { env } from '@/env'
import Stripe from 'stripe'

const stripe = new Stripe(env.STRIPE_SECRET_KEY)

export async function reconcileStripeData() {
  console.log('Starting Stripe data reconciliation...')

  // 1. Get all campaigns
  const allCampaigns = await db.select().from(campaigns)

  for (const campaign of allCampaigns) {
    console.log(`Reconciling campaign: ${campaign.campaignId}`)

    try {
      // Find latest payment timestamp in database
      const latestPayment = await db
        .select({ created: payments.createdAt })
        .from(payments)
        .where(eq(payments.campaignId, campaign.campaignId))
        .orderBy(payments.createdAt, 'desc')
        .limit(1)

      // Set a time buffer to account for delayed webhooks (24 hours)
      const createdAfter =
        latestPayment.length > 0 ? Math.floor(latestPayment[0].created.getTime() / 1000) - 86400 : undefined

      // Fetch payments created after the latest one we have
      const paymentIntents = await stripe.paymentIntents.list({
        limit: 100,
        created: createdAfter ? { gt: createdAfter } : undefined,
        expand: ['data.latest_charge'],
        metadata: { campaignId: campaign.campaignId }
      })

      let newPaymentsFound = 0

      // Process missing payments
      for (const pi of paymentIntents.data) {
        if (pi.status === 'succeeded') {
          // Check if payment already exists
          const existingPayment = await db
            .select()
            .from(payments)
            .where(eq(payments.stripePaymentIntentId, pi.id))
            .limit(1)

          if (existingPayment.length === 0) {
            // Calculate amounts
            const amount = pi.amount / 100
            const platformFee = amount * 0.2 // 20% platform fee

            // Calculate Stripe fee
            let stripeFee = 0
            if (pi.latest_charge && typeof pi.latest_charge !== 'string' && 'fee' in pi.latest_charge) {
              stripeFee = (pi.latest_charge.fee || 0) / 100
            } else {
              // Approximate Stripe fee: 1.4% + €0.25
              stripeFee = amount * 0.014 + 0.25
            }

            const netAmount = amount - platformFee - stripeFee

            // Get customer email
            let customerEmail = pi.receipt_email
            if (!customerEmail && pi.charges?.data && pi.charges.data.length > 0) {
              customerEmail = pi.charges.data[0].billing_details?.email || null
            }

            // Create payment record
            await db.insert(payments).values({
              stripePaymentIntentId: pi.id,
              campaignId: campaign.campaignId,
              amount,
              platformFee,
              stripeFee,
              netAmount,
              currency: pi.currency,
              status: pi.status,
              customerEmail,
              customerStripeId: typeof pi.customer === 'string' ? pi.customer : null,
              metadata: pi.metadata,
              createdAt: new Date(pi.created * 1000) // Use original creation time
            })

            newPaymentsFound++
          }
        }
      }

      // Update campaign stats if new payments were found
      if (newPaymentsFound > 0) {
        await updateCampaignStats(campaign.campaignId)
        console.log(`Found and processed ${newPaymentsFound} new payments for campaign ${campaign.campaignId}`)
      }

      // Update last sync timestamp even if no new payments found
      const statsRecord = await db
        .select()
        .from(campaignStats)
        .where(eq(campaignStats.campaignId, campaign.campaignId))
        .limit(1)

      if (statsRecord.length > 0) {
        await db
          .update(campaignStats)
          .set({ lastSyncWithStripe: new Date() })
          .where(eq(campaignStats.campaignId, campaign.campaignId))
      } else if (newPaymentsFound === 0) {
        // Create empty stats record if it doesn't exist and no payments found
        await db.insert(campaignStats).values({
          campaignId: campaign.campaignId,
          amountRaised: 0,
          netAmount: 0,
          supporterCount: 0,
          lastUpdated: new Date(),
          lastSyncWithStripe: new Date()
        })
      }
    } catch (error) {
      console.error(`Error reconciling campaign ${campaign.campaignId}:`, error)
    }
  }

  console.log('Reconciliation complete!')
}

// Helper function to update campaign stats
async function updateCampaignStats(campaignId: string) {
  // Same implementation as in the backfill script
  // ...
}
```

#### 3.2 Configure Scheduled Jobs

Set up a scheduled job using a service like Vercel Cron Jobs:

```typescript
// app/api/cron/reconcile-stripe/route.ts

import { reconcileStripeData } from '@/lib/scheduled-tasks/reconcile-stripe-data'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  // Check for authorization token (recommended for cron endpoints)
  const authHeader = request.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET_KEY}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    await reconcileStripeData()
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Failed to reconcile Stripe data:', error)
    return NextResponse.json({ error: 'Reconciliation failed' }, { status: 500 })
  }
}
```

Configure a Vercel Cron Job to run this endpoint daily:

```json
{
  "crons": [
    {
      "path": "/api/cron/reconcile-stripe",
      "schedule": "0 2 * * *"
    }
  ]
}
```

### Phase 4: Optimization and Monitoring

**Estimated Timeline: 1-2 weeks**

#### 4.1 Performance Monitoring

Implement monitoring for database and API operations:

```typescript
// lib/monitoring/performance.ts

import { env } from '@/env'

type OperationType = 'db_query' | 'stripe_api' | 'webhook' | 'server_action'

export function trackPerformance(type: OperationType, operation: string, durationMs: number) {
  // In development, log to console
  if (env.NODE_ENV === 'development') {
    console.log(`PERFORMANCE: ${type} - ${operation} took ${durationMs}ms`)
    return
  }

  // In production, you might want to send to a monitoring service
  // This is where you would integrate with services like Datadog, New Relic, etc.
  // Example with a simple fetch request to a monitoring endpoint:
  if (env.ENABLE_MONITORING === 'true' && env.MONITORING_ENDPOINT) {
    fetch(env.MONITORING_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type,
        operation,
        durationMs,
        timestamp: new Date().toISOString()
      })
      // Don't wait for response
    }).catch((error) => {
      console.error('Error sending performance data:', error)
    })
  }
}

// Usage wrapper for database operations
export async function measureDbOperation<T>(name: string, operation: () => Promise<T>): Promise<T> {
  const startTime = performance.now()
  try {
    return await operation()
  } finally {
    const duration = performance.now() - startTime
    trackPerformance('db_query', name, duration)
  }
}

// Usage wrapper for Stripe API calls
export async function measureStripeOperation<T>(name: string, operation: () => Promise<T>): Promise<T> {
  const startTime = performance.now()
  try {
    return await operation()
  } finally {
    const duration = performance.now() - startTime
    trackPerformance('stripe_api', name, duration)
  }
}
```

#### 4.2 Optimize Database Queries

Improve query performance using Drizzle's capabilities:

```typescript
// Example optimized query for campaign stats
async function getOptimizedCampaignStats(campaignId: string) {
  return measureDbOperation('getOptimizedCampaignStats', async () => {
    // Use a prepared statement for better performance
    const preparedQuery = db
      .select({
        totalAmount: sql`sum(${payments.amount})`,
        totalNetAmount: sql`sum(${payments.netAmount})`,
        uniqueEmails: sql`count(distinct ${payments.customerEmail})`,
        uniqueCustomers: sql`count(distinct ${payments.customerStripeId})`
      })
      .from(payments)
      .where(and(eq(payments.campaignId, campaignId), eq(payments.status, 'succeeded')))
      .prepare('campaign_stats_query')

    const result = await preparedQuery.execute()

    const amountRaised = Number(result[0]?.totalAmount || 0)
    const netAmount = Number(result[0]?.totalNetAmount || 0)

    // Calculate supporter count using the larger of the two unique counts
    const uniqueEmails = Number(result[0]?.uniqueEmails || 0)
    const uniqueCustomers = Number(result[0]?.uniqueCustomers || 0)
    const supporterCount = Math.max(uniqueEmails, uniqueCustomers)

    return {
      amountRaised,
      netAmount,
      supporterCount
    }
  })
}
```

#### 4.3 Advanced Analytics

Build more advanced analytics features using the database:

```typescript
// lib/services/campaign-analytics-service.ts

import { db } from '@/lib/db'
import { payments } from '@/db/schema'
import { eq, and, sql } from 'drizzle-orm'
import { measureDbOperation } from '@/lib/monitoring/performance'

type TimeRange = '7d' | '30d' | '90d' | 'all'

type DailyDonation = {
  date: string
  amount: number
  count: number
}

type CampaignAnalytics = {
  dailyDonations: DailyDonation[]
  totalRaised: number
  totalSupporters: number
  averageDonation: number
  largestDonation: number
  donationsByHour: Record<number, number>
}

export async function getCampaignAnalytics(
  campaignId: string,
  timeRange: TimeRange = 'all'
): Promise<CampaignAnalytics> {
  return measureDbOperation('getCampaignAnalytics', async () => {
    // Calculate date range filter
    const dateFilter = getDateFilter(timeRange)

    // Get all payments within the date range
    const campaignPayments = await db
      .select({
        amount: payments.amount,
        createdAt: payments.createdAt,
        email: payments.customerEmail
      })
      .from(payments)
      .where(
        and(eq(payments.campaignId, campaignId), eq(payments.status, 'succeeded'), dateFilter ? dateFilter : undefined)
      )

    // Group by day for chart data
    const dailyDonations = groupByDay(campaignPayments)

    // Calculate analytics
    const totalRaised = campaignPayments.reduce((sum, p) => sum + Number(p.amount), 0)

    // Count unique supporters
    const uniqueSupporters = new Set()
    campaignPayments.forEach((p) => {
      if (p.email) uniqueSupporters.add(p.email)
    })

    const totalSupporters = uniqueSupporters.size

    // Calculate average and max donation
    const averageDonation = totalSupporters > 0 ? Math.round((totalRaised / campaignPayments.length) * 100) / 100 : 0

    const largestDonation = campaignPayments.length > 0 ? Math.max(...campaignPayments.map((p) => Number(p.amount))) : 0

    // Group by hour of day
    const donationsByHour = groupByHour(campaignPayments)

    return {
      dailyDonations,
      totalRaised,
      totalSupporters,
      averageDonation,
      largestDonation,
      donationsByHour
    }
  })
}

// Helper functions
function getDateFilter(timeRange: TimeRange) {
  const now = new Date()

  switch (timeRange) {
    case '7d':
      const sevenDaysAgo = new Date(now)
      sevenDaysAgo.setDate(now.getDate() - 7)
      return sql`${payments.createdAt} >= ${sevenDaysAgo}`
    case '30d':
      const thirtyDaysAgo = new Date(now)
      thirtyDaysAgo.setDate(now.getDate() - 30)
      return sql`${payments.createdAt} >= ${thirtyDaysAgo}`
    case '90d':
      const ninetyDaysAgo = new Date(now)
      ninetyDaysAgo.setDate(now.getDate() - 90)
      return sql`${payments.createdAt} >= ${ninetyDaysAgo}`
    default:
      return null // All time
  }
}

function groupByDay(payments: { amount: any; createdAt: Date }[]): DailyDonation[] {
  // Group payments by day
  const dailyMap = new Map<string, { amount: number; count: number }>()

  payments.forEach((payment) => {
    const date = payment.createdAt.toISOString().split('T')[0] // YYYY-MM-DD
    const amount = Number(payment.amount)

    if (dailyMap.has(date)) {
      const current = dailyMap.get(date)!
      dailyMap.set(date, {
        amount: current.amount + amount,
        count: current.count + 1
      })
    } else {
      dailyMap.set(date, { amount, count: 1 })
    }
  })

  // Convert to array and sort by date
  const result: DailyDonation[] = Array.from(dailyMap).map(([date, data]) => ({
    date,
    amount: data.amount,
    count: data.count
  }))

  return result.sort((a, b) => a.date.localeCompare(b.date))
}

function groupByHour(payments: { createdAt: Date }[]): Record<number, number> {
  const hours: Record<number, number> = {}

  // Initialize all hours to zero
  for (let i = 0; i < 24; i++) {
    hours[i] = 0
  }

  // Count donations by hour
  payments.forEach((payment) => {
    const hour = payment.createdAt.getHours()
    hours[hour]++
  })

  return hours
}
```

## Risk Assessment and Mitigation

| Risk                    | Impact               | Mitigation                                              |
| ----------------------- | -------------------- | ------------------------------------------------------- |
| Webhook failures        | Missing payment data | Implement reconciliation job, error logging, and alerts |
| Database schema changes | Data inconsistency   | Use Drizzle migrations, keep backward compatibility     |
| Stripe API changes      | System failure       | Test with Stripe API versioning, monitor changes        |
| Data inconsistency      | Incorrect reporting  | Regular reconciliation, validation checks               |
| Performance issues      | Slow page loads      | Query optimization, indexing, monitoring                |

## Future Enhancements

1. **Real-time Updates**

   - Implement websockets for instant UI updates without page refresh

2. **Payment Analytics Dashboard**

   - Build visualization tools for campaign owners
   - Show donation patterns, peak times, etc.

3. **Supporter Management**

   - Track donor history and engagement
   - Implement donor recognition features

4. **Machine Learning Integration**
   - Predict campaign success rates
   - Optimize donation page based on conversion data

## Rollback Plan

In case of critical issues:

1. Revert to direct Stripe API calls
2. Keep database tables but use them only for analytics
3. Maintain documented rollback procedures for each phase
