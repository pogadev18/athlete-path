import { database } from '@/db'
import { campaigns, campaignPayments } from '@/db/schema'
import { eq, sql, and, gte, lte, desc, asc, isNotNull } from 'drizzle-orm'

// Types for supporter data
export interface SupporterMetrics {
  totalUniqueSupporters: number
  totalDonations: number
  totalRaisedCents: number
  averageDonationCents: number
}

export interface CampaignSupporterData {
  campaignId: string
  campaignTitle: string
  uniqueSupporters: number
  totalDonations: number
  totalRaisedCents: number
  targetAmountCents: number
  percentageReached: number
  donations: DonationDetail[]
}

export interface DonationDetail {
  id: number
  amountCents: number
  donorDisplayName: string | null
  isAnonymous: boolean | null
  supportMessage: string | null
  paidAt: Date
  customerEmail: string | null
}

export interface TopSupporter {
  displayName: string
  totalContributedCents: number
  donationCount: number
  isAnonymous: boolean | null
}

export interface SupporterGrowthData {
  date: string
  newSupporters: number
  totalDonations: number
  amountRaisedCents: number
}

export interface DateRange {
  startDate: Date
  endDate: Date
}

/**
 * Get overall supporter metrics for an athlete across all campaigns
 */
export async function getAthleteSupporterMetrics(userId: number): Promise<SupporterMetrics> {
  const result = await database
    .select({
      totalUniqueSupporters: sql<number>`COUNT(DISTINCT ${campaignPayments.customerEmail}) FILTER (WHERE ${campaignPayments.customerEmail} IS NOT NULL)`,
      totalDonations: sql<number>`COUNT(*)`,
      totalRaisedCents: sql<number>`COALESCE(SUM(${campaignPayments.amountCents}), 0)`,
      averageDonationCents: sql<number>`COALESCE(AVG(${campaignPayments.amountCents}), 0)`
    })
    .from(campaignPayments)
    .innerJoin(campaigns, eq(campaignPayments.campaignId, campaigns.campaignId))
    .where(eq(campaigns.userId, userId))

  return (
    result[0] || {
      totalUniqueSupporters: 0,
      totalDonations: 0,
      totalRaisedCents: 0,
      averageDonationCents: 0
    }
  )
}

/**
 * Get supporter data for a specific campaign
 */
export async function getCampaignSupporters(campaignId: string): Promise<CampaignSupporterData | null> {
  // First get campaign details
  const campaign = await database
    .select({
      campaignId: campaigns.campaignId,
      campaignTitle: campaigns.title,
      targetAmountCents: campaigns.targetAmountCents
    })
    .from(campaigns)
    .where(eq(campaigns.campaignId, campaignId))
    .limit(1)

  if (!campaign[0]) {
    return null
  }

  // Get aggregated metrics
  const metrics = await database
    .select({
      uniqueSupporters: sql<number>`COUNT(DISTINCT ${campaignPayments.customerEmail}) FILTER (WHERE ${campaignPayments.customerEmail} IS NOT NULL)`,
      totalDonations: sql<number>`COUNT(*)`,
      totalRaisedCents: sql<number>`COALESCE(SUM(${campaignPayments.amountCents}), 0)`
    })
    .from(campaignPayments)
    .where(eq(campaignPayments.campaignId, campaignId))

  // Get donation details
  const donations = await database
    .select({
      id: campaignPayments.id,
      amountCents: campaignPayments.amountCents,
      donorDisplayName: campaignPayments.donorDisplayName,
      isAnonymous: campaignPayments.isAnonymous,
      supportMessage: campaignPayments.supportMessage,
      paidAt: campaignPayments.paidAt,
      customerEmail: campaignPayments.customerEmail
    })
    .from(campaignPayments)
    .where(eq(campaignPayments.campaignId, campaignId))
    .orderBy(desc(campaignPayments.paidAt))

  const { uniqueSupporters, totalDonations, totalRaisedCents } = metrics[0]
  const percentageReached = Math.round((totalRaisedCents / campaign[0].targetAmountCents) * 100)

  return {
    ...campaign[0],
    uniqueSupporters,
    totalDonations,
    totalRaisedCents,
    percentageReached,
    donations
  }
}

