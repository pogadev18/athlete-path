'use server'

import { z } from 'zod'
import { revalidatePath } from 'next/cache'
import { authenticatedAction } from '@/lib/safe-action'
import { rateLimitByKey } from '@/lib/limiter'
import {
  getCampaignsPendingApprovalUseCase,
  approveCampaignUseCase,
  approveCampaignSchema
} from '@/use-cases/campaigns'

/**
 * Get campaigns pending approval (admin only)
 */
export const getCampaignsPendingApprovalAction = authenticatedAction
  .createServerAction()
  .handler(async () => {
    const campaigns = await getCampaignsPendingApprovalUseCase()
    return campaigns
  })

/**
 * Approve or reject a campaign (admin only)
 */
export const approveCampaignAction = authenticatedAction
  .createServerAction()
  .input(approveCampaignSchema)
  .handler(async ({ input }) => {
    await rateLimitByKey({
      key: `approve-campaign-${input.campaignId}`,
      limit: 20,
      window: 60 * 60 * 1000 // 1 hour
    })

    const result = await approveCampaignUseCase(input)

    revalidatePath('/dashboard/admin/campaigns')
    return result
  })