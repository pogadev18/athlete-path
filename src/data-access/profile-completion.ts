import { database } from '@/db'
import { profiles, athleteAchievements } from '@/db/schema'
import { eq, and } from 'drizzle-orm'

export async function getProfileCompletionData(userId: number) {
  // Get profile data
  const profile = await database.query.profiles.findFirst({
    where: eq(profiles.userId, userId)
  })

  // Get achievements count
  const achievements = await database.query.athleteAchievements.findMany({
    where: eq(athleteAchievements.userId, userId)
  })

  // Calculate completion for each section
  const profilePhotoCompleted = !!profile?.imageId
  const achievementsCount = achievements.length
  const achievementsCompleted = achievementsCount >= 2

  // Media and Story sections are not yet implemented in the database
  // For now, we'll return mock data that can be updated later
  const mediaCount = 0
  const mediaCompleted = mediaCount >= 1
  const storyPercentage = 0
  const storyCompleted = storyPercentage >= 50

  // Calculate overall completion
  const sections = [
    { name: 'profile', completed: profilePhotoCompleted, required: true },
    { name: 'media', completed: mediaCompleted, required: true },
    { name: 'story', completed: storyCompleted, required: true },
    { name: 'achievements', completed: achievementsCompleted, required: true }
  ]

  const completedSections = sections.filter(section => section.completed).length
  const totalRequiredSections = sections.filter(section => section.required).length
  const overallPercentage = Math.round((completedSections / totalRequiredSections) * 100)

  return {
    overallPercentage,
    profilePhoto: {
      completed: profilePhotoCompleted,
      hasPhoto: profilePhotoCompleted
    },
    media: {
      completed: mediaCompleted,
      count: mediaCount,
      required: 1
    },
    story: {
      completed: storyCompleted,
      percentage: storyPercentage,
      required: 50
    },
    achievements: {
      completed: achievementsCompleted,
      count: achievementsCount,
      required: 2
    },
    isReadyForApproval: overallPercentage === 100
  }
}