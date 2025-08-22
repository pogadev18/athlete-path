'use client'

import React, { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight, Volume2, VolumeX, Maximize, MinusCircle, PlusCircle } from 'lucide-react'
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
  console.log('items!!', items)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [videoVolume, setVideoVolume] = useState(1)
  const videoRef = useRef<HTMLVideoElement>(null)
  const lightboxRef = useRef<HTMLDivElement>(null)

  const openLightbox = (index: number) => {
    setSelectedIndex(index)
    setIsLightboxOpen(true)
    document.body.style.overflow = 'hidden' // Prevent scrolling when lightbox is open
  }

  const closeLightbox = () => {
    if (videoRef.current) {
      videoRef.current.pause()
    }
    setIsLightboxOpen(false)
    document.body.style.overflow = 'auto' // Re-enable scrolling
  }

  const goToNextItem = useCallback(() => {
    if (selectedIndex === null) return
    if (videoRef.current) {
      videoRef.current.pause()
    }
    setSelectedIndex((selectedIndex + 1) % items.length)
  }, [selectedIndex, items.length])

  const goToPrevItem = useCallback(() => {
    if (selectedIndex === null) return
    if (videoRef.current) {
      videoRef.current.pause()
    }
    setSelectedIndex((selectedIndex - 1 + items.length) % items.length)
  }, [selectedIndex, items.length])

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
        case 'm':
          toggleMute()
          break
        case 'f':
          toggleFullscreen()
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isLightboxOpen, goToNextItem, goToPrevItem])

  // Toggle video mute
  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted
      setIsMuted(!isMuted)
    }
  }

  // Handle volume control
  const handleVolumeChange = (amount: number) => {
    if (videoRef.current) {
      const newVolume = Math.max(0, Math.min(1, videoVolume + amount))
      videoRef.current.volume = newVolume
      setVideoVolume(newVolume)

      if (newVolume === 0) {
        setIsMuted(true)
      } else if (isMuted) {
        setIsMuted(false)
      }
    }
  }

  // Toggle fullscreen
  const toggleFullscreen = () => {
    if (!lightboxRef.current) return

    if (!document.fullscreenElement) {
      lightboxRef.current.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`)
      })
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  // Reset fullscreen state when exiting fullscreen via Escape key
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false)
      }
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  // Auto-play video when selected in lightbox
  useEffect(() => {
    if (isLightboxOpen && selectedIndex !== null && items[selectedIndex].type === 'video' && videoRef.current) {
      videoRef.current.volume = videoVolume
      videoRef.current.muted = isMuted
      videoRef.current.play().catch((error) => {
        console.error('Video playback failed:', error)
        // Most browsers require user interaction before auto-playing with sound
        if (error.name === 'NotAllowedError') {
          videoRef.current!.muted = true
          setIsMuted(true)
          videoRef.current!.play().catch((err) => console.error('Failed to play even muted:', err))
        }
      })
    }
  }, [isLightboxOpen, selectedIndex, items, videoVolume, isMuted])

  // Determine grid columns based on screen size
  const getGridClass = () => {
    const { sm = 1, md = 2, lg = 3 } = columns
    return `grid grid-cols-${sm} m:grid-cols-${md} l:grid-cols-${lg} ${gap}`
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
                <div className="w-12 h-12 bg-primaryOrange rounded-full flex items-center justify-center">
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

          <div className="relative w-full h-full md:w-4/5 md:h-4/5 flex items-center justify-center">
            {items[selectedIndex].type === 'image' ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={items[selectedIndex].src}
                  alt={items[selectedIndex].alt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            ) : (
              <div className="relative w-full h-full flex items-center justify-center">
                <video
                  ref={videoRef}
                  src={items[selectedIndex].src}
                  className="max-h-full max-w-full"
                  controls={false}
                  playsInline
                  loop
                />

                {/* Video Controls */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-black/60 px-4 py-2 rounded-full flex items-center space-x-4 z-20">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleMute}
                    className="text-white hover:bg-white/10"
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleVolumeChange(-0.1)}
                    className="text-white hover:bg-white/10"
                    aria-label="Decrease volume"
                  >
                    <MinusCircle className="h-5 w-5" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleVolumeChange(0.1)}
                    className="text-white hover:bg-white/10"
                    aria-label="Increase volume"
                  >
                    <PlusCircle className="h-5 w-5" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleFullscreen}
                    className="text-white hover:bg-white/10"
                    aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                  >
                    <Maximize className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            )}

            {items[selectedIndex].description && (
              <div className="absolute bottom-4 left-0 right-0 text-center">
                <div className="inline-block bg-black/70 px-4 py-2 rounded-lg">
                  <p className="text-white">{items[selectedIndex].description}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
