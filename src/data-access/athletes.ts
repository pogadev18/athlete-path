import { database } from '@/db'
import { users, athleteAchievements, athleteMedia, athleteStoryAnswers, campaigns } from '@/db/schema'
import { eq, and, gte, lte, inArray, sql, exists } from 'drizzle-orm'
import { UserId } from '@/use-cases/types'

export interface AthleteFilters {
  ageMin?: number
  ageMax?: number
  cities?: string[]
  sports?: string[]
  hasActiveCampaign?: boolean
}

/**
 * Get all approved athletes with optional filters
 */
export async function getApprovedAthletes(filters?: AthleteFilters) {
  const conditions = [
    eq(users.role, 'athlete'),
    eq(users.profileStatus, 'approved')
  ]

  // Add age filters
  if (filters?.ageMin || filters?.ageMax) {
    const currentYear = new Date().getFullYear()
    
    if (filters.ageMax) {
      // Max age means minimum birth year
      const minBirthYear = currentYear - filters.ageMax
      conditions.push(gte(sql`EXTRACT(YEAR FROM ${users.dateOfBirth})`, minBirthYear))
    }
    
    if (filters.ageMin) {
      // Min age means maximum birth year
      const maxBirthYear = currentYear - filters.ageMin
      conditions.push(lte(sql`EXTRACT(YEAR FROM ${users.dateOfBirth})`, maxBirthYear))
    }
  }

  // Add city filter
  if (filters?.cities && filters.cities.length > 0) {
    conditions.push(inArray(users.city, filters.cities))
  }

  // Add sport filter
  if (filters?.sports && filters.sports.length > 0) {
    conditions.push(inArray(users.sport, filters.sports))
  }

  // Add active campaign filter
  if (filters?.hasActiveCampaign) {
    conditions.push(
      exists(
        database
          .select({ id: campaigns.id })
          .from(campaigns)
          .where(and(
            eq(campaigns.userId, users.id),
            eq(campaigns.isRunning, true),
            eq(campaigns.status, 'active')
          ))
      )
    )
  }

  const approvedAthletes = await database
    .select()
    .from(users)
    .where(and(...conditions))
    .orderBy(
      // First, order by whether athlete has an active campaign (active campaigns first)
      sql`
        CASE WHEN EXISTS (
          SELECT 1 FROM ${campaigns} 
          WHERE ${campaigns.userId} = ${users.id} 
          AND ${campaigns.isRunning} = true 
          AND ${campaigns.status} = 'active'
        ) THEN 0 ELSE 1 END
      `,
      // Then by ID descending as before
      sql`${users.id} DESC`
    )

  return approvedAthletes
}

/**
 * Get a single athlete by ID with all related data
 */
export async function getAthleteById(athleteId: UserId) {
  const athlete = await database.query.users.findFirst({
    where: and(
      eq(users.id, athleteId),
      eq(users.role, 'athlete'),
      eq(users.profileStatus, 'approved')
    )
  })

  if (!athlete) {
    return null
  }

  // Get related data in parallel
  const [achievements, media, story] = await Promise.all([
    getAthleteAchievements(athleteId),
    getAthleteMedia(athleteId),
    getAthleteStory(athleteId)
  ])

  return {
    ...athlete,
    achievements,
    media,
    story
  }
}

/**
 * Get achievements for an athlete
 */
export async function getAthleteAchievements(athleteId: UserId) {
  const achievements = await database
    .select()
    .from(athleteAchievements)
    .where(eq(athleteAchievements.userId, athleteId))
    .orderBy((athleteAchievements) => [athleteAchievements.year, athleteAchievements.place])

  return achievements
}

/**
 * Get media gallery items for an athlete
 */
export async function getAthleteMedia(athleteId: UserId) {
  const media = await database
    .select()
    .from(athleteMedia)
    .where(and(
      eq(athleteMedia.userId, athleteId),
      eq(athleteMedia.uploadStatus, 'completed')
    ))
    .orderBy((athleteMedia) => [athleteMedia.orderIndex])

  return media
}

