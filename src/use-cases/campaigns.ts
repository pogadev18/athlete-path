import { z } from 'zod'
import { AuthenticationError } from '@/use-cases/errors'
import {
  createCampaign,
  createCampaignNeeds,
  updateCampaignNeeds,
  getCampaignByCampaignId,
  getCampaignsByUserId,
  getCampaignWithDetails,
  updateCampaignStatus,
  getActiveCampaigns,
  deleteCampaign,
  updateCampaign,
  hasActiveCampaign,
  generateCampaignId,
  getPublicCampaignsByAthleteId,
  getAllPublicCampaignsByAthleteId
} from '@/data-access/campaigns'
import { assertAuthenticated } from '@/lib/session'
import { and, eq, lte } from 'drizzle-orm'
import { database } from '@/db'
import { campaigns } from '@/db/schema'
import { getCampaignProgressUseCase } from '@/use-cases/campaign-payments'
import { normalizeToSlug } from '@/lib/string-utils'

// Campaign validation schemas
const campaignNeedSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255, 'Title too long'),
  amountCents: z.number().min(1, 'Amount must be greater than 0').max(1000000, 'Amount too large')
})

const createCampaignSchema = z
  .object({
    title: z.string().min(5, 'Title must be at least 5 characters').max(60, 'Title too long'),
    objective: z.string().min(50, 'Objective must be at least 50 characters').max(650, 'Objective too long'),
    startDate: z.date(),
    endDate: z.date(),
    needs: z
      .array(campaignNeedSchema)
      .min(1, 'At least one budget item is required')
      .max(10, 'Maximum 10 budget items allowed')
  })
  .refine((data) => data.endDate > data.startDate, {
    message: 'End date must be after start date',
    path: ['endDate']
  })
  .refine(
    (data) => {
      const diffDays = Math.ceil((data.endDate.getTime() - data.startDate.getTime()) / (1000 * 60 * 60 * 24))
      return diffDays >= 21 && diffDays <= 180
    },
    {
      message: 'Campaign duration must be between 21 and 180 days',
      path: ['endDate']
    }
  )
  .refine(
    (data) => {
      const totalAmountCents = data.needs.reduce((sum, need) => sum + need.amountCents, 0)
      return totalAmountCents >= 30000 && totalAmountCents <= 1000000 // 300-10,000 EUR
    },
    {
      message: 'Total campaign amount must be between 300 and 10,000 EUR',
      path: ['needs']
    }
  )

const updateCampaignSchema = z
  .object({
    title: z.string().min(5, 'Title must be at least 5 characters').max(60, 'Title too long'),
    objective: z.string().min(50, 'Objective must be at least 50 characters').max(650, 'Objective too long'),
    startDate: z.date().optional(),
    endDate: z.date().optional(),
    needs: z
      .array(campaignNeedSchema)
      .min(1, 'At least one budget item is required')
      .max(10, 'Maximum 10 budget items allowed')
      .optional()
  })
  .refine(
    (data) => {
      if (data.startDate && data.endDate) {
        return data.endDate > data.startDate
      }
      return true
    },
    {
      message: 'End date must be after start date',
      path: ['endDate']
    }
  )
  .refine(
    (data) => {
      if (data.needs) {
        const total = data.needs.reduce((sum, need) => sum + need.amountCents, 0)
        return total >= 30000 && total <= 1000000
      }
      return true
    },
    {
      message: 'Total campaign amount must be between 300 and 10,000 EUR',
      path: ['needs']
    }
  )

/**
 * Create a new campaign for an athlete
 */
export async function createCampaignUseCase(campaignData: z.infer<typeof createCampaignSchema>) {
  const user = await assertAuthenticated()

  if (user.role !== 'athlete') {
    throw new AuthenticationError()
  }

  if (user.profileStatus !== 'approved') {
    throw new Error('Your profile must be approved before creating campaigns')
  }

  const validatedData = createCampaignSchema.parse(campaignData)

  // Check if athlete already has an active campaign
  const hasActive = await hasActiveCampaign(user.id)

  if (hasActive) {
    throw new Error('You already have an active or pending campaign')
  }

  // Generate unique campaign ID with normalized slug (no diacritics)
  const athleteSlug = user.fullName ? normalizeToSlug(user.fullName) : `athlete-${user.id}`
  const campaignId = await generateCampaignId(athleteSlug)

  // Calculate target amount from needs
  const targetAmountCents = validatedData.needs.reduce((sum, need) => sum + need.amountCents, 0)

  // Create campaign
  const campaign = await createCampaign({
    campaignId,
    userId: user.id,
    title: validatedData.title,
    objective: validatedData.objective,
    targetAmountCents,
    startDate: validatedData.startDate,
    endDate: validatedData.endDate,
    status: 'draft',
    isRunning: false,
    approvedBy: null,
    approvedAt: null,
    rejectionReason: null
  })

  // Create campaign needs
  await createCampaignNeeds(campaign.id, validatedData.needs)

  return { ...campaign, needs: validatedData.needs }
}

