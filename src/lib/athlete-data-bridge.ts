/**
 * Athlete Data Bridge
 *
 * This utility provides a unified interface for accessing athlete data from both:
 * 1. The database (for registered athletes)
 * 2. Legacy data from src/util/athletes.ts (for MVP athletes who haven't registered yet)
 *
 * This allows for a smooth transition as athletes migrate to the new system.
 */

import { database } from '@/db'
import { users, campaigns, campaignPayments, athleteAchievements, athleteMedia } from '@/db/schema'
import { eq, and, sql } from 'drizzle-orm'
import { getAthleteById as getLegacyAthleteById } from '@/util/athletes'

// Legacy athlete ID mapping (can be stored in DB later)
const LEGACY_ATHLETE_MAPPING: Record<string, number | null> = {
  'duna-andrei': null, // Will be filled when Andrei creates an account
  'alexis-luca-stan': null,
  'ionescu-tudor-stefan': null,
  'iacob-maxim': null,
  'costache-andreea-elena': null,
  'paul-mircea-popoaca': null,
  'remus-daicu-florin': null,
  'bianca-bordeianu': null
}

export type UnifiedAthleteData = {
  id: string | number // Legacy ID (string) or DB ID (number)
  name: string
  sport: string | null
  club: string | null
  age: string | null
  profileImageUrl: string | null
  dream: string | null
  isLegacy: boolean
  campaigns: Array<{
    id: string
    title?: string
    objective: string
    targetAmountCents: number
    raisedAmountCents: number
    supporterCount: number
    endDate: string | Date | null
    isRunning: boolean
  }>
  achievements: Array<{
    id: string
    title: string
    date: string
    place: string
    category?: string
    type: string
  }>
}

/**
 * Check if an athlete ID is a legacy ID
 */
function isLegacyId(athleteId: string | number): boolean {
  return typeof athleteId === 'string' && athleteId in LEGACY_ATHLETE_MAPPING
}

/**
 * Get athlete data from database
 */
async function getAthleteFromDatabase(athleteId: number): Promise<UnifiedAthleteData | null> {
  try {
    // Fetch athlete basic info
    const athlete = await database.query.users.findFirst({
      where: and(eq(users.id, athleteId), eq(users.role, 'athlete'), eq(users.profileStatus, 'approved'))
    })

    if (!athlete) return null

    // Fetch campaigns
    const athleteCampaigns = await database
      .select({
        campaignId: campaigns.campaignId,
        title: campaigns.title,
        objective: campaigns.objective,
        targetAmountCents: campaigns.targetAmountCents,
        endDate: campaigns.endDate,
        isRunning: campaigns.isRunning
      })
      .from(campaigns)
      .where(eq(campaigns.userId, athleteId))

    // Fetch campaign stats for each campaign
    const campaignsWithStats = await Promise.all(
      athleteCampaigns.map(async (campaign) => {
        const stats = await database
          .select({
            totalAmountCents: sql<number>`COALESCE(SUM(${campaignPayments.amountCents}), 0)::int`,
            supporterCount: sql<number>`COUNT(DISTINCT ${campaignPayments.customerEmail})::int`
          })
          .from(campaignPayments)
          .where(eq(campaignPayments.campaignId, campaign.campaignId))

        const { totalAmountCents, supporterCount } = stats[0] || { totalAmountCents: 0, supporterCount: 0 }

        return {
          id: campaign.campaignId,
          title: campaign.title || '',
          objective: campaign.objective || '',
          targetAmountCents: campaign.targetAmountCents || 0,
          raisedAmountCents: totalAmountCents,
          supporterCount,
          endDate: campaign.endDate,
          isRunning: campaign.isRunning || false
        }
      })
    )

    // Fetch achievements
    const achievements = await database
      .select({
        id: athleteAchievements.id,
        competitionName: athleteAchievements.competitionName,
        year: athleteAchievements.year,
        place: athleteAchievements.place,
        category: athleteAchievements.category,
        additionalInfo: athleteAchievements.additionalInfo
      })
      .from(athleteAchievements)
      .where(eq(athleteAchievements.userId, athleteId))

    return {
      id: athleteId,
      name: athlete.fullName || '',
      sport: athlete.sport,
      club: athlete.clubAffiliation,
      age: athlete.dateOfBirth ? calculateAge(athlete.dateOfBirth).toString() : null,
      profileImageUrl: null, // Not yet implemented in database
      dream: null, // This could be fetched from athlete story if needed
      isLegacy: false,
      campaigns: campaignsWithStats,
      achievements: achievements.map((a) => ({
        id: a.id.toString(),
        title: a.competitionName || '',
        date: a.year?.toString() || '',
        place: a.place ? `LOCUL ${a.place}` : 'Participare',
        category: a.category || undefined,
        type: 'achievement'
      }))
    }
  } catch (error) {
    console.error('Error fetching athlete from database:', error)
    return null
  }
}

