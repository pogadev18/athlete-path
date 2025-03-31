'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export type MediaItem = {
  id: string
  type: 'image' | 'video'
  src: string
  alt: string
  thumbnail?: string
  title?: string
  description?: string
}

interface MediaGalleryProps {
  items: MediaItem[]
  columns?: {
    sm?: number
    md?: number
    lg?: number
  }
  gap?: string
  className?: string
}

export const MediaGallery: React.FC<MediaGalleryProps> = ({
  items,
  columns = { sm: 1, md: 2, lg: 3 },
  gap = 'gap-4',
  className = ''
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index)
    setIsLightboxOpen(true)
    document.body.style.overflow = 'hidden' // Prevent scrolling when lightbox is open
  }

  const closeLightbox = () => {
    setIsLightboxOpen(false)
    document.body.style.overflow = 'auto' // Re-enable scrolling
  }

  const goToNextImage = useCallback(() => {
    if (selectedImageIndex === null) return
    setSelectedImageIndex((selectedImageIndex + 1) % items.length)
  }, [selectedImageIndex, items.length])

  const goToPrevImage = useCallback(() => {
    if (selectedImageIndex === null) return
    setSelectedImageIndex((selectedImageIndex - 1 + items.length) % items.length)
  }, [selectedImageIndex, items.length])

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isLightboxOpen) return

      switch (event.key) {
        case 'ArrowRight':
          goToNextImage()
          break
        case 'ArrowLeft':
          goToPrevImage()
          break
        case 'Escape':
          closeLightbox()
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isLightboxOpen, goToNextImage, goToPrevImage])

  // Determine grid columns based on screen size
  const getGridClass = () => {
    const { sm = 1, md = 2, lg = 3 } = columns
    return `grid grid-cols-${sm} md:grid-cols-${md} lg:grid-cols-${lg} ${gap}`
  }

  return (
    <div className={className}>
      <div className={getGridClass()}>
        {items.length === 0 && <p className="font-bold">Mai mult conținut media în curând.</p>}
        {items.map((item, index) => (
          <div
            key={item.id}
            className="relative aspect-square overflow-hidden rounded-lg cursor-pointer group"
            onClick={() => openLightbox(index)}
          >
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all z-10" />
            <Image
              src={item.thumbnail || item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {item.title && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-3 z-20">
                <p className="text-white font-medium">{item.title}</p>
              </div>
            )}
            {item.type === 'video' && (
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {isLightboxOpen && selectedImageIndex !== null && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
          <div className="absolute top-4 right-4 z-10">
            <Button
              variant="ghost"
              size="icon"
              onClick={closeLightbox}
              className="text-white hover:bg-white/10"
              aria-label="Close image viewer"
            >
              <X className="h-6 w-6" />
            </Button>
          </div>

          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
            <Button
              variant="ghost"
              size="icon"
              onClick={goToPrevImage}
              className="text-white hover:bg-white/10"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>
          </div>

          <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
            <Button
              variant="ghost"
              size="icon"
              onClick={goToNextImage}
              className="text-white hover:bg-white/10"
              aria-label="Next image"
            >
              <ChevronRight className="h-8 w-8" />
            </Button>
          </div>

          <div className="relative w-full h-full md:w-4/5 md:h-4/5 flex items-center justify-center">
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src={items[selectedImageIndex].src}
                alt={items[selectedImageIndex].alt}
                fill
                priority
                sizes="100vw"
                className="object-contain"
              />
            </div>

            {items[selectedImageIndex].description && (
              <div className="absolute bottom-4 left-0 right-0 text-center">
                <div className="inline-block bg-black/70 px-4 py-2 rounded-lg">
                  <p className="text-white">{items[selectedImageIndex].description}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
