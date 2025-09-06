'use server'

import { adminAction } from '@/lib/safe-action'
import { z } from 'zod'
import { revalidatePath } from 'next/cache'
import { rateLimitByKey } from '@/lib/limiter'
import { getCampaignByCampaignId, updateCampaignStatus, updateCampaignRunningStatus } from '@/data-access/campaigns'
import { getCampaignById } from '@/data-access/campaigns'
import { getUser } from '@/data-access/users'
import { sendEmail } from '@/lib/send-email'
import CampaignApprovedEmail from '@/emails/campaign-approved'
import CampaignRejectedEmail from '@/emails/campaign-rejected'
import { env } from '@/env'
import { database } from '@/db'
import { campaigns } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { getCampaignProgressUseCase } from '@/use-cases/campaign-payments'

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
      // Approve campaign and set start date to 7 days from now at midnight Romania time
      const { addDaysInRomania, debugDateTimezone } = await import('@/lib/timezone')
      
      const approvalTime = new Date()
      const campaignStartDate = addDaysInRomania(approvalTime, 7, true) // 7 days later at midnight
      
      console.log(`[ADMIN] Approving campaign ${input.campaignId}`)
      debugDateTimezone(approvalTime, 'Approval time (UTC)')
      debugDateTimezone(campaignStartDate, 'Campaign start date (7 days later at midnight Romania)')
      
      // Update the campaign with new start date and approved status
      await database
        .update(campaigns)
        .set({
          status: 'approved',
          startDate: campaignStartDate,
          isRunning: false, // Will be set to true when cron activates it
          approvedAt: approvalTime,
          updatedAt: approvalTime
        })
        .where(eq(campaigns.campaignId, input.campaignId))

      console.log(`[ADMIN] Campaign ${input.campaignId} approved and scheduled to start on ${campaignStartDate.toISOString()}`)

      // Send approval email
      try {
        await sendEmail({
          email: athlete.email!,
          subject: `Campania ta "${campaign.title}" a fost aprobată!`,
          body: CampaignApprovedEmail({
            athleteId: athlete.id,
            athleteName: athlete.fullName || athlete.email || 'Atlet',
            campaignTitle: campaign.title,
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
            campaignId: campaign.campaignId,
            campaignTitle: campaign.title,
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

const forceSyncCampaignStatusSchema = z.object({
  campaignId: z.string()
})

/**
 * Force sync campaign status (admin only)
 */
export const forceSyncCampaignStatusAction = adminAction
  .createServerAction()
  .input(forceSyncCampaignStatusSchema)
  .handler(async ({ input, ctx }) => {
    await rateLimitByKey({
      key: `force-sync-campaign-${input.campaignId}`,
      limit: 10,
      window: 60 * 60 * 1000 // 1 hour
    })

    try {
      const campaign = await getCampaignByCampaignId(input.campaignId)
      if (!campaign) {
        throw new Error('Campaign not found')
      }

      const now = new Date()
      const endDate = new Date(campaign.endDate)
      let newStatus = campaign.status
      let statusChanged = false

      // Check if campaign should be expired
      if (campaign.status === 'active' && endDate <= now) {
        newStatus = 'expired'
        statusChanged = true
      }
      // Check if campaign should be completed
      else if (campaign.status === 'active') {
        const targetAmountEur = campaign.targetAmountCents / 100
        const progress = await getCampaignProgressUseCase(campaign.campaignId, targetAmountEur)

        if (progress && progress.progressPercentage >= 100) {
          newStatus = 'completed'
          statusChanged = true
        }
      }

      if (statusChanged) {
        await database
          .update(campaigns)
          .set({
            status: newStatus,
            isRunning: newStatus === 'active',
            updatedAt: now
          })
          .where(eq(campaigns.campaignId, input.campaignId))

        // Revalidate paths
        revalidatePath(`/dashboard/${env.ADMIN_SECRET_PATH}/campaigns`)
        revalidatePath('/dashboard/athlete/campaigns')

        return {
          success: true,
          statusChanged: true,
          oldStatus: campaign.status,
          newStatus
        }
      }

      return {
        success: true,
        statusChanged: false,
        message: 'Status already correct'
      }
    } catch (error) {
      console.error('Error syncing campaign status:', error)
      throw new Error('Failed to sync campaign status')
    }
  })

const deleteCampaignSchema = z.object({
  campaignId: z.string()
})

/**
 * Delete a campaign (admin only)
 */
export const deleteCampaignAction = adminAction
  .createServerAction()
  .input(deleteCampaignSchema)
  .handler(async ({ input }) => {
    await rateLimitByKey({
      key: `admin-delete-campaign-${input.campaignId}`,
      limit: 20,
      window: 60 * 60 * 1000 // 1 hour
    })

    // Get campaign details to log the deletion
    const campaign = await getCampaignByCampaignId(input.campaignId)
    if (!campaign) {
      throw new Error('Campaign not found')
    }

    // Delete the campaign
    await database
      .delete(campaigns)
      .where(eq(campaigns.campaignId, input.campaignId))

    // Revalidate paths
    revalidatePath(`/dashboard/${env.ADMIN_SECRET_PATH}/campaigns`)
    revalidatePath(`/dashboard/${env.ADMIN_SECRET_PATH}/campaigns/all`)

    return { success: true }
  })
