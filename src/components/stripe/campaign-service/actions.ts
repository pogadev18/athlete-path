'use server'

import { unauthenticatedAction } from '@/lib/safe-action'
import { stripe } from '@/lib/stripe'
import { PublicError } from '@/use-cases/errors'
import { z } from 'zod'
import { cache } from 'react'

export type CampaignProgressData = {
  amountRaised: number
  netAmountForAthlete: number
  progressPercentage: number
  supporterCount: number
  totalNeeded: number
}

const PLATFORM_FEE_PERCENTAGE = 20 // 20%

const campaignProgressSchema = z.object({
  campaignId: z.string(),
  totalNeeded: z.number()
})

type CampaignProgressInput = z.infer<typeof campaignProgressSchema>

// check how cache from react actually works
export const getCampaignProgress = cache(
  unauthenticatedAction
    .createServerAction()
    .input(campaignProgressSchema)
    .handler(async ({ input: { campaignId, totalNeeded } }) => {
      if (!campaignId) {
        throw new PublicError('Invalid campaign ID')
      }

      try {
        const paymentIntents = await stripe.paymentIntents.list({
          limit: 100, // might need to adjust this
          expand: ['data.latest_charge']
        })

        const campaignPaymentIntents = paymentIntents.data.filter(
          (paymentIntent) => paymentIntent.metadata.campaignId === campaignId && paymentIntent.status === 'succeeded'
        )

        // Calculate total amount (in EUR cents)
        const totalAmountInCents = campaignPaymentIntents.reduce((sum, pi) => sum + pi.amount, 0)

        // Calculate total amount in EUR
        const amountRaised = totalAmountInCents / 100

        // Calculate platform fee
        const platformFee = (amountRaised * PLATFORM_FEE_PERCENTAGE) / 100

        // Calculate Stripe fees (approximate) - sum of actual Stripe fees if available
        const stripeFees = campaignPaymentIntents.reduce((sum, pi) => {
          // If we have the charge expanded with fee data, use that
          const fee = pi.application_fee_amount || 0
          return sum + fee / 100
        }, 0)

        // Net amount the athlete receives
        const netAmountForAthlete = amountRaised - platformFee - stripeFees

        // Calculate progress percentage, capped at 100%
        const progressPercentage = Math.min((amountRaised / totalNeeded) * 100, 100)

        // Count unique supporters
        const supporterCount = new Set(campaignPaymentIntents.map((pi) => pi.customer)).size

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
    })
)
