import { database } from '@/db'
import { campaignPayments, CampaignPayment, NewCampaignPayment } from '@/db/schema'
import { eq, sql, and } from 'drizzle-orm'

/**
 * Get all payments for a specific campaign
 */
export async function getCampaignPayments(campaignId: string) {
  const payments = await database
    .select()
    .from(campaignPayments)
    .where(eq(campaignPayments.campaignId, campaignId))
    .orderBy(campaignPayments.paidAt)

  return payments
}

/**
 * Get a specific payment by its payment intent ID
 */
export async function getPaymentByIntentId(paymentIntentId: string) {
  const payment = await database
    .select()
    .from(campaignPayments)
    .where(eq(campaignPayments.paymentIntentId, paymentIntentId))
    .limit(1)

  return payment[0]
}

/**
 * Create a new campaign payment record
 */
export async function createCampaignPayment(paymentData: Omit<NewCampaignPayment, 'id'>) {
  const [payment] = await database.insert(campaignPayments).values(paymentData).returning()

  return payment as CampaignPayment
}

/**
 * Update an existing payment record
 */
export async function updateCampaignPayment(
  paymentIntentId: string,
  paymentData: Partial<Omit<typeof campaignPayments.$inferInsert, 'id' | 'paymentIntentId'>>
) {
  const [payment] = await database
    .update(campaignPayments)
    .set(paymentData)
    .where(eq(campaignPayments.paymentIntentId, paymentIntentId))
    .returning()

  return payment
}

/**
 * Get campaign statistics for progress calculation
 */
export async function getCampaignStats(campaignId: string) {
  const result = await database
    .select({
      totalAmountCents: sql`SUM(${campaignPayments.amountCents})`,
      supporterCount: sql`COUNT(DISTINCT ${campaignPayments.customerEmail})`,
      averageAmountCents: sql`ROUND(AVG(${campaignPayments.amountCents}))`
    })
    .from(campaignPayments)
    .where(eq(campaignPayments.campaignId, campaignId))
    .groupBy(campaignPayments.campaignId)

  return result[0] || { totalAmountCents: 0, supporterCount: 0, averageAmountCents: 0 }
}

/**
 * Get all newsletter subscribers from campaign payments
 */
export async function getNewsletterSubscribers() {
  const subscribers = await database
    .selectDistinct({
      email: campaignPayments.customerEmail
    })
    .from(campaignPayments)
    .where(
      and(
        eq(campaignPayments.subscribedToNewsletter, true),
        // Make sure email is not null
        campaignPayments.customerEmail
      )
    )
    .orderBy(campaignPayments.customerEmail)

  // Return unique emails only
  const uniqueEmails = [...new Set(subscribers.map((s) => s.email))]
  return uniqueEmails
}
