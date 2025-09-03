'use client'

import React, { FC, memo, useCallback } from 'react'
import Image from 'next/image'
import { Button } from './ui/button'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { Star, Heart, Clock } from 'lucide-react'
import { MiniAthleteCardWrapper } from './mini-athlete-card-wrapper'
import { useImagePrefetch } from '@/hooks/use-image-prefetch'
// import useAthleteDataPrefetch from '@/hooks/use-athlete-data'

type AthleteWithCampaignData = {
  id: number
  fullName: string | null
  sport: string | null
  city: string | null
  age: number | null
  dateOfBirth: Date | null
  profileImageId: string | null
  profileImageExtension: string
  userId: number
  activeCampaign: { campaignId: string; id: number; userId: number } | null
  upcomingCampaign: { campaignId: string; id: number; userId: number; startDate: Date } | null
  media: Array<{
    mediaId: string
    type: 'photo'
    originalFilename: string | null
  }>
}

type OptimizedAthleteCardProps = {
  className?: string
  athlete: AthleteWithCampaignData
  buttonText?: string
  priority?: boolean // For above-the-fold image optimization
  // Legacy props for backward compatibility
  type?: string
  campaigns?: any[]
}

export const MiniAthleteCardOptimized: FC<OptimizedAthleteCardProps> = memo(({
  className,
  athlete,
  type,
  buttonText = 'Vezi detalii',
  priority = false,
  campaigns
}) => {
  const isBrandAmbassador = type === 'brand-ambassador'
  const hasUrgentCampaign = campaigns?.some((campaign) => campaign.isUrgent && campaign.isRunning)
  
  // Prefetch hooks for image optimization
  const { prefetchImages, cancelPrefetch } = useImagePrefetch()
  // const { prefetchAthleteImages } = useAthleteDataPrefetch()

  // Get first photo for display if available
  const profilePhoto = athlete.media[0]

  // Prefetch functionality for image optimization
  const handlePrefetch = useCallback(() => {
    if (profilePhoto && athlete.media.length > 0) {
      // Prefetch the current profile image and additional images
      const imagesToPrefetch = athlete.media.slice(0, 4).map((mediaItem) => {
        const extension = mediaItem.originalFilename?.split('.').pop()?.toLowerCase() || 'jpg'
        return `https://assets.athletepath.pro/users/${athlete.id}/media/photos/${mediaItem.mediaId}.${extension}`
      })
      
      // Use a delay to prevent prefetching on quick hovers
      prefetchImages(imagesToPrefetch, { timeout: 150 })
      
      // Also prefetch using the athlete data hook (temporarily disabled)
      // prefetchAthleteImages(athlete.id, athlete.media)
    }
  }, [profilePhoto, athlete.media, athlete.id, prefetchImages])

  const handleMouseLeave = useCallback(() => {
    // Cancel any pending prefetch operations to save bandwidth
    if (profilePhoto && athlete.media.length > 0) {
      athlete.media.slice(0, 4).forEach((mediaItem) => {
        const extension = mediaItem.originalFilename?.split('.').pop()?.toLowerCase() || 'jpg'
        const url = `https://assets.athletepath.pro/users/${athlete.id}/media/photos/${mediaItem.mediaId}.${extension}`
        cancelPrefetch(url)
      })
    }
  }, [profilePhoto, athlete.media, athlete.id, cancelPrefetch])

  return (
    <MiniAthleteCardWrapper athleteId={athlete.id}>
      <div
        className={cn(
          'bg-white rounded-md shadow-md overflow-hidden h-full flex flex-col transition-transform hover:shadow-lg',
          className
        )}
        onMouseEnter={handlePrefetch}
        onMouseLeave={handleMouseLeave}
        onFocus={handlePrefetch}
      >
        {/* Image Container - Full width with aspect ratio */}
        <div className="relative w-full aspect-square">
          {profilePhoto ? (
            <Image
              src={`https://assets.athletepath.pro/users/${athlete.id}/media/photos/${profilePhoto.mediaId}.${profilePhoto.originalFilename?.split('.').pop()?.toLowerCase() || 'jpg'}`}
              alt={`${athlete.fullName} photo`}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              priority={priority}
              loading={priority ? 'eager' : 'lazy'}
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyatRT9RQBQ7cq8hJH0m4n0M3qFZAAD8hPvWybbQDLUBKgmUYxFrxV5vKaJXkBQfAF4LFxN/HMhV0BVFqG3LLzNcm3GhAHpeFb+tPFJlWG4EGAh+UgGm+gw3QCdM76RLRQ0h+OQAAA4BQ5/9k="
            />
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-400 text-4xl font-bold">
                {athlete.fullName?.charAt(0).toUpperCase() || 'A'}
              </span>
            </div>
          )}
          {hasUrgentCampaign && (
            <div className="absolute bottom-2 right-2 left-2 text-center font-bold bg-red-500 text-white px-2 py-1 rounded">
              Prioritar - nevoie de mănuși noi
            </div>
          )}
        </div>

        {/* Content Container */}
        <div className="p-4 flex-grow flex flex-col">
          {/* Athlete Details */}
          <div className="mb-2">
            <h3 className="line-clamp-1">{athlete.fullName || 'Atlet'}</h3>
            {isBrandAmbassador && (
              <p className="text-orange-700 mb-2 font-bold flex items-center gap-1">
                Ambasador Athlete Path{' '}
                <span>
                  <Star className="w-5" />
                </span>
              </p>
            )}
            <p>
              {athlete.age && `${athlete.age} ani`}
              {athlete.age && athlete.sport && ' • '}
              {athlete.sport}
              {athlete.city && (!athlete.age || !athlete.sport) && athlete.city}
              {athlete.city && athlete.age && athlete.sport && ` • ${athlete.city}`}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-2 mt-auto">
            {athlete.activeCampaign && (
              <Button asChild variant="default" className="w-full rounded-md transition-colors">
                <Link href={`/athletes/${athlete.id}/campaigns/${athlete.activeCampaign.campaignId}`}>
                  <Heart className="w-4 h-4 mr-2" />
                  Susține-i campania
                </Link>
              </Button>
            )}
            {!athlete.activeCampaign && athlete.upcomingCampaign && (
              <Button
                asChild
                variant="secondary"
                className="w-full rounded-md transition-colors border-green-200 bg-green-50"
              >
                <Link href={`/athletes/${athlete.id}/campaigns/${athlete.upcomingCampaign.campaignId}`}>
                  <div className="flex flex-col items-center">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      Vezi campania viitoare
                    </div>
                  </div>
                </Link>
              </Button>
            )}
            <Button asChild variant="outline" className="w-full rounded-md transition-colors">
              <Link href={`/athletes/${athlete.id}`}>{buttonText}</Link>
            </Button>
          </div>
        </div>
      </div>
    </MiniAthleteCardWrapper>
  )
})

MiniAthleteCardOptimized.displayName = 'MiniAthleteCardOptimized'