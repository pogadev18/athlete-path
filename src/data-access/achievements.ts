import { database } from '@/db'
import { athleteAchievements, AthleteAchievement } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { UserId } from '@/use-cases/types'

export async function createAthleteAchievements(
  userId: UserId, 
  achievements: Array<{
    competitionName: string
    year: number
    category: string
    place: number
    additionalInfo?: string
  }>
) {
  const achievementsToInsert = achievements.map(achievement => ({
    userId,
    competitionName: achievement.competitionName,
    year: achievement.year,
    category: achievement.category,
    place: achievement.place,
    additionalInfo: achievement.additionalInfo
  }))

  await database.insert(athleteAchievements).values(achievementsToInsert)
}

export async function getAthleteAchievements(userId: UserId) {
  const achievements = await database.query.athleteAchievements.findMany({
    where: eq(athleteAchievements.userId, userId),
    orderBy: (achievements, { desc }) => [desc(achievements.year)]
  })

  return achievements
}

export async function deleteAthleteAchievement(achievementId: number) {
  await database.delete(athleteAchievements).where(eq(athleteAchievements.id, achievementId))
}

export async function updateAthleteAchievement(
  achievementId: number, 
  updatedAchievement: Partial<AthleteAchievement>
) {
  await database
    .update(athleteAchievements)
    .set(updatedAchievement)
    .where(eq(athleteAchievements.id, achievementId))
}