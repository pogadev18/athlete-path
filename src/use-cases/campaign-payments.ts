import {
  createCampaignPayment,
  updateCampaignPayment,
  getCampaignPayments,
  getCampaignStats,
  getNewsletterSubscribers,
  getPaymentByIntentId
} from '@/data-access/campaign-payments'
import { CampaignPayment } from '@/db/schema'

/**
 * Create a new campaign payment record
 */
export async function createCampaignPaymentUseCase(paymentData: {
  campaignId: string
  paymentIntentId: string
  amountCents: number
  customAmount?: boolean
  currency?: string
  athleteName: string
  customerEmail?: string | null
  subscribedToNewsletter?: boolean
  donorDisplayName?: string | null
  isAnonymous?: boolean
  supportMessage?: string | null
  messageApproved?: boolean
  paidAt?: Date
  createdAt?: Date
}): Promise<CampaignPayment> {
  return await createCampaignPayment(paymentData)
}

/**
 * Update an existing campaign payment
 */
export async function updateCampaignPaymentUseCase(
  paymentIntentId: string,
  paymentData: {
    customerEmail?: string | null
    subscribedToNewsletter?: boolean
    donorDisplayName?: string | null
    isAnonymous?: boolean
    supportMessage?: string | null
    messageApproved?: boolean
    paidAt?: Date
  }
): Promise<CampaignPayment> {
  return await updateCampaignPayment(paymentIntentId, paymentData)
}

/**
 * Get campaign progress statistics
 */
export type CampaignProgressData = {
  amountRaised: number
  netAmountForAthlete: number
  progressPercentage: number
  supporterCount: number
  averageAmountCents: number
  totalNeeded: number
}

const PLATFORM_FEE_PERCENTAGE = 20 // 20%

export async function getCampaignProgressUseCase(
  campaignId: string,
  totalNeeded: number
): Promise<CampaignProgressData> {
  const stats = await getCampaignStats(campaignId)

  // If no payments found yet, return zeroes
  if (!stats || !stats.totalAmountCents) {
    return {
      amountRaised: 0,
      netAmountForAthlete: 0,
      progressPercentage: 0,
      supporterCount: 0,
      averageAmountCents: 0,
      totalNeeded
    }
  }

  // Calculate total amount in EUR
  const amountRaised = (stats.totalAmountCents as number) / 100

  // Calculate platform fee
  const platformFee = (amountRaised * PLATFORM_FEE_PERCENTAGE) / 100

  // Net amount the athlete receives
  const netAmountForAthlete = amountRaised - platformFee

  // Calculate progress percentage, capped at 100%
  const progressPercentage = Math.min((netAmountForAthlete / totalNeeded) * 100, 100)

  console.log('progressPercentage', progressPercentage)

  return {
    amountRaised,
    netAmountForAthlete,
    averageAmountCents: (stats.averageAmountCents as number) || 0,
    progressPercentage,
    supporterCount: (stats.supporterCount as number) || 0,
    totalNeeded
  }
}

/**
 * Check if a payment already exists
 */
export async function checkPaymentExistsUseCase(paymentIntentId: string): Promise<boolean> {
  const payment = await getPaymentByIntentId(paymentIntentId)
  return !!payment
}

/**
 * Get all campaign payments
 */
export async function getCampaignPaymentsUseCase(campaignId: string): Promise<CampaignPayment[]> {
  return await getCampaignPayments(campaignId)
}

/**
 * Get all newsletter subscribers
 */
export async function getNewsletterSubscribersUseCase(): Promise<string[]> {
  // @ts-ignore
  return await getNewsletterSubscribers()
}
