'use server'

import React from 'react'
import { z } from 'zod'
import { revalidatePath } from 'next/cache'
import { authenticatedAction } from '@/lib/safe-action'
import { rateLimitByKey } from '@/lib/limiter'
import {
  getCampaignsPendingApprovalUseCase,
  approveCampaignUseCase,
  approveCampaignSchema
} from '@/use-cases/campaigns'
import { sendEmail } from '@/lib/send-email'
import CampaignApprovedEmail from '@/emails/campaign-approved'
import CampaignRejectedEmail from '@/emails/campaign-rejected'
import { env } from '@/env'

/**
 * Get campaigns pending approval (admin only)
 */
export const getCampaignsPendingApprovalAction = authenticatedAction.createServerAction().handler(async () => {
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

    // Send email notifications
    try {
      if (result.approved) {
        await sendEmail({
          email: result.athleteEmail,
          subject: `Campania ta "${result.campaignObjective}" a fost aprobată!`,
          body: React.createElement(CampaignApprovedEmail, {
            athleteName: result.athleteName,
            campaignObjective: result.campaignObjective,
            campaignId: result.campaignId
          })
        })
      } else {
        await sendEmail({
          email: result.athleteEmail,
          subject: 'Campania ta necesită ajustări',
          body: React.createElement(CampaignRejectedEmail, {
            athleteName: result.athleteName,
            campaignObjective: result.campaignObjective,
            rejectionReason: result.rejectionReason || 'No reason provided'
          })
        })
      }
    } catch (error) {
      console.error('Failed to send campaign email:', error)
      // Don't throw - approval/rejection should succeed even if email fails
    }

    revalidatePath(`/dashboard/${env.ADMIN_SECRET_PATH}/campaigns`)
    return result
  })
