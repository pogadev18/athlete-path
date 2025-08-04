'use server'

import { database } from '@/db'
import { users, campaigns, campaignPayments, athleteAchievements } from '@/db/schema'
import { eq, and, sql, desc } from 'drizzle-orm'
import { unstable_cache } from 'next/cache'

export type FeaturedAthlete = {
  id: number
  fullName: string
  sport: string | null
  profileImageUrl: string | null
  city: string | null
  activeCampaign: {
    campaignId: string
    title: string
    objective: string
    targetAmountCents: number
    raisedAmountCents: number
    supporterCount: number
    endDate: Date | null
    daysRemaining: number
  } | null
  latestAchievement: string | null
}

async function fetchFeaturedAthletes(): Promise<FeaturedAthlete[]> {
  try {
    // Get approved athletes with active campaigns
    const athletesWithCampaigns = await database
      .select({
        userId: users.id,
        fullName: users.fullName,
        sport: users.sport,
        city: users.city,
        campaignId: campaigns.campaignId,
        campaignTitle: campaigns.title,
        campaignObjective: campaigns.objective,
        targetAmountCents: campaigns.targetAmountCents,
        endDate: campaigns.endDate
      })
      .from(users)
      .leftJoin(campaigns, and(eq(users.id, campaigns.userId), eq(campaigns.isRunning, true)))
      .where(and(eq(users.role, 'athlete'), eq(users.profileStatus, 'approved')))
      .orderBy(sql`RANDOM()`)
      .limit(3)

    // Get campaign stats and achievements for each athlete
    const featuredAthletes = await Promise.all(
      athletesWithCampaigns.map(async (athlete) => {
        // Get campaign stats if there's an active campaign
        let campaignStats = null
        if (athlete.campaignId) {
          const stats = await database
            .select({
              totalAmountCents: sql<number>`COALESCE(SUM(${campaignPayments.amountCents}), 0)::int`,
              supporterCount: sql<number>`COUNT(DISTINCT ${campaignPayments.customerEmail})::int`
            })
            .from(campaignPayments)
            .where(eq(campaignPayments.campaignId, athlete.campaignId))

          campaignStats = stats[0] || { totalAmountCents: 0, supporterCount: 0 }
        }

        // Get latest achievement
        const latestAchievement = await database
          .select({
            competitionName: athleteAchievements.competitionName,
            place: athleteAchievements.place,
            year: athleteAchievements.year
          })
          .from(athleteAchievements)
          .where(eq(athleteAchievements.userId, athlete.userId))
          .orderBy(desc(athleteAchievements.year))
          .limit(1)

        // Calculate days remaining for campaign
        let daysRemaining = 0
        if (athlete.endDate) {
          const today = new Date()
          const end = new Date(athlete.endDate)
          daysRemaining = Math.max(0, Math.ceil((end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)))
        }

        return {
          id: athlete.userId,
          fullName: athlete.fullName || 'Atlet',
          sport: athlete.sport,
          profileImageUrl: null, // Not yet implemented in database
          city: athlete.city,
          activeCampaign: athlete.campaignId
            ? {
                campaignId: athlete.campaignId,
                title: athlete.campaignTitle || '',
                objective: athlete.campaignObjective || '',
                targetAmountCents: athlete.targetAmountCents || 0,
                raisedAmountCents: campaignStats?.totalAmountCents || 0,
                supporterCount: campaignStats?.supporterCount || 0,
                endDate: athlete.endDate,
                daysRemaining
              }
            : null,
          latestAchievement: latestAchievement[0]
            ? `${latestAchievement[0].place ? `LOCUL ${latestAchievement[0].place}` : 'Participare'} - ${latestAchievement[0].competitionName} (${latestAchievement[0].year})`
            : null
        }
      })
    )

    return featuredAthletes
  } catch (error) {
    console.error('Error fetching featured athletes:', error)
    return []
  }
}

// Cache for 10 minutes
export const getFeaturedAthletes = unstable_cache(fetchFeaturedAthletes, ['featured-athletes'], {
  revalidate: 600, // 10 minutes
  tags: ['featured-athletes']
})