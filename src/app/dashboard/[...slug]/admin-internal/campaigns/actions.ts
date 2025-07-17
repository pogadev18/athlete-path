'use server'

import { adminAction } from '@/lib/safe-action'
import { z } from 'zod'
import { revalidatePath } from 'next/cache'
import { rateLimitByKey } from '@/lib/limiter'
import {
  getCampaignByCampaignId,
  updateCampaignStatus,
  updateCampaignRunningStatus
} from '@/data-access/campaigns'
import { getUser } from '@/data-access/users'
import { sendEmail } from '@/lib/send-email'
import CampaignApprovedEmail from '@/emails/campaign-approved'
import CampaignRejectedEmail from '@/emails/campaign-rejected'
import { env } from '@/env'

const approveCampaignSchema = z.object({
  campaignId: z.string(),
  approved: z.boolean(),
  rejectionReason: z.string().optional()
})

/**
 * Approve a campaign (admin only)
 */
export const approveCampaignAction = adminAction
  .createServerAction()
  .input(approveCampaignSchema)
  .handler(async ({ input, ctx }) => {
    await rateLimitByKey({
      key: `approve-campaign-${input.campaignId}`,
      limit: 20,
      window: 60 * 60 * 1000 // 1 hour
    })

    // Get campaign details
    const campaign = await getCampaignByCampaignId(input.campaignId)
    if (!campaign) {
      throw new Error('Campaign not found')
    }

    if (campaign.status !== 'pending_approval') {
      throw new Error('Only pending campaigns can be approved or rejected')
    }

    // Get athlete details
    const athlete = await getUser(campaign.userId)
    if (!athlete) {
      throw new Error('Athlete not found')
    }

    if (input.approved) {
      // Approve campaign
      await updateCampaignStatus(input.campaignId, 'approved', {
        approvedBy: ctx.user.id,
        approvedAt: new Date()
      })

      // Make campaign active and running
      await updateCampaignStatus(input.campaignId, 'active')
      await updateCampaignRunningStatus(input.campaignId, true)

      // Send approval email
      try {
        await sendEmail({
          email: athlete.email!,
          subject: `Campania ta "${campaign.objective}" a fost aprobată!`,
          body: CampaignApprovedEmail({
            athleteName: athlete.fullName || athlete.email || 'Atlet',
            campaignObjective: campaign.objective,
            campaignId: campaign.campaignId
          })
        })
      } catch (error) {
        console.error('Failed to send campaign approval email:', error)
      }
    } else {
      // Reject campaign
      await updateCampaignStatus(input.campaignId, 'rejected', {
        rejectionReason: input.rejectionReason || 'No reason provided'
      })

      // Send rejection email
      try {
        await sendEmail({
          email: athlete.email!,
          subject: 'Campania ta necesită ajustări',
          body: CampaignRejectedEmail({
            athleteName: athlete.fullName || athlete.email || 'Atlet',
            campaignObjective: campaign.objective,
            rejectionReason: input.rejectionReason || 'No reason provided'
          })
        })
      } catch (error) {
        console.error('Failed to send campaign rejection email:', error)
      }
    }

    // Revalidate the admin paths
    revalidatePath(`/dashboard/${env.ADMIN_SECRET_PATH}/campaigns`)
    revalidatePath('/dashboard/athlete/campaigns')

    return { success: true, approved: input.approved }
  })