/**
 * Get all campaigns with supporter metrics for an athlete
 */
export async function getAthleteCampaignsWithMetrics(userId: number) {
  const campaignsData = await database
    .select({
      campaignId: campaigns.campaignId,
      campaignTitle: campaigns.title,
      targetAmountCents: campaigns.targetAmountCents,
      status: campaigns.status,
      startDate: campaigns.startDate,
      endDate: campaigns.endDate
    })
    .from(campaigns)
    .where(eq(campaigns.userId, userId))
    .orderBy(desc(campaigns.createdAt))

  const campaignsWithMetrics = await Promise.all(
    campaignsData.map(async (campaign) => {
      const metrics = await database
        .select({
          uniqueSupporters: sql<number>`COUNT(DISTINCT ${campaignPayments.customerEmail}) FILTER (WHERE ${campaignPayments.customerEmail} IS NOT NULL)`,
          totalDonations: sql<number>`COUNT(*)`,
          totalRaisedCents: sql<number>`COALESCE(SUM(${campaignPayments.amountCents}), 0)`
        })
        .from(campaignPayments)
        .where(eq(campaignPayments.campaignId, campaign.campaignId))

      const { uniqueSupporters, totalDonations, totalRaisedCents } = metrics[0]
      const percentageReached = Math.round((totalRaisedCents / campaign.targetAmountCents) * 100)

      return {
        ...campaign,
        uniqueSupporters,
        totalDonations,
        totalRaisedCents,
        percentageReached,
        donations: [] // Empty array for list view, use getCampaignSupporters for full details
      }
    })
  )

  return campaignsWithMetrics
}

/**
 * Get top supporters for an athlete
 */
export async function getTopSupporters(userId: number, limit: number = 10): Promise<TopSupporter[]> {
  const result = await database
    .select({
      displayName: sql<string>`CASE 
        WHEN ${campaignPayments.isAnonymous} = true THEN 'Susținător Anonim'
        WHEN ${campaignPayments.donorDisplayName} IS NOT NULL THEN ${campaignPayments.donorDisplayName}
        ELSE 'Susținător'
      END`,
      totalContributedCents: sql<number>`SUM(${campaignPayments.amountCents})`,
      donationCount: sql<number>`COUNT(*)`,
      isAnonymous: campaignPayments.isAnonymous
    })
    .from(campaignPayments)
    .innerJoin(campaigns, eq(campaignPayments.campaignId, campaigns.campaignId))
    .where(eq(campaigns.userId, userId))
    .groupBy(
      sql`CASE 
        WHEN ${campaignPayments.isAnonymous} = true THEN 'anonymous'
        WHEN ${campaignPayments.customerEmail} IS NOT NULL THEN ${campaignPayments.customerEmail}
        ELSE ${campaignPayments.id}::text
      END`,
      campaignPayments.donorDisplayName,
      campaignPayments.isAnonymous
    )
    .orderBy(desc(sql`SUM(${campaignPayments.amountCents})`))
    .limit(limit)
  return result
}

/**
 * Get recent donations for an athlete
 */
export async function getRecentDonations(userId: number, limit: number = 10) {
  const donations = await database
    .select({
      id: campaignPayments.id,
      campaignId: campaignPayments.campaignId,
      campaignTitle: campaigns.title,
      amountCents: campaignPayments.amountCents,
      donorDisplayName: campaignPayments.donorDisplayName,
      isAnonymous: campaignPayments.isAnonymous,
      supportMessage: campaignPayments.supportMessage,
      paidAt: campaignPayments.paidAt
    })
    .from(campaignPayments)
    .innerJoin(campaigns, eq(campaignPayments.campaignId, campaigns.campaignId))
    .where(eq(campaigns.userId, userId))
    .orderBy(desc(campaignPayments.paidAt))
    .limit(limit)

  return donations
}

/**
 * Get supporter growth data over time
 */
