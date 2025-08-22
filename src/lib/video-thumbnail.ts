/**
 * Client-side video thumbnail extraction utilities
 */

export interface ThumbnailOptions {
  seekTime?: number // Time in seconds to seek for thumbnail (default: 1)
  maxWidth?: number // Maximum width for thumbnail (default: 800)
  maxHeight?: number // Maximum height for thumbnail (default: 600)
  quality?: number // JPEG quality 0-1 (default: 0.8)
}

/**
 * Extracts a thumbnail from a video file
 * @param videoFile - The video file to extract thumbnail from
 * @param options - Thumbnail extraction options
 * @returns Promise resolving to thumbnail blob and dimensions
 */
export async function extractVideoThumbnail(
  videoFile: File,
  options: ThumbnailOptions = {}
): Promise<{
  blob: Blob
  width: number
  height: number
}> {
  const { seekTime = 1, maxWidth = 800, maxHeight = 600, quality = 0.8 } = options

  return new Promise((resolve, reject) => {
    // Create video element
    const video = document.createElement('video')
    const videoUrl = URL.createObjectURL(videoFile)

    // Clean up function
    const cleanup = () => {
      URL.revokeObjectURL(videoUrl)
      video.remove()
    }

    // Error handler
    video.onerror = () => {
      cleanup()
      reject(new Error('Failed to load video'))
    }

    // When metadata is loaded, seek to desired time
    video.onloadedmetadata = () => {
      // Ensure seek time is within video duration
      const safeSeekTime = Math.min(seekTime, video.duration * 0.1) // Max 10% of duration
      video.currentTime = safeSeekTime
    }

    // When seek is complete, capture frame
    video.onseeked = () => {
      try {
        // Create canvas
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')

        if (!ctx) {
          throw new Error('Failed to get canvas context')
        }

        // Calculate dimensions maintaining aspect ratio
        const videoAspectRatio = video.videoWidth / video.videoHeight
        let width = video.videoWidth
        let height = video.videoHeight

        // Scale down if needed
        if (width > maxWidth) {
          width = maxWidth
          height = width / videoAspectRatio
        }

        if (height > maxHeight) {
          height = maxHeight
          width = height * videoAspectRatio
        }

        // Set canvas dimensions
        canvas.width = width
        canvas.height = height

        // Draw video frame to canvas
        ctx.drawImage(video, 0, 0, width, height)

        // Convert to blob
        canvas.toBlob(
          (blob) => {
            cleanup()
            if (blob) {
              resolve({
                blob,
                width: Math.round(width),
                height: Math.round(height)
              })
            } else {
              reject(new Error('Failed to create thumbnail blob'))
            }
          },
          'image/jpeg',
          quality
        )
      } catch (error) {
        cleanup()
        reject(error)
      }
    }

    // Set video source and load
    video.src = videoUrl
    video.load()
  })
}

/**
 * Creates a File object from a Blob with proper naming
 */
export function createThumbnailFile(blob: Blob, originalVideoName: string): File {
  const baseName = originalVideoName.replace(/\.[^/.]+$/, '') // Remove extension
  const thumbnailName = `${baseName}_thumb.jpg`
  return new File([blob], thumbnailName, { type: 'image/jpeg' })
}

/**
 * Validates if a file is a supported video format
 */
export function isValidVideoFile(file: File): boolean {
  const validTypes = ['video/mp4', 'video/quicktime', 'video/x-m4v']
  const validExtensions = ['.mp4', '.mov', '.m4v']
  
  const hasValidType = validTypes.includes(file.type)
  const hasValidExtension = validExtensions.some(ext => 
    file.name.toLowerCase().endsWith(ext)
  )
  
  return hasValidType || hasValidExtension
}