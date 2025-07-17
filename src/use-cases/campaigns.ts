import { z } from 'zod'
import { AuthenticationError } from '@/use-cases/errors'
import {
  createCampaign,
  createCampaignNeeds,
  updateCampaignNeeds,
  getCampaignByCampaignId,
  getCampaignById,
  getCampaignsByUserId,
  getCampaignWithDetails,
  updateCampaignStatus,
  updateCampaignRunningStatus,
  getCampaignsPendingApproval,
  getActiveCampaigns,
  deleteCampaign,
  updateCampaign,
  hasActiveCampaign,
  generateCampaignId
} from '@/data-access/campaigns'
import { assertAuthenticated } from '@/lib/session'
import { UserId } from '@/use-cases/types'
import { getUser } from '@/data-access/users'

// Campaign validation schemas
const campaignNeedSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255, 'Title too long'),
  amountCents: z.number().min(1, 'Amount must be greater than 0').max(1000000, 'Amount too large')
})

const createCampaignSchema = z
  .object({
    objective: z.string().min(10, 'Objective must be at least 10 characters').max(200, 'Objective too long'),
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
    objective: z.string().min(10, 'Objective must be at least 10 characters').max(200, 'Objective too long').optional(),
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

const approveCampaignSchema = z.object({
  campaignId: z.string(),
  approved: z.boolean(),
  rejectionReason: z.string().optional()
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
    throw new Error('Your profile must be approved before creating campaigns')
  }

  const validatedData = createCampaignSchema.parse(campaignData)

  // Check if athlete already has an active campaign
  const hasActive = await hasActiveCampaign(user.id)

  if (hasActive) {
    throw new Error('You already have an active or pending campaign')
  }

  // Generate unique campaign ID
  const athleteSlug = user.fullName?.toLowerCase().replace(/\s+/g, '-') || `athlete-${user.id}`
  const campaignId = await generateCampaignId(athleteSlug)

  // Calculate target amount from needs
  const targetAmountCents = validatedData.needs.reduce((sum, need) => sum + need.amountCents, 0)

  // Create campaign
  const campaign = await createCampaign({
    campaignId,
    userId: user.id,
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

  if (campaign.status !== 'draft') {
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
 * Admin: Get campaigns pending approval
 */
export async function getCampaignsPendingApprovalUseCase() {
  const user = await assertAuthenticated()

  if (!user.isAdmin) {
    throw new AuthenticationError()
  }

  const campaigns = await getCampaignsPendingApproval()
  return campaigns
}

/**
 * Admin: Approve or reject campaign
 */
export async function approveCampaignUseCase(approvalData: z.infer<typeof approveCampaignSchema>) {
  const user = await assertAuthenticated()

  if (!user.isAdmin) {
    throw new AuthenticationError()
  }

  const validatedData = approveCampaignSchema.parse(approvalData)

  const campaign = await getCampaignByCampaignId(validatedData.campaignId)
  if (!campaign) {
    throw new Error('Campaign not found')
  }

  if (campaign.status !== 'pending_approval') {
    throw new Error('Only pending campaigns can be approved or rejected')
  }

  // Get athlete details for email
  const athlete = await getUser(campaign.userId)
  if (!athlete) {
    throw new Error('Athlete not found')
  }

  if (validatedData.approved) {
    // Approve campaign and make it active
    await updateCampaignStatus(validatedData.campaignId, 'approved', {
      approvedBy: user.id,
      approvedAt: new Date()
    })

    // Make campaign active and running
    await updateCampaignStatus(validatedData.campaignId, 'active')
    await updateCampaignRunningStatus(validatedData.campaignId, true)
  } else {
    // Reject campaign
    await updateCampaignStatus(validatedData.campaignId, 'rejected', {
      rejectionReason: validatedData.rejectionReason || 'No reason provided'
    })
  }

  return { 
    success: true, 
    approved: validatedData.approved,
    athleteEmail: athlete.email || '',
    athleteName: athlete.fullName || athlete.email || 'Atlet',
    campaignObjective: campaign.objective,
    campaignId: campaign.campaignId,
    rejectionReason: validatedData.rejectionReason
  }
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

  if (campaign.status !== 'draft') {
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

export { createCampaignSchema, updateCampaignSchema, approveCampaignSchema, campaignNeedSchema }