/**
 * Get story Q&A answers for an athlete
 */
export async function getAthleteStory(athleteId: UserId) {
  const storyAnswers = await database
    .select()
    .from(athleteStoryAnswers)
    .where(eq(athleteStoryAnswers.userId, athleteId))
    .orderBy((athleteStoryAnswers) => [athleteStoryAnswers.categoryId, athleteStoryAnswers.questionId])

  return storyAnswers
}

/**
 * Get athlete profile image URL
 * Returns the first photo from their media gallery or null if no media exists
 */
export async function getAthleteProfileImage(athleteId: UserId) {
  const firstPhoto = await database
    .select()
    .from(athleteMedia)
    .where(and(
      eq(athleteMedia.userId, athleteId),
      eq(athleteMedia.type, 'photo'),
      eq(athleteMedia.uploadStatus, 'completed')
    ))
    .orderBy((athleteMedia) => [athleteMedia.orderIndex])
    .limit(1)

  return firstPhoto[0] || null
}

/**
 * Get athletes with basic info for listing page with optional filters
 */
export async function getApprovedAthletesWithBasicInfo(filters?: AthleteFilters) {
  const athletes = await getApprovedAthletes(filters)
  
  // Get profile images for all athletes in parallel
  const athletesWithImages = await Promise.all(
    athletes.map(async (athlete) => {
      const profileImage = await getAthleteProfileImage(athlete.id)
      return {
        id: athlete.id,
        fullName: athlete.fullName,
        sport: athlete.sport,
        city: athlete.city,
        profileImageId: profileImage?.mediaId || null,
        profileImageExtension: profileImage?.originalFilename?.split('.').pop()?.toLowerCase() || 'jpg',
        userId: athlete.id // Add userId for direct asset access
      }
    })
  )

  return athletesWithImages
}

/**
 * Get distinct cities for approved athletes
 */
export async function getDistinctCities() {
  const result = await database
    .selectDistinct({ city: users.city })
    .from(users)
    .where(and(
      eq(users.role, 'athlete'),
      eq(users.profileStatus, 'approved'),
      sql`${users.city} IS NOT NULL`
    ))
    .orderBy(users.city)

  return result.map(r => r.city!).filter(Boolean)
}

/**
 * Get distinct sports for approved athletes
 */
export async function getDistinctSports() {
  const result = await database
    .selectDistinct({ sport: users.sport })
    .from(users)
    .where(and(
      eq(users.role, 'athlete'),
      eq(users.profileStatus, 'approved'),
      sql`${users.sport} IS NOT NULL`
    ))
    .orderBy(users.sport)

  return result.map(r => r.sport!).filter(Boolean)
}

/**
 * Get age range for approved athletes
 */
export async function getAgeRange() {
  const result = await database
    .select({
      minBirthYear: sql<number>`MIN(EXTRACT(YEAR FROM ${users.dateOfBirth}))`,
      maxBirthYear: sql<number>`MAX(EXTRACT(YEAR FROM ${users.dateOfBirth}))`
    })
    .from(users)
    .where(and(
      eq(users.role, 'athlete'),
      eq(users.profileStatus, 'approved'),
      sql`${users.dateOfBirth} IS NOT NULL`
    ))

  const currentYear = new Date().getFullYear()
  const data = result[0]
  
  if (!data.minBirthYear || !data.maxBirthYear) {
    return { min: 14, max: 30 }
  }

  return {
    min: currentYear - data.maxBirthYear,
    max: currentYear - data.minBirthYear
  }
}

/**
 * Get filter options for the athletes page
 */
export async function getAthleteFilterOptions() {
  const [cities, sports, ageRange] = await Promise.all([
    getDistinctCities(),
    getDistinctSports(),
    getAgeRange()
  ])

  return {
    cities,
    sports,
    ageRange
  }
}