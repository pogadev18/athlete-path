'use client'

import React, { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import { X, ChevronLeft, ChevronRight, Volume2, VolumeX, Maximize, MinusCircle, PlusCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { AthleteMedia } from '@/db/schema'
import type { MediaItem } from '@/components/campaign/media'

interface CampaignMediaCarouselProps {
  media: AthleteMedia[]
  athleteId: number
  athleteName: string
}

export function CampaignMediaCarousel({ media, athleteId, athleteName }: CampaignMediaCarouselProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [videoVolume, setVideoVolume] = useState(1)
  const videoRef = useRef<HTMLVideoElement>(null)
  const lightboxRef = useRef<HTMLDivElement>(null)

  // Helper function to get media URL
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
  const mediaItems: MediaItem[] = media.map((item) => ({
    id: item.mediaId,
    type: item.type === 'photo' ? 'image' : 'video',
    src: getMediaUrl(item),
    alt: `${athleteName} - ${item.originalFilename || 'Media'}`,
    thumbnail: getThumbnailUrl(item) || undefined,
    title: item.originalFilename || undefined,
    description:
      item.type === 'video' && item.durationSeconds ? `Durată: ${Math.round(item.durationSeconds)}s` : undefined
  }))

  const openLightbox = (index: number) => {
    setSelectedIndex(index)
    setIsLightboxOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    if (videoRef.current) {
      videoRef.current.pause()
    }
    setIsLightboxOpen(false)
    document.body.style.overflow = 'auto'
  }

  const goToNextItem = useCallback(() => {
    if (selectedIndex === null) return
    if (videoRef.current) {
      videoRef.current.pause()
    }
    setSelectedIndex((selectedIndex + 1) % mediaItems.length)
  }, [selectedIndex, mediaItems.length])

  const goToPrevItem = useCallback(() => {
    if (selectedIndex === null) return
    if (videoRef.current) {
      videoRef.current.pause()
    }
    setSelectedIndex((selectedIndex - 1 + mediaItems.length) % mediaItems.length)
  }, [selectedIndex, mediaItems.length])

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isLightboxOpen) return

      switch (event.key) {
        case 'ArrowRight':
          goToNextItem()
          break
        case 'ArrowLeft':
          goToPrevItem()
          break
        case 'Escape':
          closeLightbox()
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isLightboxOpen, goToNextItem, goToPrevItem])

  if (media.length === 0) {
    return null
  }

  return (
    <>
      <div className="mb-8">
        <Carousel
          opts={{
            align: 'start',
            loop: true
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2 m:-ml-4">
            {media.map((item, index) => (
              <CarouselItem
                key={item.mediaId}
                className="pl-2 m:pl-4 basis-full 2s:basis-1/2 m:basis-1/2 l:basis-1/3 xl:basis-1/4"
              >
                <div
                  className="relative aspect-[4/3] s:aspect-square overflow-hidden rounded-lg cursor-pointer group"
                  onClick={() => openLightbox(index)}
                >
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all z-10" />
                  <Image
                    src={getThumbnailUrl(item) || getMediaUrl(item)}
                    alt={`${athleteName} - ${item.originalFilename || 'Media'}`}
                    fill
                    sizes="(max-width: 360px) 100vw, (max-width: 600px) 50vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    priority={index < 2} // Priority for first 2 images
                    loading={index < 2 ? 'eager' : 'lazy'} // Eager for first 2, lazy for rest
                  />
                  {item.type === 'video' && (
                    <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                      <div className="w-14 h-14 bg-primaryOrange rounded-full flex items-center justify-center shadow-lg">
                        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Show navigation arrows based on visible items per breakpoint */}
          {media.length > 1 && (
            <div className="2s:hidden">
              <CarouselPrevious className="left-0" />
              <CarouselNext className="right-0" />
            </div>
          )}
          {media.length > 2 && (
            <div className="hidden 2s:block m:hidden">
              <CarouselPrevious className="left-0 m:-left-12" />
              <CarouselNext className="right-0 m:-right-12" />
            </div>
          )}
          {media.length > 2 && (
            <div className="hidden m:block l:hidden">
              <CarouselPrevious className="left-0 m:-left-12" />
              <CarouselNext className="right-0 m:-right-12" />
            </div>
          )}
          {media.length > 3 && (
            <div className="hidden l:block xl:hidden">
              <CarouselPrevious className="left-0 m:-left-12" />
              <CarouselNext className="right-0 m:-right-12" />
            </div>
          )}
          {media.length > 4 && (
            <div className="hidden xl:block">
              <CarouselPrevious className="left-0 m:-left-12" />
              <CarouselNext className="right-0 m:-right-12" />
            </div>
          )}
        </Carousel>
      </div>

      {/* Lightbox */}
      {isLightboxOpen && selectedIndex !== null && (
        <div ref={lightboxRef} className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
          <div className="absolute top-4 right-4 z-10">
            <Button
              variant="ghost"
              size="icon"
              onClick={closeLightbox}
              className="text-white hover:bg-white/10"
              aria-label="Close media viewer"
            >
              <X className="h-6 w-6" />
            </Button>
          </div>

          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
            <Button
              variant="ghost"
              size="icon"
              onClick={goToPrevItem}
              className="text-white hover:bg-white/10"
              aria-label="Previous item"
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>
          </div>

          <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
            <Button
              variant="ghost"
              size="icon"
              onClick={goToNextItem}
              className="text-white hover:bg-white/10"
              aria-label="Next item"
            >
              <ChevronRight className="h-8 w-8" />
            </Button>
          </div>

          <div className="relative w-full h-full m:w-4/5 m:h-4/5 flex items-center justify-center">
            {mediaItems[selectedIndex].type === 'image' ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={mediaItems[selectedIndex].src}
                  alt={mediaItems[selectedIndex].alt}
                  fill
                  priority={true} // Always priority in lightbox for immediate loading
                  sizes="100vw"
                  className="object-contain"
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyatRT9RQBQ7cq8hJH0m4n0M3qFZAAD8hPvWybbQDLUBKgmUYxFrxV5vKaJXkBQfAF4LFxN/HMhV0BVFqG3LLzNcm3GhAHpeFb+tPFJlWG4EGAh+UgGm+gw3QCdM76RLRQ0h+OQAAA4BQ5/9k="
                />
              </div>
            ) : (
              <div className="relative w-full h-full flex items-center justify-center">
                <video
                  ref={videoRef}
                  src={mediaItems[selectedIndex].src}
                  className="max-h-full max-w-full"
                  controls
                  playsInline
                />
              </div>
            )}

            {mediaItems[selectedIndex].description && (
              <div className="absolute bottom-4 left-0 right-0 text-center">
                <div className="inline-block bg-black/70 px-4 py-2 rounded-lg">
                  <p className="text-white">{mediaItems[selectedIndex].description}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