export async function getSupporterGrowthData(userId: number, dateRange: DateRange): Promise<SupporterGrowthData[]> {
  const result = await database
    .select({
      date: sql<string>`DATE(${campaignPayments.paidAt})`,
      newSupporters: sql<number>`COUNT(DISTINCT ${campaignPayments.customerEmail}) FILTER (WHERE ${campaignPayments.customerEmail} IS NOT NULL)`,
      totalDonations: sql<number>`COUNT(*)`,
      amountRaisedCents: sql<number>`SUM(${campaignPayments.amountCents})`
    })
    .from(campaignPayments)
    .innerJoin(campaigns, eq(campaignPayments.campaignId, campaigns.campaignId))
    .where(
      and(
        eq(campaigns.userId, userId),
        gte(campaignPayments.paidAt, dateRange.startDate),
        lte(campaignPayments.paidAt, dateRange.endDate)
      )
    )
    .groupBy(sql`DATE(${campaignPayments.paidAt})`)
    .orderBy(asc(sql`DATE(${campaignPayments.paidAt})`))

  return result
}

/**
 * Get supporter statistics by time period (for comparison)
 */
export async function getSupporterStatsByPeriod(userId: number, currentPeriod: DateRange, previousPeriod: DateRange) {
  const [currentStats, previousStats] = await Promise.all([
    database
      .select({
        uniqueSupporters: sql<number>`COUNT(DISTINCT ${campaignPayments.customerEmail}) FILTER (WHERE ${campaignPayments.customerEmail} IS NOT NULL)`,
        totalDonations: sql<number>`COUNT(*)`,
        totalRaisedCents: sql<number>`COALESCE(SUM(${campaignPayments.amountCents}), 0)`
      })
      .from(campaignPayments)
      .innerJoin(campaigns, eq(campaignPayments.campaignId, campaigns.campaignId))
      .where(
        and(
          eq(campaigns.userId, userId),
          gte(campaignPayments.paidAt, currentPeriod.startDate),
          lte(campaignPayments.paidAt, currentPeriod.endDate)
        )
      ),
    database
      .select({
        uniqueSupporters: sql<number>`COUNT(DISTINCT ${campaignPayments.customerEmail}) FILTER (WHERE ${campaignPayments.customerEmail} IS NOT NULL)`,
        totalDonations: sql<number>`COUNT(*)`,
        totalRaisedCents: sql<number>`COALESCE(SUM(${campaignPayments.amountCents}), 0)`
      })
      .from(campaignPayments)
      .innerJoin(campaigns, eq(campaignPayments.campaignId, campaigns.campaignId))
      .where(
        and(
          eq(campaigns.userId, userId),
          gte(campaignPayments.paidAt, previousPeriod.startDate),
          lte(campaignPayments.paidAt, previousPeriod.endDate)
        )
      )
  ])

  const current = currentStats[0]
  const previous = previousStats[0]

  return {
    current,
    previous,
    changes: {
      supportersChange: calculatePercentageChange(previous.uniqueSupporters, current.uniqueSupporters),
      donationsChange: calculatePercentageChange(previous.totalDonations, current.totalDonations),
      revenueChange: calculatePercentageChange(previous.totalRaisedCents, current.totalRaisedCents)
    }
  }
}

/**
 * Get newsletter subscribers from supporters
 */
export async function getSupporterNewsletterStats(userId: number) {
  const result = await database
    .select({
      totalSupportersWithEmail: sql<number>`COUNT(DISTINCT ${campaignPayments.customerEmail}) FILTER (WHERE ${campaignPayments.customerEmail} IS NOT NULL)`,
      newsletterSubscribers: sql<number>`COUNT(DISTINCT ${campaignPayments.customerEmail}) FILTER (WHERE ${campaignPayments.subscribedToNewsletter} = true AND ${campaignPayments.customerEmail} IS NOT NULL)`
    })
    .from(campaignPayments)
    .innerJoin(campaigns, eq(campaignPayments.campaignId, campaigns.campaignId))
    .where(eq(campaigns.userId, userId))

  const { totalSupportersWithEmail, newsletterSubscribers } = result[0]
  const subscriptionRate =
    totalSupportersWithEmail > 0 ? Math.round((newsletterSubscribers / totalSupportersWithEmail) * 100) : 0

  return {
    totalSupportersWithEmail,
    newsletterSubscribers,
    subscriptionRate
  }
}

// Helper function to calculate percentage change
function calculatePercentageChange(oldValue: number, newValue: number): number {
  if (oldValue === 0) return newValue > 0 ? 100 : 0
  return Math.round(((newValue - oldValue) / oldValue) * 100)
}
