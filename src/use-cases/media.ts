import { z } from 'zod'
import { AuthenticationError } from '@/app/util'
import {
  createAthleteMedia,
  getAthleteMedia,
  getAthleteMediaById,
  updateAthleteMedia,
  deleteAthleteMedia,
  updateMediaOrder,
  getMediaCountByType,
  getAthleteMediaCount
} from '@/data-access/media'
import { assertAuthenticated } from '@/lib/session'
import { deleteMediaFiles } from '@/lib/media-upload'

const uploadMediaSchema = z.object({
  type: z.enum(['photo', 'video']),
  mediaId: z.string(),
  originalFilename: z.string(),
  fileSizeBytes: z.number(),
  width: z.number().optional(),
  height: z.number().optional(),
  durationSeconds: z.number().optional(),
  thumbnailId: z.string().optional()
})

const reorderMediaSchema = z.object({
  mediaOrders: z.array(
    z.object({
      mediaId: z.string(),
      orderIndex: z.number()
    })
  )
})

export async function uploadMediaUseCase(mediaData: z.infer<typeof uploadMediaSchema>) {
  const user = await assertAuthenticated()

  if (user.role !== 'athlete') {
    throw new Error('Only athletes can upload media')
  }

  const validatedData = uploadMediaSchema.parse(mediaData)

  // Check media limits
  const photoCount = await getMediaCountByType(user.id, 'photo')
  const videoCount = await getMediaCountByType(user.id, 'video')

  if (validatedData.type === 'photo' && photoCount >= 3) {
    throw new Error('Maximum 3 photos allowed')
  }

  if (validatedData.type === 'video' && videoCount >= 1) {
    throw new Error('Maximum 1 video allowed')
  }

  // Get next order index
  const existingMedia = await getAthleteMedia(user.id)
  const maxOrderIndex = existingMedia.reduce((max, media) => Math.max(max, media.orderIndex || 0), 0)

  const newMedia = await createAthleteMedia({
    userId: user.id,
    type: validatedData.type,
    mediaId: validatedData.mediaId,
    originalFilename: validatedData.originalFilename,
    fileSizeBytes: validatedData.fileSizeBytes,
    width: validatedData.width,
    height: validatedData.height,
    durationSeconds: validatedData.durationSeconds,
    thumbnailId: validatedData.thumbnailId,
    orderIndex: maxOrderIndex + 1,
    uploadStatus: 'uploading'
  })

  return newMedia
}

export async function getAthleteMediaUseCase() {
  const user = await assertAuthenticated()

  if (user.role !== 'athlete') {
    throw new Error('Only athletes can access media')
  }

  const media = await getAthleteMedia(user.id)

  return media
}

export async function updateMediaStatusUseCase(
  mediaId: string,
  status: 'processing' | 'completed' | 'failed',
  errorMessage?: string
) {
  const user = await assertAuthenticated()

  if (user.role !== 'athlete') {
    throw new Error('Only athletes can update media')
  }

  const media = await getAthleteMediaById(mediaId, user.id)

  if (!media) {
    throw new Error('Media not found')
  }

  const updatedMedia = await updateAthleteMedia(mediaId, user.id, {
    uploadStatus: status,
    errorMessage
  })

  return updatedMedia
}

export async function deleteMediaUseCase(mediaId: string) {
  const user = await assertAuthenticated()

  if (user.role !== 'athlete') {
    throw new Error('Only athletes can delete media')
  }

  const media = await getAthleteMediaById(mediaId, user.id)

  if (!media) {
    throw new Error('Media not found')
  }

  // Delete files from R2 before deleting database record
  try {
    await deleteMediaFiles(
      user.id,
      media.type,
      media.mediaId,
      media.originalFilename || '',
      media.thumbnailId || undefined
    )
  } catch (error) {
    console.error('Failed to delete media files from R2:', error)
    // Continue with database deletion even if R2 deletion fails
    // This prevents orphaned database records
  }

  const deletedMedia = await deleteAthleteMedia(mediaId, user.id)

  return deletedMedia
}

export async function reorderMediaUseCase(data: z.infer<typeof reorderMediaSchema>) {
  const user = await assertAuthenticated()

  if (user.role !== 'athlete') {
    throw new Error('Only athletes can reorder media')
  }

  const validatedData = reorderMediaSchema.parse(data)

  // Verify all media belongs to the user
  const userMedia = await getAthleteMedia(user.id)
  const userMediaIds = userMedia.map((m) => m.mediaId)

  const invalidMediaIds = validatedData.mediaOrders.filter((order) => !userMediaIds.includes(order.mediaId))

  if (invalidMediaIds.length > 0) {
    throw new Error('Some media items do not belong to the user')
  }

  await updateMediaOrder(user.id, validatedData.mediaOrders)

  return { success: true }
}

export async function getMediaLimitsUseCase() {
  const user = await assertAuthenticated()

  if (user.role !== 'athlete') {
    throw new Error('Only athletes can access media limits')
  }

  const photoCount = await getMediaCountByType(user.id, 'photo')
  const videoCount = await getMediaCountByType(user.id, 'video')

  return {
    photos: {
      current: photoCount,
      max: 3
    },
    videos: {
      current: videoCount,
      max: 1
    }
  }
}

export async function getMediaCompletionStatusUseCase() {
  const user = await assertAuthenticated()

  if (user.role !== 'athlete') {
    throw new Error('Only athletes can access media completion status')
  }

  const mediaCount = await getAthleteMediaCount(user.id)

  return {
    hasMedia: mediaCount > 0,
    mediaCount
  }
}
