import { z } from 'zod'
import { AuthenticationError, PublicError } from '@/use-cases/errors'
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
import { and, eq, inArray } from 'drizzle-orm'
import { database } from '@/db'
import { campaigns } from '@/db/schema'
import { getCampaignProgressUseCase } from '@/use-cases/campaign-payments'
import { normalizeToSlug } from '@/lib/string-utils'
import { getUser } from '@/data-access/users'
import { sendEmail } from '@/lib/send-email'
import CampaignExpiredEmail from '@/emails/campaign-expired'

// Campaign validation schemas
const campaignNeedSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255, 'Title too long'),
  amountCents: z.number().min(1, 'Amount must be greater than 0').max(1000000, 'Amount too large')
})

const createCampaignSchema = z
  .object({
    campaignId: z.string().optional(), // Optional for existing drafts
    title: z.string().min(5, 'Title must be at least 5 characters').max(60, 'Title too long'),
    objective: z.string().min(50, 'Objective must be at least 50 characters').max(1450, 'Descrierea este prea lungă'),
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
      return diffDays >= 30 && diffDays <= 45
    },
    {
      message: 'Campaign duration must be between 30 and 45 days',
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
    objective: z.string().min(50, 'Objective must be at least 50 characters').max(1450, 'Descrierea este prea lungă'),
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

// Schema for updating draft campaigns (more lenient validation)
const updateDraftCampaignSchema = z
  .object({
    title: z.string().max(60, 'Title too long').optional(),
    objective: z.string().max(1450, 'Descrierea este prea lungă').optional(),
    startDate: z.date().optional(),
    endDate: z.date().optional(),
    needs: z.array(campaignNeedSchema).max(10, 'Maximum 10 budget items allowed').optional()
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

// Schema for saving draft campaigns with minimal validation
const saveDraftSchema = z.object({
  campaignId: z.string().optional(), // Optional for new drafts
  title: z.string().max(60, 'Title too long').optional(),
  objective: z.string().max(1450, 'Descrierea este prea lungă').optional(),
  startDate: z.date().optional(),
  endDate: z.date().optional(),
  needs: z
    .array(
      z.object({
        title: z.string().max(255, 'Title too long').optional(),
        amountCents: z.number().optional()
      })
    )
    .max(10, 'Maximum 10 budget items allowed')
    .optional()
})

/**
 * Create a new campaign for an athlete
 */
export async function createCampaignUseCase(campaignData: z.infer<typeof createCampaignSchema>) {
  const user = await assertAuthenticated()

  if (user.role !== 'athlete') {
    throw new AuthenticationError()
  }

  if (user.profileStatus !== 'approved') {
    throw new PublicError('Your profile must be approved before creating campaigns')
  }

  const validatedData = createCampaignSchema.parse(campaignData)

  // Check if athlete already has an active campaign
  const hasActive = await hasActiveCampaign(user.id)

  if (hasActive) {
    throw new PublicError('You already have an active or pending campaign')
  }

  // If campaignId is provided, this means we're finalizing an existing draft
  if (validatedData.campaignId) {
    const existingCampaign = await getCampaignByCampaignId(validatedData.campaignId)

    if (!existingCampaign) {
      throw new PublicError('Campaign not found')
    }

    if (existingCampaign.userId !== user.id) {
      throw new AuthenticationError()
    }

    if (existingCampaign.status !== 'draft') {
      throw new PublicError('Only draft campaigns can be finalized')
    }

    // Update the existing draft with final data
    const updatedCampaign = await updateCampaign(validatedData.campaignId, {
      title: validatedData.title,
      objective: validatedData.objective,
      startDate: validatedData.startDate,
      endDate: validatedData.endDate
    })

    // Calculate target amount from needs
    const targetAmountCents = validatedData.needs.reduce((sum, need) => sum + need.amountCents, 0)
    await updateCampaign(validatedData.campaignId, { targetAmountCents })

    // Update campaign needs
    await updateCampaignNeeds(existingCampaign.id, validatedData.needs)

    return { ...updatedCampaign, needs: validatedData.needs }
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

  const campaign = await getCampaignWithDetails(campaignId)
  if (!campaign) {
    throw new PublicError('Campaign not found')
  }

  if (campaign.userId !== user.id) {
    throw new AuthenticationError()
  }

  if (campaign.status !== 'draft' && campaign.status !== 'rejected') {
    throw new PublicError('Only draft campaigns can be submitted for approval')
  }

  // Check if athlete already has a campaign in pending_approval or active status
  const athleteCampaigns = await getCampaignsByUserId(user.id)
  const hasPendingOrActive = athleteCampaigns.some(
    (c) => c.campaignId !== campaignId && (c.status === 'pending_approval' || c.status === 'active')
  )

  if (hasPendingOrActive) {
    throw new PublicError(
      'Nu poți trimite această campanie spre aprobare, deoarece ai deja una activă sau aflată în proces de aprobare. Reține că poate exista doar o singură campanie activă sau în curs de aprobare la un moment dat.'
    )
  }

  // Validate that the campaign is complete before submission
  const validationErrors = []

  if (!campaign.title || campaign.title.trim().length < 5) {
    validationErrors.push('Titlul campaniei trebuie să aibă cel puțin 5 caractere')
  }

  if (!campaign.objective || campaign.objective.trim().length < 50) {
    validationErrors.push('Descrierea trebuie să aibă cel puțin 50 de caractere')
  }

  if (!campaign.needs || campaign.needs.length === 0) {
    validationErrors.push('Campania trebuie să aibă cel puțin un element de buget')
  } else {
    // Check if all needs have valid data
    const invalidNeeds = campaign.needs.filter((need) => !need.title || !need.amountCents || need.amountCents <= 0)
    if (invalidNeeds.length > 0) {
      validationErrors.push('Toate elementele de buget trebuie să aibă un titlu și o sumă validă')
    }

    // Check total amount is within limits
    const totalAmountCents = campaign.needs.reduce((sum, need) => sum + (need.amountCents || 0), 0)
    if (totalAmountCents < 30000) {
      validationErrors.push('Suma totală trebuie să fie cel puțin 300 EUR')
    }
    if (totalAmountCents > 1000000) {
      validationErrors.push('Suma totală nu poate depăși 10,000 EUR')
    }
  }

  // Check campaign duration
  if (campaign.startDate && campaign.endDate) {
    const diffDays = Math.ceil((campaign.endDate.getTime() - campaign.startDate.getTime()) / (1000 * 60 * 60 * 24))
    if (diffDays < 21) {
      validationErrors.push('Campania trebuie să dureze cel puțin 21 de zile')
    }
    if (diffDays > 180) {
      validationErrors.push('Campania nu poate dura mai mult de 180 de zile')
    }
  }

  if (validationErrors.length > 0) {
    throw new PublicError(`Campania nu poate fi trimisă pentru aprobare:\n\n${validationErrors.join('\n')}`)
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
export async function updateCampaignUseCase(
  campaignId: string,
  updates: z.infer<typeof updateCampaignSchema> | z.infer<typeof updateDraftCampaignSchema>
) {
  const user = await assertAuthenticated()

  if (user.role !== 'athlete') {
    throw new AuthenticationError()
  }

  const campaign = await getCampaignByCampaignId(campaignId)
  if (!campaign) {
    throw new PublicError('Campaign not found')
  }

  if (campaign.userId !== user.id) {
    throw new AuthenticationError()
  }

  if (
    campaign.status !== 'draft' &&
    campaign.status !== 'rejected' &&
    !(campaign.status === 'approved' && !campaign.isRunning)
  ) {
    throw new PublicError('Only draft, rejected, or approved campaigns that have not started can be updated')
  }

  // Use appropriate schema based on campaign status
  const validatedUpdates =
    campaign.status === 'draft' ||
    campaign.status === 'rejected' ||
    (campaign.status === 'approved' && !campaign.isRunning)
      ? updateDraftCampaignSchema.parse(updates)
      : updateCampaignSchema.parse(updates)

  // Extract needs from updates if present
  const { needs, ...campaignUpdates } = validatedUpdates

  // Update campaign basic info
  const updatedCampaign = await updateCampaign(campaignId, campaignUpdates)

  // If editing an approved campaign that hasn't started, revert to pending approval
  if (campaign.status === 'approved' && !campaign.isRunning) {
    await updateCampaign(campaignId, {
      status: 'pending_approval',
      approvedBy: null,
      approvedAt: null
    })
  }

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
 * Delete campaign (only drafts and rejected campaigns)
 */
export async function deleteCampaignUseCase(campaignId: string) {
  const user = await assertAuthenticated()

  if (user.role !== 'athlete') {
    throw new AuthenticationError()
  }

  const campaign = await getCampaignByCampaignId(campaignId)
  if (!campaign) {
    throw new PublicError('Campaign not found')
  }

  if (campaign.userId !== user.id) {
    throw new AuthenticationError()
  }

  if (campaign.status !== 'draft' && campaign.status !== 'rejected') {
    throw new PublicError('Only draft and rejected campaigns can be deleted')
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
  const { getRomaniaTime, debugDateTimezone } = await import('@/lib/timezone')
  
  const now = new Date()
  const nowInRomania = getRomaniaTime()
  
  console.log(`[CRON] Activating pending campaigns...`)
  debugDateTimezone(now, 'Current UTC time')
  debugDateTimezone(nowInRomania, 'Current Romania time')

  try {
    // First, find all approved campaigns that are not yet active
    const pendingCampaigns = await database
      .select({
        id: campaigns.id,
        userId: campaigns.userId,
        campaignId: campaigns.campaignId,
        title: campaigns.title,
        objective: campaigns.objective,
        startDate: campaigns.startDate,
        status: campaigns.status,
        isRunning: campaigns.isRunning
      })
      .from(campaigns)
      .where(and(eq(campaigns.status, 'approved'), eq(campaigns.isRunning, false)))

    console.log(`[CRON] Found ${pendingCampaigns.length} pending campaigns to check`)
    
    // Filter campaigns that should be activated using timezone-aware comparison
    const campaignsToActivateIds: number[] = []
    
    for (const campaign of pendingCampaigns) {
      console.log(`[CRON] Checking campaign ${campaign.campaignId} (${campaign.title})`)
      debugDateTimezone(campaign.startDate, `Campaign ${campaign.campaignId} start date`)
      
      // Use timezone-aware comparison - check if campaign start date has passed in Romania timezone
      
      console.log(`[CRON] Campaign start (UTC): ${campaign.startDate.toISOString()}`)
      console.log(`[CRON] Current time (Romania): ${nowInRomania.toISOString()}`)
      console.log(`[CRON] Campaign start timestamp: ${campaign.startDate.getTime()}`)
      console.log(`[CRON] Current Romania timestamp: ${nowInRomania.getTime()}`)
      
      if (campaign.startDate <= nowInRomania) {
        console.log(`[CRON] Campaign ${campaign.campaignId} should be activated`)
        campaignsToActivateIds.push(campaign.id)
      } else {
        console.log(`[CRON] Campaign ${campaign.campaignId} not ready for activation yet`)
      }
    }
    
    // Activate the campaigns that should be activated (only if there are any)
    const campaignsToActivate = campaignsToActivateIds.length > 0 
      ? await database
          .update(campaigns)
          .set({
            status: 'active',
            isRunning: true,
            updatedAt: now
          })
          .where(inArray(campaigns.id, campaignsToActivateIds))
          .returning({
            id: campaigns.id,
            userId: campaigns.userId,
            campaignId: campaigns.campaignId,
            title: campaigns.title,
            objective: campaigns.objective,
            startDate: campaigns.startDate
          })
      : []

    // Log each activated campaign
    for (const campaign of campaignsToActivate) {
      console.log(`[CRON] Activated campaign: ${campaign.campaignId} (${campaign.title})`)
      if (campaign.startDate) {
        debugDateTimezone(campaign.startDate, `Campaign start date`)
      }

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
  const { getRomaniaTime, debugDateTimezone } = await import('@/lib/timezone')
  
  const now = new Date()
  const nowInRomania = getRomaniaTime()
  
  console.log(`[CRON] Updating expired campaigns...`)
  debugDateTimezone(now, 'Current UTC time')
  debugDateTimezone(nowInRomania, 'Current Romania time')

  try {
    // First, find all active campaigns
    const activeCampaigns = await database
      .select({
        id: campaigns.id,
        userId: campaigns.userId,
        campaignId: campaigns.campaignId,
        objective: campaigns.objective,
        endDate: campaigns.endDate,
        status: campaigns.status
      })
      .from(campaigns)
      .where(eq(campaigns.status, 'active'))

    console.log(`[CRON] Found ${activeCampaigns.length} active campaigns to check for expiration`)
    
    // Filter campaigns that should be expired using timezone-aware comparison
    const campaignsToExpireIds: number[] = []
    
    for (const campaign of activeCampaigns) {
      console.log(`[CRON] Checking campaign ${campaign.campaignId} for expiration`)
      debugDateTimezone(campaign.endDate, `Campaign ${campaign.campaignId} end date`)
      
      // Use timezone-aware comparison - check if campaign end date has passed in Romania timezone
      console.log(`[CRON] Campaign end (UTC): ${campaign.endDate.toISOString()}`)
      console.log(`[CRON] Current time (Romania): ${nowInRomania.toISOString()}`)
      console.log(`[CRON] Campaign end timestamp: ${campaign.endDate.getTime()}`)
      console.log(`[CRON] Current Romania timestamp: ${nowInRomania.getTime()}`)
      
      if (campaign.endDate <= nowInRomania) {
        console.log(`[CRON] Campaign ${campaign.campaignId} should be expired`)
        campaignsToExpireIds.push(campaign.id)
      } else {
        console.log(`[CRON] Campaign ${campaign.campaignId} not ready for expiration yet`)
      }
    }
    
    // Expire the campaigns that should be expired (only if there are any)
    const expiredCampaigns = campaignsToExpireIds.length > 0
      ? await database
          .update(campaigns)
          .set({
            status: 'expired',
            isRunning: false,
            updatedAt: now
          })
          .where(inArray(campaigns.id, campaignsToExpireIds))
          .returning({
            id: campaigns.id,
            userId: campaigns.userId,
            campaignId: campaigns.campaignId,
            objective: campaigns.objective,
            endDate: campaigns.endDate
          })
      : []

    // Log each expired campaign and send email notifications
    for (const campaign of expiredCampaigns) {
      console.log(`[CRON] Expired campaign: ${campaign.campaignId} (${campaign.objective})`)
      if (campaign.endDate) {
        debugDateTimezone(campaign.endDate, `Campaign end date`)
      }

      try {
        // Get athlete details
        const athlete = await getUser(campaign.userId)
        if (!athlete || !athlete.email) {
          console.error(
            `[CRON] Cannot send email for expired campaign ${campaign.campaignId}: athlete not found or no email`
          )
          continue
        }

        // Get campaign details and progress
        const campaignDetails = await getCampaignByCampaignId(campaign.campaignId)
        if (!campaignDetails) {
          console.error(`[CRON] Cannot get campaign details for ${campaign.campaignId}`)
          continue
        }

        const targetAmountEur = campaignDetails.targetAmountCents / 100
        const progress = await getCampaignProgressUseCase(campaign.campaignId, targetAmountEur)

        const totalRaisedAmount = progress?.amountRaised || 0
        const supportersCount = progress?.supporterCount || 0
        const progressPercentage = progress?.progressPercentage || 0

        // Send expired campaign email
        await sendEmail({
          email: athlete.email,
          subject: `Campania ta "${campaignDetails.title}" s-a încheiat`,
          body: CampaignExpiredEmail({
            athleteId: athlete.id,
            athleteName: athlete.fullName || athlete.email || 'Atlet',
            campaignTitle: campaignDetails.title,
            campaignId: campaign.campaignId,
            totalRaisedAmount,
            targetAmount: targetAmountEur,
            supportersCount,
            progressPercentage
          })
        })

        console.log(`[CRON] Sent expired campaign email to ${athlete.email} for campaign ${campaign.campaignId}`)
      } catch (error) {
        console.error(`[CRON] Failed to send expired campaign email for ${campaign.campaignId}:`, error)
      }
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
  const now = new Date() // Keep original for updatedAt field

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

          // Note: Completion emails are sent immediately via Stripe webhook
          // when campaigns reach 100% funding to provide instant notification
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

/**
 * Save campaign draft with partial data (for auto-save)
 */
export async function saveCampaignDraftUseCase(draftData: z.infer<typeof saveDraftSchema>) {
  const user = await assertAuthenticated()

  if (user.role !== 'athlete') {
    throw new AuthenticationError()
  }

  if (user.profileStatus !== 'approved') {
    throw new PublicError('Your profile must be approved before creating campaigns')
  }

  const validatedData = saveDraftSchema.parse(draftData)

  // If campaignId is provided, update existing draft
  if (validatedData.campaignId) {
    const existingCampaign = await getCampaignByCampaignId(validatedData.campaignId)

    if (!existingCampaign) {
      throw new PublicError('Campaign not found')
    }

    if (existingCampaign.userId !== user.id) {
      throw new AuthenticationError()
    }

    if (
      existingCampaign.status !== 'draft' &&
      existingCampaign.status !== 'rejected' &&
      !(existingCampaign.status === 'approved' && !existingCampaign.isRunning)
    ) {
      throw new PublicError('Only draft, rejected, or approved campaigns that have not started can be auto-saved')
    }

    // Extract needs from updates if present
    const { needs, campaignId, ...campaignUpdates } = validatedData

    // Update campaign basic info
    const updatedCampaign = await updateCampaign(validatedData.campaignId, campaignUpdates)

    // Update needs if provided
    if (needs && needs.length > 0) {
      // Filter out empty needs and ensure they have required properties
      const validNeeds = needs.filter(
        (need): need is { title: string; amountCents: number } => !!need.title && !!need.amountCents
      )

      if (validNeeds.length > 0) {
        // Calculate new target amount from valid needs
        const targetAmountCents = validNeeds.reduce((sum, need) => sum + need.amountCents, 0)

        // Update campaign with new target amount
        await updateCampaign(validatedData.campaignId, { targetAmountCents })

        // Update the needs
        await updateCampaignNeeds(existingCampaign.id, validNeeds)
      }
    }

    return { ...updatedCampaign, isNew: false }
  }

  // Create new draft campaign - only if we have some meaningful data
  if (!validatedData.title && !validatedData.objective) {
    throw new PublicError('At least title or objective is required to create a draft')
  }

  // Generate unique campaign ID with normalized slug
  const athleteSlug = user.fullName ? normalizeToSlug(user.fullName) : `athlete-${user.id}`
  const campaignId = await generateCampaignId(athleteSlug)

  // Create campaign with default values for missing fields
  const campaign = await createCampaign({
    campaignId,
    userId: user.id,
    title: validatedData.title || '',
    objective: validatedData.objective || '',
    targetAmountCents: 0, // Will be updated when needs are added
    startDate: validatedData.startDate || new Date(),
    endDate: validatedData.endDate || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    status: 'draft',
    isRunning: false,
    approvedBy: null,
    approvedAt: null,
    rejectionReason: null
  })

  // Create campaign needs if provided
  if (validatedData.needs && validatedData.needs.length > 0) {
    const validNeeds = validatedData.needs.filter(
      (need): need is { title: string; amountCents: number } => !!need.title && !!need.amountCents
    )

    if (validNeeds.length > 0) {
      const targetAmountCents = validNeeds.reduce((sum, need) => sum + need.amountCents, 0)
      await updateCampaign(campaign.campaignId, { targetAmountCents })
      await createCampaignNeeds(campaign.id, validNeeds)
    }
  }

  return { ...campaign, isNew: true }
}

export { createCampaignSchema, updateCampaignSchema, updateDraftCampaignSchema, campaignNeedSchema, saveDraftSchema }
