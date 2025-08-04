'use server'

import { database } from '@/db'
import { users, campaignPayments, campaigns } from '@/db/schema'
import { eq, and, sql } from 'drizzle-orm'
import { unstable_cache } from 'next/cache'

export type PlatformStats = {
  totalAthletes: number
  totalFundsRaisedEur: number
  activeCampaigns: number
  totalSupporters: number
}

async function fetchPlatformStats(): Promise<PlatformStats> {
  try {
    // Fetch all stats in parallel for better performance
    const [athleteResult, fundsResult, campaignsResult, supportersResult] = await Promise.all([
      // Total approved athletes
      database
        .select({ count: sql<number>`count(*)::int` })
        .from(users)
        .where(and(eq(users.role, 'athlete'), eq(users.profileStatus, 'approved'))),

      // Total funds raised (sum of all payments)
      database
        .select({ total: sql<number>`COALESCE(SUM(${campaignPayments.amountCents}), 0)::int` })
        .from(campaignPayments),

      // Active campaigns count
      database
        .select({ count: sql<number>`count(*)::int` })
        .from(campaigns)
        .where(eq(campaigns.isRunning, true)),

      // Total unique supporters
      database
        .select({
          count: sql<number>`COUNT(DISTINCT ${campaignPayments.customerEmail})::int`
        })
        .from(campaignPayments)
    ])

    const totalAthletes = athleteResult[0]?.count || 0
    const totalFundsCents = fundsResult[0]?.total || 0
    const activeCampaigns = campaignsResult[0]?.count || 0
    const totalSupporters = supportersResult[0]?.count || 0

    // Convert cents to EUR
    const totalFundsRaisedEur = Math.floor(totalFundsCents / 100)

    return {
      totalAthletes,
      totalFundsRaisedEur,
      activeCampaigns,
      totalSupporters
    }
  } catch (error) {
    console.error('Error fetching platform stats:', error)
    // Return default values if there's an error
    return {
      totalAthletes: 0,
      totalFundsRaisedEur: 0,
      activeCampaigns: 0,
      totalSupporters: 0
    }
  }
}

// Cache the stats for 5 minutes to reduce database load
export const getPlatformStats = unstable_cache(
  fetchPlatformStats,
  ['platform-stats'],
  {
    revalidate: 300, // 5 minutes in seconds
    tags: ['platform-stats']
  }
)

// Function to manually revalidate the cache when needed
export async function revalidatePlatformStats() {
  const { revalidateTag } = await import('next/cache')
  revalidateTag('platform-stats')
}