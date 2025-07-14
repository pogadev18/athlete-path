import { database } from '@/db'
import { users, athleteAchievements, athleteMedia, athleteStoryAnswers } from '@/db/schema'
import { eq, and } from 'drizzle-orm'
import { UserId } from '@/use-cases/types'

/**
 * Get all approved athletes
 */
export async function getApprovedAthletes() {
  const approvedAthletes = await database.query.users.findMany({
    where: and(
      eq(users.role, 'athlete'),
      eq(users.profileStatus, 'approved')
    ),
    orderBy: (users, { desc }) => [desc(users.id)]
  })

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
 * Get athletes with basic info for listing page
 */
export async function getApprovedAthletesWithBasicInfo() {
  const athletes = await getApprovedAthletes()
  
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