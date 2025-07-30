'use server'

import { z } from 'zod'
import { revalidatePath } from 'next/cache'
import { authenticatedAction } from '@/lib/safe-action'
import { rateLimitByKey } from '@/lib/limiter'
import { redirect } from 'next/navigation'
import {
  createCampaignUseCase,
  submitCampaignForApprovalUseCase,
  getAthleteCampaignsUseCase,
  getCampaignDetailsUseCase,
  updateCampaignUseCase,
  deleteCampaignUseCase,
  canCreateCampaignUseCase,
  saveCampaignDraftUseCase,
  createCampaignSchema,
  updateCampaignSchema,
  updateDraftCampaignSchema,
  saveDraftSchema
} from '@/use-cases/campaigns'
import { getCampaignWithDetails } from '@/data-access/campaigns'

const submitForApprovalSchema = z.object({
  campaignId: z.string()
})

const deleteCampaignSchema = z.object({
  campaignId: z.string()
})

const getCampaignDetailsSchema = z.object({
  campaignId: z.string()
})

/**
 * Create a new campaign
 */
export const createCampaignAction = authenticatedAction
  .createServerAction()
  .input(createCampaignSchema)
  .handler(async ({ input }) => {
    await rateLimitByKey({
      key: `create-campaign-${input}`,
      limit: 3,
      window: 24 * 60 * 60 * 1000 // 24 hours
    })

    const campaign = await createCampaignUseCase(input)

    revalidatePath('/dashboard/athlete/campaigns')
    return { success: true, campaignId: campaign.campaignId }
  })

/**
 * Submit campaign for approval
 */
export const submitCampaignForApprovalAction = authenticatedAction
  .createServerAction()
  .input(submitForApprovalSchema)
  .handler(async ({ input }) => {
    await rateLimitByKey({
      key: `submit-campaign-approval-${input.campaignId}`,
      limit: 5,
      window: 60 * 60 * 1000 // 1 hour
    })

    const result = await submitCampaignForApprovalUseCase(input.campaignId)

    revalidatePath('/dashboard/athlete/campaigns')
    return result
  })

/**
 * Get athlete campaigns
 */
export const getAthleteCampaignsAction = authenticatedAction
  .createServerAction()
  .input(
    z.object({
      status: z.string().optional()
    })
  )
  .handler(async ({ input }) => {
    const campaigns = await getAthleteCampaignsUseCase(input.status)
    return campaigns
  })

/**
 * Get campaign details
 */
export const getCampaignDetailsAction = authenticatedAction
  .createServerAction()
  .input(getCampaignDetailsSchema)
  .handler(async ({ input }) => {
    const campaign = await getCampaignDetailsUseCase(input.campaignId)
    return campaign
  })

/**
 * Update campaign (only drafts)
 */
export const updateCampaignAction = authenticatedAction
  .createServerAction()
  .input(
    z.object({
      campaignId: z.string(),
      updates: updateCampaignSchema
    })
  )
  .handler(async ({ input }) => {
    await rateLimitByKey({
      key: `update-campaign-${input.campaignId}`,
      limit: 10,
      window: 60 * 60 * 1000 // 1 hour
    })

    const campaign = await updateCampaignUseCase(input.campaignId, input.updates)

    revalidatePath('/dashboard/athlete/campaigns')
    return campaign
  })

/**
 * Delete campaign (only drafts)
 */
export const getCampaignForEditAction = authenticatedAction
  .createServerAction()
  .input(
    z.object({
      campaignId: z.string()
    })
  )
  .handler(async ({ ctx: { user }, input }) => {
    if (user.role !== 'athlete') {
      throw new Error('Doar sportivii pot edita campanii')
    }

    const campaign = await getCampaignWithDetails(input.campaignId)

    if (!campaign) {
      throw new Error('Campania nu a fost găsită')
    }

    if (campaign.userId !== user.id) {
      throw new Error('Nu ai permisiunea să editezi această campanie')
    }

    if (campaign.status !== 'draft' && campaign.status !== 'rejected' && !(campaign.status === 'approved' && !campaign.isRunning)) {
      throw new Error('Doar campaniile draft, respinse sau aprobate care nu au început încă pot fi editate')
    }

    return campaign
  })

export const deleteCampaignAction = authenticatedAction
  .createServerAction()
  .input(deleteCampaignSchema)
  .handler(async ({ input }) => {
    await rateLimitByKey({
      key: `delete-campaign-${input.campaignId}`,
      limit: 5,
      window: 60 * 60 * 1000 // 1 hour
    })

    const result = await deleteCampaignUseCase(input.campaignId)

    revalidatePath('/dashboard/athlete/campaigns')
    return result
  })

/**
 * Check if user can create a campaign
 */
export const canCreateCampaignAction = authenticatedAction.createServerAction().handler(async () => {
  const result = await canCreateCampaignUseCase()
  return result
})

/**
 * Save campaign draft with partial data
 */
export const saveCampaignDraftAction = authenticatedAction
  .createServerAction()
  .input(saveDraftSchema)
  .handler(async ({ input }) => {
    await rateLimitByKey({
      key: `save-campaign-draft-${input.campaignId || 'new'}`,
      limit: 30, // Allow frequent auto-saves
      window: 60 * 1000 // 1 minute
    })

    const result = await saveCampaignDraftUseCase(input)

    revalidatePath('/dashboard/athlete/campaigns')
    return result
  })

/**
 * Navigate to create campaign page
 */
export async function navigateToCreateCampaignAction() {
  redirect('/dashboard/athlete/campaigns/new')
}
