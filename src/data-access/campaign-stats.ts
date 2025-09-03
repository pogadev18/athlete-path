import { database } from '@/db'
import { campaignPayments } from '@/db/schema'
import { eq, sql, inArray } from 'drizzle-orm'

export interface CampaignStats {
  campaignId: string
  totalAmountCents: number
  supporterCount: number
  averageAmountCents: number
}

/**
 * Get campaign statistics for a single campaign
 */
export async function getCampaignStats(campaignId: string): Promise<CampaignStats> {
  const stats = await database
    .select({
      campaignId: campaignPayments.campaignId,
      totalAmountCents: sql`COALESCE(SUM(${campaignPayments.amountCents}), 0)`,
      supporterCount: sql`COUNT(DISTINCT ${campaignPayments.customerEmail})`,
      averageAmountCents: sql`COALESCE(ROUND(AVG(${campaignPayments.amountCents})), 0)`
    })
    .from(campaignPayments)
    .where(eq(campaignPayments.campaignId, campaignId))
    .groupBy(campaignPayments.campaignId)

  const result = stats[0] || { 
    campaignId, 
    totalAmountCents: 0, 
    supporterCount: 0, 
    averageAmountCents: 0 
  }

  return {
    campaignId: result.campaignId,
    totalAmountCents: Number(result.totalAmountCents),
    supporterCount: Number(result.supporterCount),
    averageAmountCents: Number(result.averageAmountCents)
  }
}

/**
 * Get campaign statistics for multiple campaigns efficiently
 * This eliminates N+1 query problems by fetching all stats in one query
 */
export async function getBulkCampaignStats(campaignIds: string[]): Promise<Record<string, CampaignStats>> {
  if (campaignIds.length === 0) {
    return {}
  }

  const stats = await database
    .select({
      campaignId: campaignPayments.campaignId,
      totalAmountCents: sql`COALESCE(SUM(${campaignPayments.amountCents}), 0)`,
      supporterCount: sql`COUNT(DISTINCT ${campaignPayments.customerEmail})`,
      averageAmountCents: sql`COALESCE(ROUND(AVG(${campaignPayments.amountCents})), 0)`
    })
    .from(campaignPayments)
    .where(inArray(campaignPayments.campaignId, campaignIds))
    .groupBy(campaignPayments.campaignId)

  // Create a map with default values for campaigns with no payments
  const statsMap: Record<string, CampaignStats> = {}
  
  // Initialize all campaign IDs with zero stats
  for (const campaignId of campaignIds) {
    statsMap[campaignId] = {
      campaignId,
      totalAmountCents: 0,
      supporterCount: 0,
      averageAmountCents: 0
    }
  }

  // Override with actual stats where available
  for (const stat of stats) {
    statsMap[stat.campaignId] = {
      campaignId: stat.campaignId,
      totalAmountCents: Number(stat.totalAmountCents),
      supporterCount: Number(stat.supporterCount),
      averageAmountCents: Number(stat.averageAmountCents)
    }
  }

  return statsMap
}

/**
 * Calculate platform fee and athlete receives amount
 */
export function calculatePlatformFees(totalRaisedCents: number) {
  const platformFeeCents = Math.round(totalRaisedCents * 0.20) // 20% platform fee
  const athleteReceivesCents = totalRaisedCents - platformFeeCents
  
  return {
    platformFeeCents,
    athleteReceivesCents
  }
}