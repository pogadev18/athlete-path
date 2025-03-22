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
      // const paymentIntents = await stripe.paymentIntents.list({
      //   limit: 100, // might need to adjust this
      //   expand: ['data.latest_charge']
      // })

      const campaignPaymentIntents = await stripe.paymentIntents.search({
        query: `metadata['campaignId']:'${campaignId}' AND status:'succeeded'`
      })

      console.log('paymentIntents!!!', campaignPaymentIntents)

      // const campaignPaymentIntents = paymentIntents.data.filter(
      //   (paymentIntent) => paymentIntent.metadata.campaignId === campaignId && paymentIntent.status === 'succeeded'
      // )

      // console.log('campaignPaymentIntents', campaignPaymentIntents)

      // Calculate total amount (in EUR cents)
      const totalAmountInCents = campaignPaymentIntents.data.reduce((sum, pi) => sum + pi.amount, 0)

      // Calculate total amount in EUR
      const amountRaised = totalAmountInCents / 100

      // Calculate platform fee
      const platformFee = (amountRaised * PLATFORM_FEE_PERCENTAGE) / 100

      // // Calculate Stripe fees (approximate)
      // let stripeFees = 0

      // // Try to get actual Stripe fees if available
      // for (const pi of campaignPaymentIntents) {
      //   if (pi.latest_charge && typeof pi.latest_charge !== 'string' && 'fee' in pi.latest_charge) {
      //     // If we have expanded charge data with fee info
      //     stripeFees += (typeof pi.latest_charge.fee === 'number' ? pi.latest_charge.fee : 0) / 100
      //   } else {
      //     // Otherwise use an approximation (e.g., 1.4% + €0.25 for European cards)
      //     // This is just an approximation - actual fees vary by card type, country, etc.
      //     const estimatedFee = (pi.amount * 0.015 + 25) / 100
      //     stripeFees += estimatedFee
      //   }
      // }

      // Net amount the athlete receives
      const netAmountForAthlete = amountRaised - platformFee

      // Calculate progress percentage, capped at 100%
      const progressPercentage = Math.min((amountRaised / totalNeeded) * 100, 100)

      // Count unique supporters (using email or customer ID if available)
      const supporterEmails = new Set()
      const supporterIds = new Set()

      for (const pi of campaignPaymentIntents.data) {
        const customer = pi.customer
        // @ts-ignore
        const email = pi.receipt_email

        console.log('email 2!!!', email)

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
