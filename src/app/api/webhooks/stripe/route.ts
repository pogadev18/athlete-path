import { env } from '@/env'
import { stripe } from '@/lib/stripe'
import { headers } from 'next/headers'
import type Stripe from 'stripe'
// import { createSubscriptionUseCase, updateSubscriptionUseCase } from '@/use-cases/subscriptions'
import {
  createCampaignPaymentUseCase,
  updateCampaignPaymentUseCase,
  checkPaymentExistsUseCase,
  getCampaignProgressUseCase
} from '@/use-cases/campaign-payments'
import { getUser } from '@/data-access/users'
import { sendEmail } from '@/lib/send-email'
import CampaignCompletedEmail from '@/emails/campaign-completed'
import { revalidateTag } from 'next/cache'
import { database } from '@/db'
import { campaigns } from '@/db/schema'
import { eq } from 'drizzle-orm'

function getCustomFieldValue(session: Stripe.Checkout.Session, fieldKey: string): string | null {
  if (!session.custom_fields || !Array.isArray(session.custom_fields)) {
    return null
  }

  const field = session.custom_fields.find((field) => field.key === fieldKey)

  if (!field) {
    return null
  }

  // Handle different field types
  if ('dropdown' in field && field.dropdown) {
    return field.dropdown.value
  }

  if ('text' in field && field.text) {
    return field.text.value
  }

  return null
}

