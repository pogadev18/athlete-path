import { database } from '@/db'
import {
  campaigns,
  campaignNeeds,
  campaignPayments,
  users,
  athleteMedia,
  Campaign,
  NewCampaign,
  CampaignNeed,
  NewCampaignNeed
} from '@/db/schema'
import { eq, desc, sql, and, or, lte } from 'drizzle-orm'
import { UserId } from '@/use-cases/types'

/**
 * Create a new campaign for an athlete
 */
export async function createCampaign(campaignData: Omit<NewCampaign, 'id'>) {
  const [campaign] = await database.insert(campaigns).values(campaignData).returning()
  return campaign as Campaign
}

/**
 * Create campaign needs/budget items
 */
export async function createCampaignNeeds(
  campaignId: number,
  needs: Array<Omit<NewCampaignNeed, 'id' | 'campaignId'>>
) {
  const needsToInsert = needs.map((need, index) => ({
    campaignId,
    title: need.title,
    amountCents: need.amountCents,
    orderIndex: index
  }))

  await database.insert(campaignNeeds).values(needsToInsert)
}

/**
 * Delete all campaign needs for a campaign
 */
export async function deleteCampaignNeeds(campaignId: number) {
  await database.delete(campaignNeeds).where(eq(campaignNeeds.campaignId, campaignId))
}

/**
 * Update campaign needs (delete and recreate)
 */
export async function updateCampaignNeeds(
  campaignId: number,
  needs: Array<Omit<NewCampaignNeed, 'id' | 'campaignId'>>
) {
  // Delete existing needs
  await deleteCampaignNeeds(campaignId)

  // Create new needs
  if (needs.length > 0) {
    await createCampaignNeeds(campaignId, needs)
  }
}

/**
 * Get campaign by campaign ID (slug)
 */
export async function getCampaignByCampaignId(campaignId: string) {
  const campaign = await database.select().from(campaigns).where(eq(campaigns.campaignId, campaignId)).limit(1)

  return campaign[0]
}

/**
 * Get campaign by database ID
 */
export async function getCampaignById(id: number) {
  const campaign = await database.select().from(campaigns).where(eq(campaigns.id, id)).limit(1)

  return campaign[0]
}

/**
 * Get campaigns by user ID with optional status filter
 */
export async function getCampaignsByUserId(userId: UserId, status?: string) {
  if (status) {
    return await database
      .select()
      .from(campaigns)
      .where(and(eq(campaigns.userId, userId), eq(campaigns.status, status as any)))
      .orderBy(desc(campaigns.createdAt))
  }

  return await database.select().from(campaigns).where(eq(campaigns.userId, userId)).orderBy(desc(campaigns.createdAt))
}

/**
 * Get campaign needs for a specific campaign
 */
export async function getCampaignNeeds(campaignId: number) {
  const needs = await database
    .select()
    .from(campaignNeeds)
    .where(eq(campaignNeeds.campaignId, campaignId))
    .orderBy(campaignNeeds.orderIndex)

  return needs
}

/**
 * Get campaign with needs and stats
 */
export async function getCampaignWithDetails(campaignId: string) {
  const campaign = await getCampaignByCampaignId(campaignId)
  if (!campaign) return null

  const needs = await getCampaignNeeds(campaign.id)

  // Get payment stats for the campaign
  const stats = await database
    .select({
      totalAmountCents: sql`COALESCE(SUM(${campaignPayments.amountCents}), 0)`,
      supporterCount: sql`COUNT(DISTINCT ${campaignPayments.customerEmail})`,
      averageAmountCents: sql`COALESCE(ROUND(AVG(${campaignPayments.amountCents})), 0)`
    })
    .from(campaignPayments)
    .where(eq(campaignPayments.campaignId, campaignId))
    .groupBy(campaignPayments.campaignId)

  const campaignStats = stats[0] || { totalAmountCents: 0, supporterCount: 0, averageAmountCents: 0 }

  return {
    ...campaign,
    needs,
    stats: campaignStats
  }
}

/**
 * Update campaign status
 */
