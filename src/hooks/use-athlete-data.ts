'use client'

import { useQueryClient } from '@tanstack/react-query'

export type UserId = number

export interface AthleteMediaItem {
  mediaId: string
  type: 'photo' | 'video'
  originalFilename: string | null
  thumbnailId?: string | null
  durationSeconds?: number | null
}

/**
 * Hook for prefetching athlete data and images
 * Uses existing athlete data from the page to prefetch images
 */
const useAthleteDataPrefetch = (): {
  prefetchAthleteImages: (athleteId: UserId, media?: AthleteMediaItem[]) => Promise<void>
  isAthleteDataCached: (athleteId: UserId) => boolean
} => {
  const queryClient = useQueryClient()

  const prefetchAthleteImages = async (athleteId: UserId, media?: AthleteMediaItem[]) => {
    if (!media || media.length === 0) {
      return
    }

    try {
      // Create image prefetch promises for the first 3-4 images
      const imagesToPrefetch = media.slice(0, 4)
      
      await Promise.allSettled(
        imagesToPrefetch.map((mediaItem) => {
          return new Promise<void>((resolve, reject) => {
            const extension = mediaItem.originalFilename?.split('.').pop()?.toLowerCase() || 'jpg'
            const folder = mediaItem.type === 'photo' ? 'photos' : 'videos'
            const url = `https://assets.athletepath.pro/users/${athleteId}/media/${folder}/${mediaItem.mediaId}.${extension}`
            
            const img = new Image()
            img.onload = () => resolve()
            img.onerror = () => reject(new Error(`Failed to load ${url}`))
            img.src = url
          })
        })
      )
    } catch (error) {
      // Silently handle prefetch failures
      console.log('Some images failed to prefetch for athlete', athleteId)
    }
  }

  const isAthleteDataCached = (athleteId: UserId) => {
    const cachedData = queryClient.getQueryData(['athlete', athleteId])
    return !!cachedData
  }

  return {
    prefetchAthleteImages,
    isAthleteDataCached
  }
}

export default useAthleteDataPrefetch
export { useAthleteDataPrefetch }