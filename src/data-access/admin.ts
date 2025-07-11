import { database } from '@/db'
import { users, athleteAchievements, athleteMedia, athleteStoryAnswers } from '@/db/schema'
import { eq, desc, count } from 'drizzle-orm'

export async function getPendingProfiles() {
  return await database.query.users.findMany({
    where: eq(users.profileStatus, 'pending_approval'),
    orderBy: desc(users.id)
  })
}

export async function getAllProfiles() {
  return await database.query.users.findMany({
    where: eq(users.role, 'athlete'),
    orderBy: desc(users.id)
  })
}

export async function getProfileWithDetails(userId: number) {
  // Get user basic info
  const user = await database.query.users.findFirst({
    where: eq(users.id, userId)
  })

  if (!user) {
    return null
  }

  // Get achievements
  const achievements = await database.query.athleteAchievements.findMany({
    where: eq(athleteAchievements.userId, userId),
    orderBy: desc(athleteAchievements.year)
  })

  // Get media
  const media = await database.query.athleteMedia.findMany({
    where: eq(athleteMedia.userId, userId),
    orderBy: athleteMedia.orderIndex
  })

  // Get story answers
  const storyAnswers = await database.query.athleteStoryAnswers.findMany({
    where: eq(athleteStoryAnswers.userId, userId)
  })

  return {
    user,
    achievements,
    media,
    storyAnswers
  }
}

export async function updateUserProfileStatus(
  userId: number, 
  status: 'approved' | 'rejected'
) {
  return await database
    .update(users)
    .set({ profileStatus: status })
    .where(eq(users.id, userId))
}

export async function getAdminStats() {
  const pendingCount = await database
    .select({ count: count() })
    .from(users)
    .where(eq(users.profileStatus, 'pending_approval'))

  const approvedCount = await database
    .select({ count: count() })
    .from(users)
    .where(eq(users.profileStatus, 'approved'))

  // Get registrations from this week
  const oneWeekAgo = new Date()
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)
  
  const thisWeekCount = await database
    .select({ count: count() })
    .from(users)
    .where(eq(users.role, 'athlete'))

  return {
    pendingCount: pendingCount[0]?.count || 0,
    approvedCount: approvedCount[0]?.count || 0,
    thisWeekCount: thisWeekCount[0]?.count || 0
  }
}