export async function updateCampaignStatus(
  campaignId: string,
  status: 'draft' | 'pending_approval' | 'approved' | 'rejected' | 'active' | 'completed' | 'expired',
  options?: {
    rejectionReason?: string
    approvedBy?: UserId
    approvedAt?: Date
  }
) {
  const updateData: any = { status }

  if (options?.rejectionReason) {
    updateData.rejectionReason = options.rejectionReason
  }

  if (options?.approvedBy) {
    updateData.approvedBy = options.approvedBy
  }
  
  if (options?.approvedAt) {
    updateData.approvedAt = options.approvedAt
  }

  const [updated] = await database
    .update(campaigns)
    .set(updateData)
    .where(eq(campaigns.campaignId, campaignId))
    .returning()

  return updated
}

/**
 * Update campaign running status
 */
export async function updateCampaignRunningStatus(campaignId: string, isRunning: boolean) {
  const [updated] = await database
    .update(campaigns)
    .set({ isRunning })
    .where(eq(campaigns.campaignId, campaignId))
    .returning()

  return updated
}

/**
 * Get all campaigns pending approval
 */
export async function getCampaignsPendingApproval() {
  const pendingCampaigns = await database
    .select({
      id: campaigns.id,
      campaignId: campaigns.campaignId,
      title: campaigns.title,
      objective: campaigns.objective,
      targetAmountCents: campaigns.targetAmountCents,
      startDate: campaigns.startDate,
      endDate: campaigns.endDate,
      status: campaigns.status,
      createdAt: campaigns.createdAt,
      athleteName: users.fullName,
      athleteEmail: users.email
    })
    .from(campaigns)
    .innerJoin(users, eq(campaigns.userId, users.id))
    .where(eq(campaigns.status, 'pending_approval'))
    .orderBy(campaigns.createdAt)

  // Get campaign needs for all pending campaigns
  const campaignIds = pendingCampaigns.map((c) => c.id)

  if (campaignIds.length === 0) {
    return []
  }

  // Fetch all needs for these campaigns
  const allNeeds = await database
    .select()
    .from(campaignNeeds)
    .where(sql`${campaignNeeds.campaignId} IN ${campaignIds}`)
    .orderBy(campaignNeeds.orderIndex)

  // Group needs by campaign ID
  const needsByCampaignId = allNeeds.reduce(
    (acc, need) => {
      if (!acc[need.campaignId]) {
        acc[need.campaignId] = []
      }
      acc[need.campaignId].push(need)
      return acc
    },
    {} as Record<number, typeof allNeeds>
  )

  // Map needs to campaigns
  const campaignsWithNeeds = pendingCampaigns.map((campaign) => ({
    ...campaign,
    needs: needsByCampaignId[campaign.id] || []
  }))

  return campaignsWithNeeds
}

/**
 * Get all campaigns for admin view (all statuses) with payment statistics
 */
