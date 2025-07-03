import { database } from '@/db'
import { athleteMedia, AthleteMedia, NewAthleteMedia } from '@/db/schema'
import { eq, and, desc } from 'drizzle-orm'
import { UserId } from '@/use-cases/types'

export async function createAthleteMedia(mediaData: NewAthleteMedia) {
  const [media] = await database.insert(athleteMedia).values(mediaData).returning()
  return media
}

export async function getAthleteMedia(userId: UserId) {
  const media = await database.query.athleteMedia.findMany({
    where: eq(athleteMedia.userId, userId),
    orderBy: [athleteMedia.orderIndex, desc(athleteMedia.createdAt)]
  })

  return media
}

export async function getAthleteMediaById(mediaId: string, userId: UserId) {
  const media = await database.query.athleteMedia.findFirst({
    where: and(
      eq(athleteMedia.mediaId, mediaId),
      eq(athleteMedia.userId, userId)
    )
  })

  return media
}

export async function updateAthleteMedia(
  mediaId: string, 
  userId: UserId,
  updates: Partial<AthleteMedia>
) {
  const [updatedMedia] = await database
    .update(athleteMedia)
    .set({ ...updates, updatedAt: new Date() })
    .where(and(
      eq(athleteMedia.mediaId, mediaId),
      eq(athleteMedia.userId, userId)
    ))
    .returning()

  return updatedMedia
}

export async function deleteAthleteMedia(mediaId: string, userId: UserId) {
  const [deletedMedia] = await database
    .delete(athleteMedia)
    .where(and(
      eq(athleteMedia.mediaId, mediaId),
      eq(athleteMedia.userId, userId)
    ))
    .returning()

  return deletedMedia
}

export async function updateMediaOrder(userId: UserId, mediaOrders: Array<{ mediaId: string; orderIndex: number }>) {
  const updates = mediaOrders.map(({ mediaId, orderIndex }) =>
    database
      .update(athleteMedia)
      .set({ orderIndex, updatedAt: new Date() })
      .where(and(
        eq(athleteMedia.mediaId, mediaId),
        eq(athleteMedia.userId, userId)
      ))
  )

  await Promise.all(updates)
}

export async function getMediaCountByType(userId: UserId, type: 'photo' | 'video') {
  const count = await database.query.athleteMedia.findMany({
    where: and(
      eq(athleteMedia.userId, userId),
      eq(athleteMedia.type, type),
      eq(athleteMedia.uploadStatus, 'completed')
    )
  })

  return count.length
}

export async function getAthleteMediaCount(userId: UserId) {
  const count = await database.query.athleteMedia.findMany({
    where: and(
      eq(athleteMedia.userId, userId),
      eq(athleteMedia.uploadStatus, 'completed')
    )
  })

  return count.length
}