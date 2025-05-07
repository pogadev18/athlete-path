'use server'

import { unstable_cache } from 'next/cache'
import { z } from 'zod'

import { PublicError } from '@/use-cases/errors'
import { unauthenticatedAction } from '@/lib/safe-action'
import { getCampaignProgressUseCase } from '@/use-cases/campaign-payments'

export type CampaignProgressData = {
  amountRaised: number
  netAmountForAthlete: number
  progressPercentage: number
  averageAmountCents: number
  supporterCount: number
  totalNeeded: number
}

const campaignProgressSchema = z.object({
  campaignId: z.string(),
  totalNeeded: z.number()
})

export const getCampaignProgress = unauthenticatedAction
  .createServerAction()
  .input(campaignProgressSchema)
  .handler(async ({ input: { campaignId, totalNeeded } }) => {
    if (!campaignId) {
      throw new PublicError('Invalid campaign ID')
    }

    try {
      const data = await getCampaignProgressUseCase(campaignId, totalNeeded)
      return data
    } catch (error) {
      console.error('Error fetching campaign progress:', error)

      return {
        amountRaised: 0,
        netAmountForAthlete: 0,
        averageAmountCents: 0,
        progressPercentage: 0,
        supporterCount: 0,
        totalNeeded
      }
    }
  })

export const cachedCampaignProgress = unstable_cache(getCampaignProgress, ['campaign-progress'], {
  tags: ['campaign-progress']
})