export async function getAllCampaignsAdmin() {
  const allCampaigns = await database
    .select({
      id: campaigns.id,
      campaignId: campaigns.campaignId,
      title: campaigns.title,
      objective: campaigns.objective,
      targetAmountCents: campaigns.targetAmountCents,
      startDate: campaigns.startDate,
      endDate: campaigns.endDate,
      status: campaigns.status,
      isRunning: campaigns.isRunning,
      createdAt: campaigns.createdAt,
      completedAt: campaigns.completedAt,
      athleteName: users.fullName,
      athleteEmail: users.email,
      athleteId: users.id
    })
    .from(campaigns)
    .innerJoin(users, eq(campaigns.userId, users.id))
    .orderBy(desc(campaigns.createdAt))

  // Get payment statistics for each campaign
  const campaignIds = allCampaigns.map((c) => c.campaignId)
  
  if (campaignIds.length === 0) {
    return []
  }

  // Fetch payment stats for all campaigns
  const statsPromises = campaignIds.map(async (campaignId) => {
    const stats = await database
      .select({
        campaignId: campaignPayments.campaignId,
        totalAmountCents: sql`COALESCE(SUM(${campaignPayments.amountCents}), 0)`,
        supporterCount: sql`COUNT(DISTINCT ${campaignPayments.customerEmail})`
      })
      .from(campaignPayments)
      .where(eq(campaignPayments.campaignId, campaignId))
      .groupBy(campaignPayments.campaignId)

    return stats[0] || { campaignId, totalAmountCents: 0, supporterCount: 0 }
  })

  const allStats = await Promise.all(statsPromises)
  const statsByCampaignId = allStats.reduce(
    (acc, stat) => {
      acc[stat.campaignId] = stat
      return acc
    },
    {} as Record<string, (typeof allStats)[0]>
  )

  // Map stats to campaigns and calculate platform fees
  const campaignsWithStats = allCampaigns.map((campaign) => {
    const stats = statsByCampaignId[campaign.campaignId] || { totalAmountCents: 0, supporterCount: 0 }
    const totalRaisedCents = Number(stats.totalAmountCents)
    const platformFeeCents = Math.round(totalRaisedCents * 0.20) // 20% platform fee
    const athleteReceivesCents = totalRaisedCents - platformFeeCents
    
    return {
      ...campaign,
      stats: {
        totalRaisedCents,
        platformFeeCents,
        athleteReceivesCents,
        supporterCount: Number(stats.supporterCount)
      }
    }
  })

  return campaignsWithStats
}

/**
 * Get all active campaigns
 */
export async function getActiveCampaigns() {
  const activeCampaigns = await database
    .select({
      id: campaigns.id,
      campaignId: campaigns.campaignId,
      objective: campaigns.objective,
      targetAmountCents: campaigns.targetAmountCents,
      startDate: campaigns.startDate,
      endDate: campaigns.endDate,
      status: campaigns.status,
      isRunning: campaigns.isRunning,
      createdAt: campaigns.createdAt,
      athleteName: users.fullName,
      athleteEmail: users.email,
      athleteId: users.id
    })
    .from(campaigns)
    .innerJoin(users, eq(campaigns.userId, users.id))
    .where(and(eq(campaigns.status, 'active'), eq(campaigns.isRunning, true)))
    .orderBy(campaigns.createdAt)

  return activeCampaigns
}

/**
 * Delete campaign (and cascade to needs)
 */
export async function deleteCampaign(campaignId: string) {
  await database.delete(campaigns).where(eq(campaigns.campaignId, campaignId))
}

/**
 * Update campaign details
 */
export async function updateCampaign(
  campaignId: string,
  updates: Partial<Omit<Campaign, 'id' | 'campaignId' | 'createdAt'>>
) {
  const [updated] = await database
    .update(campaigns)
    .set({ ...updates, updatedAt: new Date() })
    .where(eq(campaigns.campaignId, campaignId))
    .returning()

  return updated
}

/**
 * Check if athlete has an active campaign
 */
export async function hasActiveCampaign(userId: UserId) {
  const activeCampaign = await database
    .select({ id: campaigns.id })
    .from(campaigns)
    .where(
      and(eq(campaigns.userId, userId), or(eq(campaigns.status, 'active'), eq(campaigns.status, 'pending_approval')))
    )
    .limit(1)

  return activeCampaign.length > 0
}

/**
 * Generate unique campaign ID for an athlete
 */
export async function generateCampaignId(athleteSlug: string) {
  // Start with index 1
  let index = 1
  let campaignId = `${athleteSlug}-c-${index}`

  // Check if campaign ID already exists
  while (await getCampaignByCampaignId(campaignId)) {
    index++
    campaignId = `${athleteSlug}-c-${index}`
  }

  return campaignId
}

/**
 * Get all public campaigns for an athlete (active, completed, and expired)
 */
