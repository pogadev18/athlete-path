import { database } from '@/db'
import {
  users,
  athleteAchievements,
  athleteMedia,
  athleteStoryAnswers,
  profileReviewActions,
  campaigns
} from '@/db/schema'
import { eq, desc, count, and, or, ilike } from 'drizzle-orm'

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

export async function getProfilesByStatus(status: string) {
  if (status === 'all') {
    return await database.query.users.findMany({
      where: eq(users.role, 'athlete'),
      orderBy: desc(users.id)
    })
  }

  return await database.query.users.findMany({
    where: and(eq(users.role, 'athlete'), eq(users.profileStatus, status as any)),
    orderBy: desc(users.id)
  })
}

export async function searchProfiles(searchTerm: string, status?: string) {
  const conditions = [
    eq(users.role, 'athlete'),
    or(
      ilike(users.fullName, `%${searchTerm}%`),
      ilike(users.email, `%${searchTerm}%`),
      ilike(users.sport, `%${searchTerm}%`),
      ilike(users.city, `%${searchTerm}%`)
    )
  ]

  if (status && status !== 'all') {
    conditions.push(eq(users.profileStatus, status as any))
  }

  return await database.query.users.findMany({
    where: and(...conditions),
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

export async function updateUserProfileStatus(userId: number, status: 'approved' | 'rejected') {
  return await database.update(users).set({ profileStatus: status }).where(eq(users.id, userId))
}

export async function logProfileReviewAction(
  userId: number,
  action: 'approved' | 'rejected' | 'approved_changes' | 'rejected_changes',
  reviewedBy: number,
  reason?: string
) {
  return await database.insert(profileReviewActions).values({
    userId,
    action,
    reviewedBy,
    reason
  })
}

export async function getAdminStats() {
  const pendingProfilesCount = await database
    .select({ count: count() })
    .from(users)
    .where(eq(users.profileStatus, 'pending_approval'))

  // Get registrations from this week
  const oneWeekAgo = new Date()
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)

  // profiles
  const approvedProfilesCount = await database
    .select({ count: count() })
    .from(users)
    .where(eq(users.profileStatus, 'approved'))

  const totalAthletesCount = await database.select({ count: count() }).from(users).where(eq(users.role, 'athlete'))

  //  campaigns
  const campaignsPendingCount = await database
    .select({ count: count() })
    .from(campaigns)
    .where(eq(campaigns.status, 'pending_approval'))
  
  // Count all campaigns that are approved, active, completed, or expired (basically all except draft, pending_approval, and rejected)
  const campaignsApprovedCount = await database
    .select({ count: count() })
    .from(campaigns)
    .where(
      or(
        eq(campaigns.status, 'approved'),
        eq(campaigns.status, 'active'),
        eq(campaigns.status, 'completed'),
        eq(campaigns.status, 'expired')
      )
    )
  
  const totalCampaignsCount = await database.select({ count: count() }).from(campaigns)

  return {
    pendingProfilesCount: pendingProfilesCount[0]?.count || 0,
    approvedProfilesCount: approvedProfilesCount[0]?.count || 0,
    totalAthletesCount: totalAthletesCount[0]?.count || 0,
    campaignsPendingCount: campaignsPendingCount[0]?.count || 0,
    campaignsApprovedCount: campaignsApprovedCount[0]?.count || 0,
    totalCampaignsCount: totalCampaignsCount[0]?.count || 0
  }
}
