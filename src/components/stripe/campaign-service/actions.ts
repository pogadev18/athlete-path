'use server'

import { stripe } from '@/lib/stripe'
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

// check how cache from react actually works
export const getCampaignProgress = cache(
  async (campaignId: string, totalNeeded: number): Promise<CampaignProgressData> => {
    if (!campaignId) {
      throw new PublicError('Invalid campaign ID')
    }

    try {
      const campaignPaymentIntents = await stripe.paymentIntents.search({
        query: `metadata['campaignId']:'${campaignId}' AND status:'succeeded'`
      })

      // Calculate total amount (in EUR cents)
      const totalAmountInCents = campaignPaymentIntents.data.reduce((sum, pi) => sum + pi.amount, 0)

      // Calculate total amount in EUR
      const amountRaised = totalAmountInCents / 100

      // Calculate platform fee
      const platformFee = (amountRaised * PLATFORM_FEE_PERCENTAGE) / 100

      // Net amount the athlete receives
      const netAmountForAthlete = amountRaised - platformFee

      // Calculate progress percentage, capped at 100%
      // const progressPercentage = Math.min((amountRaised / totalNeeded) * 100, 100) // -> "totalNeeded" represents the gross amount to raise
      const progressPercentage = Math.min((netAmountForAthlete / totalNeeded) * 100, 100) // -> "totalNeeded" represents what the athlete actually needs to receive

      // Count unique supporters (using email or customer ID if available)
      const supporterEmails = new Set()
      const supporterIds = new Set()

      for (const pi of campaignPaymentIntents.data) {
        const customer = pi.customer
        const email = pi.receipt_email

        if (customer) supporterIds.add(customer)
        if (email) supporterEmails.add(email)
      }

      // Use the larger of the two sets for unique count
      // This accounts for returning supporters who might use the same email but different payment methods
      const supporterCount = Math.max(supporterEmails.size, supporterIds.size)

      return {
        amountRaised,
        netAmountForAthlete,
        progressPercentage,
        supporterCount,
        totalNeeded
      }
    } catch (error) {
      console.error('Error fetching campaign progress:', error)

      return {
        amountRaised: 0,
        netAmountForAthlete: 0,
        progressPercentage: 0,
        supporterCount: 0,
        totalNeeded
      }
    }
  }
)