export async function getAllPublicCampaignsByAthleteId(athleteId: number) {
  const publicCampaigns = await database
    .select({
      id: campaigns.id,
      campaignId: campaigns.campaignId,
      objective: campaigns.objective,
      title: campaigns.title,
      targetAmountCents: campaigns.targetAmountCents,
      startDate: campaigns.startDate,
      endDate: campaigns.endDate,
      status: campaigns.status,
      isRunning: campaigns.isRunning,
      createdAt: campaigns.createdAt,
      updatedAt: campaigns.updatedAt
    })
    .from(campaigns)
    .where(
      and(
        eq(campaigns.userId, athleteId),
        or(eq(campaigns.status, 'active'), eq(campaigns.status, 'completed'), eq(campaigns.status, 'expired'))
      )
    )
    .orderBy(desc(campaigns.createdAt))

  // Get payment stats for each campaign
  const campaignIds = publicCampaigns.map((c) => c.campaignId)

  if (campaignIds.length === 0) {
    return []
  }

  // Fetch stats for all campaigns
  const statsPromises = campaignIds.map(async (campaignId) => {
    const stats = await database
      .select({
        campaignId: campaignPayments.campaignId,
        totalAmountCents: sql`COALESCE(SUM(${campaignPayments.amountCents}), 0)`,
        supporterCount: sql`COUNT(DISTINCT ${campaignPayments.customerEmail})`
      })
      .from(campaignPayments)
      .where(eq(campaignPayments.campaignId, campaignId))
      .groupBy(campaignPayments.campaignId)

    return stats[0] || { campaignId, totalAmountCents: 0, supporterCount: 0 }
  })

  const allStats = await Promise.all(statsPromises)
  const statsByCampaignId = allStats.reduce(
    (acc, stat) => {
      acc[stat.campaignId] = stat
      return acc
    },
    {} as Record<string, (typeof allStats)[0]>
  )

  // Map stats to campaigns
  const campaignsWithStats = publicCampaigns.map((campaign) => ({
    ...campaign,
    stats: statsByCampaignId[campaign.campaignId] || { totalAmountCents: 0, supporterCount: 0 }
  }))

  return campaignsWithStats
}

/**
 * Get public campaigns for an athlete (active campaigns only)
 */
export async function getPublicCampaignsByAthleteId(athleteId: number) {
  const publicCampaigns = await database
    .select({
      id: campaigns.id,
      campaignId: campaigns.campaignId,
      objective: campaigns.objective,
      targetAmountCents: campaigns.targetAmountCents,
      startDate: campaigns.startDate,
      endDate: campaigns.endDate,
      status: campaigns.status,
      isRunning: campaigns.isRunning,
      createdAt: campaigns.createdAt
    })
    .from(campaigns)
    .where(and(eq(campaigns.userId, athleteId), eq(campaigns.status, 'active'), eq(campaigns.isRunning, true)))
    .orderBy(desc(campaigns.createdAt))

  // Get payment stats for each campaign
  const campaignIds = publicCampaigns.map((c) => c.campaignId)

  if (campaignIds.length === 0) {
    return []
  }

  // Fetch stats for all campaigns
  const statsPromises = campaignIds.map(async (campaignId) => {
    const stats = await database
      .select({
        campaignId: campaignPayments.campaignId,
        totalAmountCents: sql`COALESCE(SUM(${campaignPayments.amountCents}), 0)`,
        supporterCount: sql`COUNT(DISTINCT ${campaignPayments.customerEmail})`
      })
      .from(campaignPayments)
      .where(eq(campaignPayments.campaignId, campaignId))
      .groupBy(campaignPayments.campaignId)

    return stats[0] || { campaignId, totalAmountCents: 0, supporterCount: 0 }
  })

  const allStats = await Promise.all(statsPromises)
  const statsByCampaignId = allStats.reduce(
    (acc, stat) => {
      acc[stat.campaignId] = stat
      return acc
    },
    {} as Record<string, (typeof allStats)[0]>
  )

  // Map stats to campaigns
  const campaignsWithStats = publicCampaigns.map((campaign) => ({
    ...campaign,
    stats: statsByCampaignId[campaign.campaignId] || { totalAmountCents: 0, supporterCount: 0 }
  }))

  return campaignsWithStats
}

/**
 * Get upcoming campaigns for an athlete (approved campaigns not yet running)
 */