/**
 * Get athlete data from legacy source
 */
function getAthleteFromLegacy(athleteId: string): UnifiedAthleteData | null {
  const legacyAthlete = getLegacyAthleteById(athleteId)
  if (!legacyAthlete) return null

  return {
    id: athleteId,
    name: legacyAthlete.name,
    sport: legacyAthlete.sport,
    club: legacyAthlete.club,
    age: legacyAthlete.age,
    profileImageUrl: legacyAthlete.imageSrc,
    dream: legacyAthlete.dream,
    isLegacy: true,
    campaigns: legacyAthlete.campaigns
      .filter((c) => c.isRunning)
      .map((c) => ({
        id: c.id,
        title: (c as any).title, // Legacy campaigns have title field
        objective: c.objective,
        targetAmountCents: c.needs.reduce((sum, need) => sum + need.amount * 100, 0), // Convert to cents
        raisedAmountCents: c.amountRaised * 100, // Convert to cents
        supporterCount: 0, // Legacy doesn't track this
        endDate: c.endDate,
        isRunning: c.isRunning
      })),
    achievements: legacyAthlete.achievements.map((a) => ({
      id: a.id,
      title: a.title,
      date: a.date,
      place: a.place,
      category: a.category,
      type: a.type
    }))
  }
}

/**
 * Unified function to get athlete data from either source
 */
export async function getUnifiedAthleteData(athleteId: string | number): Promise<UnifiedAthleteData | null> {
  // Check if it's a legacy ID
  if (isLegacyId(athleteId)) {
    // First check if this legacy athlete has been migrated
    const mappedId = LEGACY_ATHLETE_MAPPING[athleteId as string]
    if (mappedId) {
      // Athlete has been migrated, fetch from database
      return getAthleteFromDatabase(mappedId)
    }
    // Still using legacy data
    return getAthleteFromLegacy(athleteId as string)
  }

  // It's a database ID
  return getAthleteFromDatabase(athleteId as number)
}

/**
 * Get all athletes (both legacy and database)
 */
export async function getAllUnifiedAthletes(): Promise<UnifiedAthleteData[]> {
  const athletes: UnifiedAthleteData[] = []

  // Get database athletes
  try {
    const dbAthletes = await database.query.users.findMany({
      where: and(eq(users.role, 'athlete'), eq(users.profileStatus, 'approved'))
    })

    for (const dbAthlete of dbAthletes) {
      const athleteData = await getAthleteFromDatabase(dbAthlete.id)
      if (athleteData) {
        athletes.push(athleteData)
      }
    }
  } catch (error) {
    console.error('Error fetching database athletes:', error)
  }

  // Add legacy athletes that haven't been migrated
  for (const [legacyId, mappedId] of Object.entries(LEGACY_ATHLETE_MAPPING)) {
    if (!mappedId) {
      // This athlete hasn't been migrated yet
      const legacyData = getAthleteFromLegacy(legacyId)
      if (legacyData) {
        athletes.push(legacyData)
      }
    }
  }

  return athletes
}

/**
 * Helper function to calculate age from date of birth
 */
function calculateAge(dateOfBirth: Date): number {
  const today = new Date()
  const birthDate = new Date(dateOfBirth)
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }
  return age
}

/**
 * Link a legacy athlete to a database user ID
 * This should be called when a legacy athlete creates an account
 */
export async function linkLegacyAthlete(legacyId: string, databaseId: number): Promise<void> {
  if (legacyId in LEGACY_ATHLETE_MAPPING) {
    LEGACY_ATHLETE_MAPPING[legacyId] = databaseId
    // In production, this should also update a database table
    // await database.insert(legacyAthleteMapping).values({ legacyId, userId: databaseId })
  }
}