/**
 * Submit campaign for approval
 */
export async function submitCampaignForApprovalUseCase(campaignId: string) {
  const user = await assertAuthenticated()

  if (user.role !== 'athlete') {
    throw new AuthenticationError()
  }

  const campaign = await getCampaignByCampaignId(campaignId)
  if (!campaign) {
    throw new Error('Campaign not found')
  }

  if (campaign.userId !== user.id) {
    throw new AuthenticationError()
  }

  if (campaign.status !== 'draft' && campaign.status !== 'rejected') {
    throw new Error('Only draft campaigns can be submitted for approval')
  }

  await updateCampaignStatus(campaignId, 'pending_approval')

  return { success: true }
}

/**
 * Get campaigns for an athlete
 */
export async function getAthleteCampaignsUseCase(status?: string) {
  const user = await assertAuthenticated()

  if (user.role !== 'athlete') {
    throw new AuthenticationError()
  }

  const campaigns = await getCampaignsByUserId(user.id, status)
  return campaigns
}

/**
 * Get campaign details with needs and stats
 */
export async function getCampaignDetailsUseCase(campaignId: string) {
  const campaign = await getCampaignWithDetails(campaignId)
  if (!campaign) {
    throw new Error('Campaign not found')
  }

  return campaign
}

/**
 * Update campaign (only drafts)
 */
export async function updateCampaignUseCase(campaignId: string, updates: z.infer<typeof updateCampaignSchema>) {
  const user = await assertAuthenticated()

  if (user.role !== 'athlete') {
    throw new AuthenticationError()
  }

  const campaign = await getCampaignByCampaignId(campaignId)
  if (!campaign) {
    throw new Error('Campaign not found')
  }

  if (campaign.userId !== user.id) {
    throw new AuthenticationError()
  }

  if (campaign.status !== 'draft' && campaign.status !== 'rejected') {
    throw new Error('Only draft campaigns can be updated')
  }

  const validatedUpdates = updateCampaignSchema.parse(updates)

  // Extract needs from updates if present
  const { needs, ...campaignUpdates } = validatedUpdates

  // Update campaign basic info
  const updatedCampaign = await updateCampaign(campaignId, campaignUpdates)

  // Update needs if provided
  if (needs && needs.length > 0) {
    // Calculate new target amount
    const targetAmountCents = needs.reduce((sum, need) => sum + need.amountCents, 0)

    // Update campaign with new target amount
    await updateCampaign(campaignId, { targetAmountCents })

    // Update the needs
    await updateCampaignNeeds(campaign.id, needs)
  }

  return updatedCampaign
}

/**
 * Delete campaign (only drafts)
 */
export async function deleteCampaignUseCase(campaignId: string) {
  const user = await assertAuthenticated()

  if (user.role !== 'athlete') {
    throw new AuthenticationError()
  }

  const campaign = await getCampaignByCampaignId(campaignId)
  if (!campaign) {
    throw new Error('Campaign not found')
  }

  if (campaign.userId !== user.id) {
    throw new AuthenticationError()
  }

  if (campaign.status !== 'draft') {
    throw new Error('Only draft campaigns can be deleted')
  }

  await deleteCampaign(campaignId)
  return { success: true }
}

/**
 * Get all active campaigns (public)
 */
export async function getActiveCampaignsUseCase() {
  const campaigns = await getActiveCampaigns()
  return campaigns
}

/**
 * Check if current user can create a campaign
 */
export async function canCreateCampaignUseCase() {
  const user = await assertAuthenticated()

  if (user.role !== 'athlete') {
    return { canCreate: false, reason: 'Doar atleții pot crea campanii de crowdfunding.' }
  }

  if (user.profileStatus !== 'approved') {
    return { canCreate: false, reason: 'Profiul tău trebuie aprobat înainte să poți creea campanii de crowdfunding.' }
  }

  const hasActive = await hasActiveCampaign(user.id)

  if (hasActive) {
    return { canCreate: false, reason: 'Deja există o campanie activă sau una care este în curs de aprobare.' }
  }

  return { canCreate: true }
}