export async function POST(req: Request) {
  console.log('🔗 Webhook received!')
  const body = await req.text()
  const signature = headers().get('Stripe-Signature') as string

  if (!signature) {
    console.error('❌ No Stripe signature found in headers')
    return new Response('Webhook Error: No Stripe signature found in headers', { status: 400 })
  }

  let event: Stripe.Event

  try {
    // Important: Pass the raw body text exactly as received
    event = stripe.webhooks.constructEvent(body, signature, env.STRIPE_WEBHOOK_SECRET)
    console.log(`✅ Webhook event verified: ${event.type}`)
  } catch (error) {
    console.error(`❌ Webhook signature verification failed:`, error)
    return new Response(`Webhook Error: ${error instanceof Error ? error.message : 'Unknown error'}`, { status: 400 })
  }

  try {
    switch (event.type) {
      // Handle successful payments for campaign donations
      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent
        console.log(`💳 Payment intent succeeded: ${paymentIntent.id}`)
        console.log(`📋 Payment metadata:`, paymentIntent.metadata)
        
        const campaignId = paymentIntent.metadata?.campaignId
        const athleteName = paymentIntent.metadata?.athleteName

        if (campaignId) {
          console.log(`🎉 Payment succeeded for campaign: ${campaignId}, athlete: ${athleteName || 'Unknown'}`)
          console.log(`💰 Amount: ${paymentIntent.amount / 100} ${paymentIntent.currency.toUpperCase()}`)

          const paymentExists = await checkPaymentExistsUseCase(paymentIntent.id)
          console.log('PAYMENT EXISTS', paymentExists)
          if (!paymentExists) {
            try {
              await createCampaignPaymentUseCase({
                campaignId,
                paymentIntentId: paymentIntent.id,
                amountCents: paymentIntent.amount,
                customAmount: !!paymentIntent.metadata.customAmount,
                currency: paymentIntent.currency,
                athleteName: athleteName || '',
                customerEmail: paymentIntent.receipt_email || null,
                // Note: subscribedToNewsletter and donor info will be updated in checkout.session.completed
                paidAt: new Date(paymentIntent.created * 1000),
                createdAt: new Date()
              })
              console.log(`💾 Payment data stored in database for campaign: ${campaignId}`)
            } catch (error) {
              // Handle race condition where payment was inserted between check and insert
              const errorMessage = error instanceof Error ? error.message : String(error)
              if (errorMessage.includes('duplicate key value violates unique constraint') || 
                  errorMessage.includes('ap_campaign_payments_payment_intent_id_unique')) {
                console.log(`⚡ Race condition detected: Payment ${paymentIntent.id} was already inserted by another webhook call`)
                // Continue execution - this is not a real error, just a race condition
              } else {
                // Re-throw other errors
                console.error(`❌ Unexpected error creating payment record:`, error)
                throw error
              }
            }
          } else {
            console.log(`⏩ Payment ${paymentIntent.id} already exists in database, skipping insertion`)
          }

          // After recording payment, check if campaign is now completed
          try {
            // Get campaign details to check for completion
            const campaign = await database
              .select()
              .from(campaigns)
              .where(eq(campaigns.campaignId, campaignId))
              .limit(1)

            if (campaign[0] && campaign[0].status === 'active') {
              const targetAmountEur = campaign[0].targetAmountCents / 100
              const progress = await getCampaignProgressUseCase(campaignId, targetAmountEur)

              if (progress && progress.progressPercentage >= 100) {
                console.log(`[WEBHOOK] Campaign ${campaignId} reached 100% funding`)

                // Update campaign status immediately
                const completedAt = new Date()
                await database
                  .update(campaigns)
                  .set({
                    status: 'completed',
                    isRunning: false,
                    completedAt: completedAt,
                    updatedAt: completedAt
                  })
                  .where(eq(campaigns.campaignId, campaignId))

                console.log(`[WEBHOOK] Updated campaign ${campaignId} status to completed`)

                // Send completion email notification
                try {
                  // Get athlete details
                  const athlete = await getUser(campaign[0].userId)
                  if (athlete && athlete.email) {
                    const totalRaisedAmount = progress.amountRaised
                    const supportersCount = progress.supporterCount

                    // Send completed campaign email
                    await sendEmail({
                      email: athlete.email,
                      subject: `Felicitări! Campania ta "${campaign[0].title}" a fost finalizată cu succes!`,
                      body: CampaignCompletedEmail({
                        athleteId: athlete.id,
                        athleteName: athlete.fullName || athlete.email || 'Atlet',
                        campaignTitle: campaign[0].title,
                        campaignId: campaignId,
                        totalRaisedAmount,
                        supportersCount
                      })
                    })

                    console.log(`[WEBHOOK] Sent completion email to ${athlete.email} for campaign ${campaignId}`)
                  } else {
                    console.error(`[WEBHOOK] Cannot send completion email for campaign ${campaignId}: athlete not found or no email`)
                  }
                } catch (emailError) {
                  console.error(`[WEBHOOK] Failed to send completion email for campaign ${campaignId}:`, emailError)
                }
              }
            }
          } catch (error) {
            // Log error but don't fail the webhook
            console.error('[WEBHOOK] Error checking campaign completion:', error)
          }

          revalidateTag(`campaign-progress`)
        } else {
          console.log(`⚠️ Payment intent succeeded but no campaignId found in metadata`)
          console.log(`📋 Available metadata keys:`, Object.keys(paymentIntent.metadata || {}))
        }
        break
      }

      // Handle checkout session completed
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session
        const campaignId = session.metadata?.campaignId

        if (campaignId) {
          console.log(`✅ Checkout completed for campaign: ${campaignId}`)

          // Update the payment record with newsletter preference and email
          if (session.payment_intent && typeof session.payment_intent === 'string') {
            try {
              // Get customer email from session
              const email = session.customer_details?.email || session.customer_email || null
              console.log(`📧 Customer email: ${email}`)

              // Also update the email on the Stripe payment intent for consistency
              if (email) {
                // Get newsletter preference from custom fields
                const newsletterValue = getCustomFieldValue(session, 'subscribed_to_newsletter')
                const subscribedToNewsletter = newsletterValue === 'yes'

                // Get donor information from session metadata (passed from our form)
                const donorDisplayName = session.metadata?.donorDisplayName || null
                const isAnonymous = session.metadata?.isAnonymous === 'true'
                const supportMessage = session.metadata?.supportMessage || null

                console.log(`📝 Donor info: displayName="${donorDisplayName}", anonymous=${isAnonymous}, message="${supportMessage}"`)

                await stripe.paymentIntents.update(session.payment_intent, {
                  receipt_email: email
                })
                
                // Update payment record with all collected information
                await updateCampaignPaymentUseCase(session.payment_intent, {
                  subscribedToNewsletter,
                  customerEmail: email,
                  donorDisplayName: donorDisplayName || null,
                  isAnonymous: isAnonymous,
                  supportMessage: supportMessage || null,
                  messageApproved: true // Default to approved, can add moderation later
                })
                console.log(`📧 Updated payment record with email and donor info: ${email}`)
              }
            } catch (err) {
              console.error('❌ Error updating payment record:', err)
            }
          }

          // Refresh UI

          revalidateTag('campaign-progress')
        }
        break
      }

      // Keep your existing subscription handling code commented for future use
      case 'customer.subscription.created':
      case 'customer.subscription.updated': {
        // TODO: uncomment once we have subscriptions and users to login
        // if (event.type === 'checkout.session.completed') {
        //   const session = event.data.object as Stripe.Checkout.Session
        //   const subscription = await stripe.subscriptions.retrieve(session.subscription as string)

        //   console.log('stripe subscription!!', subscription)

        //   await createSubscriptionUseCase({
        //     userId: parseInt(session.metadata!.userId),
        //     stripeSubscriptionId: subscription.id,
        //     stripeCustomerId: subscription.customer as string,
        //     stripePriceId: subscription.items.data[0]?.price.id,
        //     stripeCurrentPeriodEnd: new Date(subscription.current_period_end * 1000)
        //   })
        // } else if (['customer.subscription.created', 'customer.subscription.updated'].includes(event.type)) {
        //   const subscription = event.data.object as Stripe.Subscription
        //   // if this fails due to race conditions where checkout.session.completed was not fired first, stripe will retry
        //   await updateSubscriptionUseCase({`
        //     stripePriceId: subscription.items.data[0]?.price.id,
        //     stripeSubscriptionId: subscription.id,
        //     stripeCurrentPeriodEnd: new Date(subscription.current_period_end * 1000)
        //   })
        // }
        break
      }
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
