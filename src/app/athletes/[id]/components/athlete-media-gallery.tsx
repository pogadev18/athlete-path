'use client'

import { MediaGallery, type MediaItem } from '@/components/campaign/media'
import { InstagramFeed } from '@/components/instagram/instagram-feed'
import type { AthleteMedia } from '@/db/schema'

interface AthleteMediaGalleryProps {
  media: AthleteMedia[]
  athleteId: number
  instagramHandle?: string | null
  className?: string
}

export function AthleteMediaGallery({ media, athleteId, instagramHandle, className }: AthleteMediaGalleryProps) {
  // Helper function to get media URL using direct asset access
  const getMediaUrl = (item: AthleteMedia) => {
    const extension = item.originalFilename?.split('.').pop()?.toLowerCase() || 'jpg'
    const folder = item.type === 'photo' ? 'photos' : 'videos'
    return `https://assets.athletepath.pro/users/${athleteId}/media/${folder}/${item.mediaId}.${extension}`
  }

  const getThumbnailUrl = (item: AthleteMedia) => {
    if (item.type === 'video' && item.thumbnailId) {
      return `https://assets.athletepath.pro/users/${athleteId}/media/photos/${item.thumbnailId}.jpg`
    }
    return null
  }

  // Transform database media to MediaItem format
  const mediaItems: MediaItem[] = media.map((item) => {
    return {
      id: item.mediaId,
      type: item.type === 'photo' ? 'image' : 'video',
      src: getMediaUrl(item),
      alt: item.originalFilename || `Media ${item.mediaId}`,
      thumbnail: getThumbnailUrl(item) || undefined,
      title: item.originalFilename || undefined,
      description:
        item.type === 'video' && item.durationSeconds ? `Durată: ${Math.round(item.durationSeconds)}s` : undefined
    }
  })

  if (mediaItems.length === 0 && !instagramHandle) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>Nu există fișiere media încărcate.</p>
      </div>
    )
  }

  return (
    <div className={className}>
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">Galerie media</h3>
        <p className="text-sm text-gray-600">
          {mediaItems.length > 0 && (
            <>{mediaItems.length} fișier{mediaItems.length !== 1 ? 'e' : ''} încărcat{mediaItems.length !== 1 ? 'e' : ''}</>  
          )}
          {mediaItems.length > 0 && instagramHandle && ' • '}
          {instagramHandle && 'Instagram: @' + instagramHandle}
        </p>
      </div>

      <div className="space-y-6">
        {mediaItems.length > 0 && (
          <MediaGallery
            items={mediaItems}
            columns={{ sm: 1, md: 2, lg: 3 }}
            gap="gap-4"
            className="rounded-lg overflow-hidden"
          />
        )}
        
        {instagramHandle && (
          <InstagramFeed 
            instagramHandle={instagramHandle}
            className="mt-6"
          />
        )}
      </div>
    </div>
  )
}
