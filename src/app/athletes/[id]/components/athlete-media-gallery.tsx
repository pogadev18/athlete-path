'use client'

import { MediaGallery, type MediaItem } from '@/components/campaign/media'
import type { AthleteMedia } from '@/db/schema'

interface AthleteMediaGalleryProps {
  media: AthleteMedia[]
  className?: string
}

export function AthleteMediaGallery({ media, className }: AthleteMediaGalleryProps) {
  // Helper function to get media URL (same pattern as dashboard)
  const getMediaUrl = (item: AthleteMedia) => {
    const extension = item.originalFilename?.split('.').pop()?.toLowerCase() || 'jpg'
    return `/api/media/${item.mediaId}.${extension}`
  }

  const getThumbnailUrl = (item: AthleteMedia) => {
    if (item.type === 'video' && item.thumbnailId) {
      return `/api/thumbnail/${item.thumbnailId}.jpg`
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
      description: item.type === 'video' && item.durationSeconds 
        ? `Durată: ${Math.round(item.durationSeconds)}s`
        : undefined
    }
  })

  if (mediaItems.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>Nu există fișiere media încărcate.</p>
      </div>
    )
  }

  return (
    <div className={className}>
      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-2">Galerie media</h3>
        <p className="text-sm text-gray-600">
          {mediaItems.length} fișier{mediaItems.length !== 1 ? 'e' : ''} disponibil{mediaItems.length !== 1 ? 'e' : ''}
        </p>
      </div>
      
      <MediaGallery 
        items={mediaItems}
        columns={{ sm: 1, md: 2, lg: 3 }}
        gap="gap-4"
        className="rounded-lg overflow-hidden"
      />
    </div>
  )
}