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
    .orderBy(sql`${users.id} DESC`)

  return approvedAthletes
}

/**
 * Get a single athlete by ID with all related data (optimized)
 */
export async function getAthleteById(athleteId: UserId) {
  // Fetch athlete data and related data in parallel for better performance
  const [athlete, achievements, media, story] = await Promise.all([
    database.query.users.findFirst({
      where: and(
        eq(users.id, athleteId),
        eq(users.role, 'athlete'),
        eq(users.profileStatus, 'approved')
      )
    }),
    getAthleteAchievements(athleteId),
    getAthleteMedia(athleteId),
    getAthleteStory(athleteId)
  ])

  if (!athlete) {
    return null
  }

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
 * Enhanced version that includes campaign data to avoid N+1 queries
 * This function fetches all data needed for athlete cards in an efficient way
 */
export async function getApprovedAthletesWithCampaignData(filters?: AthleteFilters) {
  const athletes = await getApprovedAthletes(filters)
  
  if (athletes.length === 0) {
    return []
  }

  const athleteIds = athletes.map((athlete) => athlete.id)

  // Fetch all required data in parallel to avoid sequential queries
  const [profileImages, activeCampaigns, upcomingCampaigns] = await Promise.all([
    // Get all profile images efficiently
    database
      .select({
        userId: athleteMedia.userId,
        mediaId: athleteMedia.mediaId,
        originalFilename: athleteMedia.originalFilename
      })
      .from(athleteMedia)
      .where(and(
        inArray(athleteMedia.userId, athleteIds),
        eq(athleteMedia.type, 'photo'),
        eq(athleteMedia.uploadStatus, 'completed')
      ))
      .orderBy(athleteMedia.orderIndex),

    // Get all active campaigns for these athletes
    database
      .select({
        userId: campaigns.userId,
        campaignId: campaigns.campaignId,
        id: campaigns.id
      })
      .from(campaigns)
      .where(and(
        inArray(campaigns.userId, athleteIds),
        eq(campaigns.status, 'active'),
        eq(campaigns.isRunning, true)
      )),

    // Get all upcoming campaigns for these athletes
    database
      .select({
        userId: campaigns.userId,
        campaignId: campaigns.campaignId,
        id: campaigns.id,
        startDate: campaigns.startDate
      })
      .from(campaigns)
      .where(and(
        inArray(campaigns.userId, athleteIds),
        eq(campaigns.status, 'approved'),
        eq(campaigns.isRunning, false),
        lte(campaigns.startDate, sql`NOW() + INTERVAL '30 days'`)
      ))
  ])

  // Create efficient lookup maps
  const profileImageMap = new Map()
  for (const image of profileImages) {
    if (!profileImageMap.has(image.userId)) {
      profileImageMap.set(image.userId, image) // First image for each athlete
    }
  }

  const activeCampaignMap = new Map()
  for (const campaign of activeCampaigns) {
    if (!activeCampaignMap.has(campaign.userId)) {
      activeCampaignMap.set(campaign.userId, campaign) // First active campaign for each athlete
    }
  }

  const upcomingCampaignMap = new Map()
  for (const campaign of upcomingCampaigns) {
    if (!upcomingCampaignMap.has(campaign.userId)) {
      upcomingCampaignMap.set(campaign.userId, campaign) // First upcoming campaign for each athlete
    }
  }

  // Map all data to athletes efficiently
  const athletesWithCampaignData = athletes.map((athlete) => {
    const profileImage = profileImageMap.get(athlete.id)
    const activeCampaign = activeCampaignMap.get(athlete.id)
    const upcomingCampaign = upcomingCampaignMap.get(athlete.id)
    
    // Calculate age from dateOfBirth
    const age = athlete.dateOfBirth 
      ? new Date().getFullYear() - new Date(athlete.dateOfBirth).getFullYear() 
      : null

    return {
      id: athlete.id,
      fullName: athlete.fullName,
      sport: athlete.sport,
      city: athlete.city,
      age,
      dateOfBirth: athlete.dateOfBirth,
      profileImageId: profileImage?.mediaId || null,
      profileImageExtension: profileImage?.originalFilename?.split('.').pop()?.toLowerCase() || 'jpg',
      userId: athlete.id,
      activeCampaign: activeCampaign || null,
      upcomingCampaign: upcomingCampaign || null,
      // Include media data for profile display
      media: profileImage ? [{
        mediaId: profileImage.mediaId,
        type: 'photo' as const,
        originalFilename: profileImage.originalFilename
      }] : []
    }
  })

  return athletesWithCampaignData
}

/**
 * @deprecated Use getAthleteFilterOptions instead for better performance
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
 * @deprecated Use getAthleteFilterOptions instead for better performance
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
 * @deprecated Use getAthleteFilterOptions instead for better performance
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
 * Get filter options for the athletes page (optimized with direct queries)
 */
export async function getAthleteFilterOptions() {
  // Run all filter queries in parallel for maximum performance
  const [cities, sports, ageRange] = await Promise.all([
    // Get distinct cities directly
    database
      .selectDistinct({ city: users.city })
      .from(users)
      .where(and(
        eq(users.role, 'athlete'),
        eq(users.profileStatus, 'approved'),
        sql`${users.city} IS NOT NULL`
      ))
      .orderBy(users.city)
      .then(result => result.map(r => r.city!).filter(Boolean)),

    // Get distinct sports directly  
    database
      .selectDistinct({ sport: users.sport })
      .from(users)
      .where(and(
        eq(users.role, 'athlete'),
        eq(users.profileStatus, 'approved'),
        sql`${users.sport} IS NOT NULL`
      ))
      .orderBy(users.sport)
      .then(result => result.map(r => r.sport!).filter(Boolean)),

    // Get age range directly
    database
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
      .then(result => {
        const currentYear = new Date().getFullYear()
        const data = result[0]
        
        if (!data.minBirthYear || !data.maxBirthYear) {
          return { min: 14, max: 30 }
        }

        return {
          min: currentYear - data.maxBirthYear,
          max: currentYear - data.minBirthYear
        }
      })
  ])

  return {
    cities,
    sports,
    ageRange
  }
}