export async function getUpcomingCampaignsByAthleteId(athleteId: number, daysThreshold = 30) {
  const futureDate = new Date()
  futureDate.setDate(futureDate.getDate() + daysThreshold)
  
  const upcomingCampaigns = await database
    .select({
      id: campaigns.id,
      campaignId: campaigns.campaignId,
      objective: campaigns.objective,
      targetAmountCents: campaigns.targetAmountCents,
      startDate: campaigns.startDate,
      endDate: campaigns.endDate,
      status: campaigns.status,
      isRunning: campaigns.isRunning,
      createdAt: campaigns.createdAt
    })
    .from(campaigns)
    .where(
      and(
        eq(campaigns.userId, athleteId),
        eq(campaigns.status, 'approved'),
        eq(campaigns.isRunning, false),
        lte(campaigns.startDate, futureDate)
      )
    )
    .orderBy(desc(campaigns.startDate))

  // Get payment stats for each campaign (should be zero, but maintaining consistency)
  const campaignIds = upcomingCampaigns.map((c) => c.campaignId)

  if (campaignIds.length === 0) {
    return []
  }

  // Fetch stats for all campaigns
  const statsPromises = campaignIds.map(async (campaignId) => {
    const stats = await database
      .select({
        campaignId: campaignPayments.campaignId,
        totalAmountCents: sql`COALESCE(SUM(${campaignPayments.amountCents}), 0)`,
        supporterCount: sql`COUNT(DISTINCT ${campaignPayments.customerEmail})`
      })
      .from(campaignPayments)
      .where(eq(campaignPayments.campaignId, campaignId))
      .groupBy(campaignPayments.campaignId)

    return stats[0] || { campaignId, totalAmountCents: 0, supporterCount: 0 }
  })

  const allStats = await Promise.all(statsPromises)
  const statsByCampaignId = allStats.reduce(
    (acc, stat) => {
      acc[stat.campaignId] = stat
      return acc
    },
    {} as Record<string, (typeof allStats)[0]>
  )

  // Map stats to campaigns
  const campaignsWithStats = upcomingCampaigns.map((campaign) => ({
    ...campaign,
    stats: statsByCampaignId[campaign.campaignId] || { totalAmountCents: 0, supporterCount: 0 }
  }))

  return campaignsWithStats
}

/**
 * Get campaign data for social media card generation
 * Returns campaign details, athlete info, top 2 campaign needs, and first photo
 */
export async function getCampaignForSocialCard(campaignId: string, userId: UserId) {
  // Get the campaign with user details
  const campaignData = await database
    .select({
      id: campaigns.id,
      campaignId: campaigns.campaignId,
      title: campaigns.title,
      objective: campaigns.objective,
      targetAmountCents: campaigns.targetAmountCents,
      startDate: campaigns.startDate,
      endDate: campaigns.endDate,
      status: campaigns.status,
      isRunning: campaigns.isRunning,
      userId: campaigns.userId,
      athleteName: users.fullName,
      athleteSlug: users.fullName,
      athleteSport: users.sport,
      athleteDateOfBirth: users.dateOfBirth
    })
    .from(campaigns)
    .innerJoin(users, eq(campaigns.userId, users.id))
    .where(and(
      eq(campaigns.campaignId, campaignId),
      eq(campaigns.userId, userId),
      or(eq(campaigns.status, 'approved'), eq(campaigns.status, 'active'))
    ))
    .limit(1)

  if (campaignData.length === 0) {
    return null
  }

  const campaign = campaignData[0]

  // Get top 2 campaign needs (highest amounts first)
  const needs = await database
    .select({
      title: campaignNeeds.title,
      amountCents: campaignNeeds.amountCents
    })
    .from(campaignNeeds)
    .where(eq(campaignNeeds.campaignId, campaign.id))
    .orderBy(desc(campaignNeeds.amountCents))
    .limit(2)

  // Get the first photo from athlete's media gallery
  const media = await database
    .select({
      mediaId: athleteMedia.mediaId,
      type: athleteMedia.type,
      originalFilename: athleteMedia.originalFilename
    })
    .from(athleteMedia)
    .where(and(
      eq(athleteMedia.userId, userId),
      eq(athleteMedia.type, 'photo'),
      eq(athleteMedia.uploadStatus, 'completed')
    ))
    .orderBy(athleteMedia.orderIndex)
    .limit(1)

  console.log(`Searched for photos for user ${userId}, found ${media.length} photos`)
  if (media.length > 0) {
    console.log('First photo:', media[0])
  }

  // Get campaign stats (supporters and amount raised)
  const statsData = await database
    .select({
      totalAmountCents: sql`COALESCE(SUM(${campaignPayments.amountCents}), 0)`,
      supporterCount: sql`COUNT(DISTINCT ${campaignPayments.customerEmail})`
    })
    .from(campaignPayments)
    .where(eq(campaignPayments.campaignId, campaign.campaignId))
    .groupBy(campaignPayments.campaignId)

  const stats = statsData[0] || { totalAmountCents: 0, supporterCount: 0 }

  return {
    campaign,
    needs,
    firstPhoto: media[0] || null,
    stats: {
      totalAmountCents: Number(stats.totalAmountCents),
      supporterCount: Number(stats.supporterCount)
    }
  }
}

