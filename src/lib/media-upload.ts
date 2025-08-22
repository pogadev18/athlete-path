import { uploadFileToBucket, getFileUrl, deleteFileFromBucket } from './files'
import { UserId } from '@/use-cases/types'

export interface MediaUploadOptions {
  userId: UserId
  type: 'photo' | 'video'
  file: File
  mediaId?: string
}

export function generateMediaId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`
}

export function getMediaPath(userId: UserId, type: 'photo' | 'video', mediaId: string, extension: string): string {
  const folder = type === 'photo' ? 'photos' : 'videos'
  return `users/${userId}/media/${folder}/${mediaId}.${extension}`
}

export function getThumbnailPath(userId: UserId, mediaId: string): string {
  return `users/${userId}/media/thumbnails/${mediaId}_thumb.jpg`
}

// Note: Advanced validation with metadata extraction should be done on the client side
// This is a basic server-side validation for file type and size only
export function validateMediaFileBasic(file: File): {
  isValid: boolean
  error?: string
  mediaType?: 'photo' | 'video'
} {
  const maxPhotoSize = 10 * 1024 * 1024 // 10MB
  const maxVideoSize = 30 * 1024 * 1024 // 30MB

  // Check file type
  const isPhoto = file.type.startsWith('image/')
  const isVideo = file.type.startsWith('video/')

  if (!isPhoto && !isVideo) {
    return { isValid: false, error: 'File must be an image or video' }
  }

  // Check file size
  if (isPhoto && file.size > maxPhotoSize) {
    return { isValid: false, error: 'Photo must be smaller than 10MB' }
  }

  if (isVideo && file.size > maxVideoSize) {
    return { isValid: false, error: 'Video must be smaller than 30MB' }
  }

  return {
    isValid: true,
    mediaType: isPhoto ? 'photo' : 'video'
  }
}

export async function uploadMediaFile(options: MediaUploadOptions): Promise<string> {
  const { userId, type, file, mediaId: providedMediaId } = options

  // Basic validation
  const validation = validateMediaFileBasic(file)
  if (!validation.isValid) {
    throw new Error(validation.error)
  }

  // Use provided media ID or generate new one
  const mediaId = providedMediaId || generateMediaId()
  const extension = file.name.split('.').pop()?.toLowerCase() || 'jpg'
  const path = getMediaPath(userId, type, mediaId, extension)

  // Upload to cloud storage
  await uploadFileToBucket(file, path)

  return mediaId
}

export async function getMediaUrl(
  userId: UserId,
  type: 'photo' | 'video',
  mediaId: string,
  extension: string
): Promise<string> {
  const path = getMediaPath(userId, type, mediaId, extension)
  return await getFileUrl({ key: path })
}

export async function getThumbnailUrl(userId: UserId, mediaId: string): Promise<string> {
  const path = getThumbnailPath(userId, mediaId)
  return await getFileUrl({ key: path })
}

// Client-side functions for metadata extraction are now in the component

export function getFileExtension(filename: string): string {
  return filename.split('.').pop()?.toLowerCase() || 'jpg'
}

export function isValidMediaType(filename: string): boolean {
  const ext = getFileExtension(filename)
  const validPhotos = ['jpg', 'jpeg', 'png', 'webp']
  const validVideos = ['mp4', 'mov']

  return validPhotos.includes(ext) || validVideos.includes(ext)
}

export function getMediaType(filename: string): 'photo' | 'video' | null {
  const ext = getFileExtension(filename)
  const photoExts = ['jpg', 'jpeg', 'png', 'webp']
  const videoExts = ['mp4', 'mov']

  if (photoExts.includes(ext)) return 'photo'
  if (videoExts.includes(ext)) return 'video'
  return null
}

export async function deleteMediaFiles(
  userId: UserId,
  mediaType: 'photo' | 'video',
  mediaId: string,
  originalFilename: string,
  thumbnailId?: string
): Promise<void> {
  const extension = getFileExtension(originalFilename)
  
  // Delete main media file
  const mediaPath = getMediaPath(userId, mediaType, mediaId, extension)
  await deleteFileFromBucket(mediaPath)
  
  // Delete thumbnail if it exists (for videos)
  // Thumbnails are stored as photos, not in a separate thumbnails folder
  if (thumbnailId) {
    const thumbnailPath = getMediaPath(userId, 'photo', thumbnailId, 'jpg')
    try {
      await deleteFileFromBucket(thumbnailPath)
    } catch (error) {
      // Log but don't throw - thumbnail might not exist
      console.warn('Failed to delete thumbnail:', error)
    }
  }
}
