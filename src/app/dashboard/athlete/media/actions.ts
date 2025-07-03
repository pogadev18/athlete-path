'use server'

import { z } from 'zod'
import { revalidatePath } from 'next/cache'
import { authenticatedAction } from '@/lib/safe-action'
import { 
  uploadMediaUseCase, 
  getAthleteMediaUseCase, 
  deleteMediaUseCase, 
  reorderMediaUseCase, 
  updateMediaStatusUseCase,
  getMediaLimitsUseCase 
} from '@/use-cases/media'
import { uploadMediaFile, generateMediaId, getFileExtension } from '@/lib/media-upload'
import { assertAuthenticated } from '@/lib/session'
import { rateLimitByKey } from '@/lib/limiter'

// We'll use FormData instead of z.object for file uploads
// FormData schema validation will be done manually in the action

const deleteMediaSchema = z.object({
  mediaId: z.string()
})

const reorderMediaSchema = z.object({
  mediaOrders: z.array(z.object({
    mediaId: z.string(),
    orderIndex: z.number()
  }))
})

const updateMediaStatusSchema = z.object({
  mediaId: z.string(),
  status: z.enum(['processing', 'completed', 'failed']),
  errorMessage: z.string().optional()
})

export async function uploadMediaAction(formData: FormData) {
  const user = await assertAuthenticated()
  
  if (user.role !== 'athlete') {
    throw new Error('Only athletes can upload media')
  }

  // Rate limiting - 5 uploads per minute
  await rateLimitByKey({
    key: `media-upload-${user.id}`,
    limit: 5,
    window: 60000
  })

  const results = []
  const errors = []

  // Extract files from FormData
  const files: File[] = []
  for (const [key, value] of formData.entries()) {
    if (key.startsWith('file-') && value instanceof File) {
      files.push(value)
    }
  }

  if (files.length === 0) {
    throw new Error('No files provided')
  }

  if (files.length > 4) {
    throw new Error('Maximum 4 files allowed at once')
  }

  for (const file of files) {
      try {
        // Basic file validation (size and type only)
        const maxPhotoSize = 10 * 1024 * 1024 // 10MB
        const maxVideoSize = 30 * 1024 * 1024 // 30MB
        
        const isPhoto = file.type.startsWith('image/')
        const isVideo = file.type.startsWith('video/')
        
        if (!isPhoto && !isVideo) {
          errors.push({ filename: file.name, error: 'File must be an image or video' })
          continue
        }
        
        if (isPhoto && file.size > maxPhotoSize) {
          errors.push({ filename: file.name, error: 'Photo must be smaller than 10MB' })
          continue
        }
        
        if (isVideo && file.size > maxVideoSize) {
          errors.push({ filename: file.name, error: 'Video must be smaller than 30MB' })
          continue
        }

        // Determine media type
        const mediaType = isPhoto ? 'photo' : 'video'

        // Generate media ID and upload
        const mediaId = generateMediaId()
        const extension = getFileExtension(file.name)
        
        // Create database entry first
        const mediaEntry = await uploadMediaUseCase({
          type: mediaType,
          mediaId,
          originalFilename: file.name,
          fileSizeBytes: file.size,
          // We'll skip metadata for now since it requires client-side processing
          width: undefined,
          height: undefined,
          durationSeconds: undefined
        })

        // Upload file to cloud storage
        await uploadMediaFile({
          userId: user.id,
          type: mediaType,
          file
        })

        // Update status to completed
        await updateMediaStatusUseCase(mediaId, 'completed')

        results.push({
          mediaId,
          filename: file.name,
          type: mediaType,
          success: true
        })

      } catch (error) {
        errors.push({ 
          filename: file.name, 
          error: error instanceof Error ? error.message : 'Upload failed' 
        })
      }
    }

    revalidatePath('/dashboard/athlete/media')
    revalidatePath('/dashboard/athlete') // Revalidate dashboard for completion percentage

    return {
      success: results.length > 0,
      results,
      errors
    }
}

export const deleteMediaAction = authenticatedAction
  .createServerAction()
  .input(deleteMediaSchema)
  .handler(async ({ input: { mediaId }, ctx: { user } }) => {
    if (user.role !== 'athlete') {
      throw new Error('Only athletes can delete media')
    }

    const deletedMedia = await deleteMediaUseCase(mediaId)

    revalidatePath('/dashboard/athlete/media')
    revalidatePath('/dashboard/athlete') // Revalidate dashboard for completion percentage

    return {
      success: true,
      mediaId: deletedMedia.mediaId
    }
  })

export const reorderMediaAction = authenticatedAction
  .createServerAction()
  .input(reorderMediaSchema)
  .handler(async ({ input: { mediaOrders }, ctx: { user } }) => {
    if (user.role !== 'athlete') {
      throw new Error('Only athletes can reorder media')
    }

    await reorderMediaUseCase({ mediaOrders })

    revalidatePath('/dashboard/athlete/media')

    return {
      success: true
    }
  })

export const updateMediaStatusAction = authenticatedAction
  .createServerAction()
  .input(updateMediaStatusSchema)
  .handler(async ({ input: { mediaId, status, errorMessage }, ctx: { user } }) => {
    if (user.role !== 'athlete') {
      throw new Error('Only athletes can update media status')
    }

    const updatedMedia = await updateMediaStatusUseCase(mediaId, status, errorMessage)

    revalidatePath('/dashboard/athlete/media')
    revalidatePath('/dashboard/athlete') // Revalidate dashboard for completion percentage

    return {
      success: true,
      media: updatedMedia
    }
  })

export async function getMediaAction() {
  const user = await assertAuthenticated()
  
  if (user.role !== 'athlete') {
    throw new Error('Only athletes can access media')
  }

  const media = await getAthleteMediaUseCase()
  return media
}

export async function getMediaLimitsAction() {
  const user = await assertAuthenticated()
  
  if (user.role !== 'athlete') {
    throw new Error('Only athletes can access media limits')
  }

  const limits = await getMediaLimitsUseCase()
  return limits
}