/**
 * Get campaign data for social media card generation (Admin version)
 * Returns campaign details, athlete info, top 2 campaign needs, first photo, and stats
 */
export async function getCampaignForSocialCardAdmin(campaignId: string) {
  // Get the campaign with user details (no user restriction for admin)
  const campaignData = await database
    .select({
      id: campaigns.id,
      campaignId: campaigns.campaignId,
      title: campaigns.title,
      objective: campaigns.objective,
      targetAmountCents: campaigns.targetAmountCents,
      startDate: campaigns.startDate,
      endDate: campaigns.endDate,
      status: campaigns.status,
      isRunning: campaigns.isRunning,
      userId: campaigns.userId,
      athleteName: users.fullName,
      athleteSlug: users.fullName,
      athleteSport: users.sport,
      athleteDateOfBirth: users.dateOfBirth
    })
    .from(campaigns)
    .innerJoin(users, eq(campaigns.userId, users.id))
    .where(and(
      eq(campaigns.campaignId, campaignId),
      or(eq(campaigns.status, 'approved'), eq(campaigns.status, 'active'))
    ))
    .limit(1)

  if (campaignData.length === 0) {
    return null
  }
  const campaign = campaignData[0]

  // Get top 2 campaign needs (highest amounts first)
  const needs = await database
    .select({
      title: campaignNeeds.title,
      amountCents: campaignNeeds.amountCents
    })
    .from(campaignNeeds)
    .where(eq(campaignNeeds.campaignId, campaign.id))
    .orderBy(desc(campaignNeeds.amountCents))
    .limit(2)

  // Get the first photo from athlete's media gallery
  const media = await database
    .select({
      mediaId: athleteMedia.mediaId,
      type: athleteMedia.type,
      originalFilename: athleteMedia.originalFilename
    })
    .from(athleteMedia)
    .where(and(
      eq(athleteMedia.userId, campaign.userId),
      eq(athleteMedia.type, 'photo'),
      eq(athleteMedia.uploadStatus, 'completed')
    ))
    .orderBy(athleteMedia.orderIndex)
    .limit(1)

  // Get campaign stats (supporters and amount raised)
  const statsData = await database
    .select({
      totalAmountCents: sql`COALESCE(SUM(${campaignPayments.amountCents}), 0)`,
      supporterCount: sql`COUNT(DISTINCT ${campaignPayments.customerEmail})`
    })
    .from(campaignPayments)
    .where(eq(campaignPayments.campaignId, campaign.campaignId))
    .groupBy(campaignPayments.campaignId)

  const stats = statsData[0] || { totalAmountCents: 0, supporterCount: 0 }

  return {
    campaign,
    needs,
    firstPhoto: media[0] || null,
    stats: {
      totalAmountCents: Number(stats.totalAmountCents),
      supporterCount: Number(stats.supporterCount)
    }
  }
}