/**
 * Get public campaigns for an athlete (no auth required)
 */
export async function getPublicAthleteCampaignsUseCase(athleteId: number) {
  const campaigns = await getPublicCampaignsByAthleteId(athleteId)
  return campaigns
}

/**
 * Get all public campaigns for an athlete including completed and expired (no auth required)
 */
export async function getAllPublicAthleteCampaignsUseCase(athleteId: number) {
  const campaigns = await getAllPublicCampaignsByAthleteId(athleteId)
  return campaigns
}

/**
 * Activate campaigns that have reached their start date (for cron job)
 */
export async function activatePendingCampaigns() {
  const now = new Date()
  
  try {
    // Find all approved campaigns that have reached their start date but are not yet active
    const campaignsToActivate = await database
      .update(campaigns)
      .set({ 
        status: 'active',
        isRunning: true,
        updatedAt: now
      })
      .where(
        and(
          eq(campaigns.status, 'approved'),
          lte(campaigns.startDate, now),
          eq(campaigns.isRunning, false)
        )
      )
      .returning({ 
        id: campaigns.id, 
        userId: campaigns.userId,
        campaignId: campaigns.campaignId,
        title: campaigns.title,
        objective: campaigns.objective 
      })

    // Log each activated campaign
    for (const campaign of campaignsToActivate) {
      console.log(`[CRON] Activated campaign: ${campaign.campaignId} (${campaign.title})`)
      
      // TODO: Send email notification when email system is ready
      // await sendCampaignActivatedEmail(campaign.userId, campaign.id)
    }

    return campaignsToActivate
  } catch (error) {
    console.error('[CRON] Error activating pending campaigns:', error)
    throw error
  }
}

/**
 * Update expired campaigns (for cron job)
 */
export async function updateExpiredCampaigns() {
  const now = new Date()
  
  try {
    // Find all active campaigns that have passed their end date
    const expiredCampaigns = await database
      .update(campaigns)
      .set({ 
        status: 'expired',
        isRunning: false,
        updatedAt: now
      })
      .where(
        and(
          eq(campaigns.status, 'active'),
          lte(campaigns.endDate, now)
        )
      )
      .returning({ 
        id: campaigns.id, 
        userId: campaigns.userId,
        campaignId: campaigns.campaignId,
        objective: campaigns.objective 
      })

    // Log each expired campaign
    for (const campaign of expiredCampaigns) {
      console.log(`[CRON] Expired campaign: ${campaign.campaignId} (${campaign.objective})`)
      
      // TODO: Send email notification when email system is ready
      // await sendCampaignExpiredEmail(campaign.userId, campaign.id)
    }

    return expiredCampaigns
  } catch (error) {
    console.error('[CRON] Error updating expired campaigns:', error)
    throw error
  }
}

/**
 * Update completed campaigns (for cron job)
 */
export async function updateCompletedCampaigns() {
  const now = new Date()
  
  try {
    // Get all active campaigns
    const activeCampaigns = await database
      .select({
        id: campaigns.id,
        userId: campaigns.userId,
        targetAmountCents: campaigns.targetAmountCents,
        campaignId: campaigns.campaignId,
        objective: campaigns.objective
      })
      .from(campaigns)
      .where(eq(campaigns.status, 'active'))

    const completedCampaigns = []

    // Check each active campaign's progress
    for (const campaign of activeCampaigns) {
      try {
        const targetAmountEur = campaign.targetAmountCents / 100
        const progress = await getCampaignProgressUseCase(campaign.campaignId, targetAmountEur)
        
        if (progress && progress.progressPercentage >= 100) {
          // Update campaign status to completed
          await database
            .update(campaigns)
            .set({ 
              status: 'completed',
              isRunning: false,
              updatedAt: now
            })
            .where(eq(campaigns.id, campaign.id))
          
          completedCampaigns.push(campaign)
          console.log(`[CRON] Completed campaign: ${campaign.campaignId} (${campaign.objective})`)
          
          // TODO: Send email notification when email system is ready
          // await sendCampaignCompletedEmail(campaign.userId, campaign.id)
        }
      } catch (error) {
        console.error(`[CRON] Error checking progress for campaign ${campaign.campaignId}:`, error)
        // Continue with other campaigns even if one fails
      }
    }

    return completedCampaigns
  } catch (error) {
    console.error('[CRON] Error updating completed campaigns:', error)
    throw error
  }
}

export { createCampaignSchema, updateCampaignSchema, campaignNeedSchema }
