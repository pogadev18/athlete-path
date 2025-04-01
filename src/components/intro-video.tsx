'use client'

import { useState, useEffect, useRef } from 'react'
import { Tv2Icon } from 'lucide-react'

import React from 'react'

import { Button } from '@/components/ui/button'

interface VideoPopupProps {
  isOpen: boolean
  onClose: () => void
  videoId: string
}

const getYouTubeEmbedUrl = (videoId: string) => {
  const params = new URLSearchParams({
    autoplay: '1', // Auto-start
    rel: '0', // No related videos
    modestbranding: '1', // Minimal branding
    controls: '1', // Show controls
    loop: '0', // Don't loop
    mute: '0', // With sound
    playsinline: '1', // Play inline on mobile
    enablejsapi: '1', // Enable JS API
    origin: typeof window !== 'undefined' ? window.location.origin : '' // Security
  })

  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`
}

export function VideoPopup({ isOpen, onClose, videoId }: VideoPopupProps) {
  const overlayRef = useRef<HTMLDivElement>(null)

  // Handle click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (overlayRef.current && event.target === overlayRef.current) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      // Prevent scrolling when popup is open
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  // Handle escape key to close
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscKey)
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div ref={overlayRef} className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl mx-4">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white hover:text-gray-300 focus:outline-none"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>

        {/* Video container */}
        <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
          <iframe
            src={getYouTubeEmbedUrl(videoId)}
            className="absolute inset-0 w-full h-full"
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  )
}

export const IntroVideo = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  return (
    <div>
      <Button
        onClick={() => setIsVideoOpen(true)}
        variant="outline"
        className="bg-transparent border border-primaryTurcoaz hover:bg-slate-200 w-[280px] inline-flex items-center"
      >
        <Tv2Icon className="mr-2" /> Vezi povestea din spate
      </Button>

      <VideoPopup isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} videoId="K13iOI1QveM" />
    </div>
  )
}
