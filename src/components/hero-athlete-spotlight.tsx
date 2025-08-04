'use client'

import React, { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Trophy, MapPin, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import Link from 'next/link'
import Image from 'next/image'
import type { FeaturedAthlete } from '@/app/(landing)/_actions/get-featured-athletes'

interface HeroAthleteSpotlightProps {
  athletes: FeaturedAthlete[]
}

export const HeroAthleteSpotlight: React.FC<HeroAthleteSpotlightProps> = ({ athletes }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  // Filter athletes that have active campaigns
  const athletesWithCampaigns = athletes.filter((a) => a.activeCampaign)

  // Auto-rotate every 8 seconds
  useEffect(() => {
    if (athletesWithCampaigns.length <= 1) return

    const interval = setInterval(() => {
      handleNext()
    }, 8000)

    return () => clearInterval(interval)
  }, [currentIndex, athletesWithCampaigns.length])

  const handleNext = () => {
    if (isTransitioning || athletesWithCampaigns.length === 0) return
    setIsTransitioning(true)
    setCurrentIndex((prev) => (prev + 1) % athletesWithCampaigns.length)
    setTimeout(() => setIsTransitioning(false), 300)
  }

  const handlePrev = () => {
    if (isTransitioning || athletesWithCampaigns.length === 0) return
    setIsTransitioning(true)
    setCurrentIndex((prev) => (prev - 1 + athletesWithCampaigns.length) % athletesWithCampaigns.length)
    setTimeout(() => setIsTransitioning(false), 300)
  }

  if (athletesWithCampaigns.length === 0) {
    return null
  }

  const currentAthlete = athletesWithCampaigns[currentIndex]
  const campaign = currentAthlete.activeCampaign!
  const progressPercentage = Math.min(100, (campaign.raisedAmountCents / campaign.targetAmountCents) * 100)

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-orange-100">
      {/* Athlete Image Section */}
      <div className="relative h-48 m:h-64 bg-gradient-to-br from-orange-100 to-orange-50">
        {currentAthlete.profileImageUrl ? (
          <Image
            src={currentAthlete.profileImageUrl}
            alt={currentAthlete.fullName}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-24 h-24 m:w-32 m:h-32 rounded-full bg-orange-200 flex items-center justify-center">
              <span className="text-3xl m:text-4xl font-bold text-orange-600">
                {currentAthlete.fullName
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </span>
            </div>
          </div>
        )}

        {/* Navigation Arrows (only show if multiple athletes) */}
        {athletesWithCampaigns.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md transition-all"
              disabled={isTransitioning}
            >
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-md transition-all"
              disabled={isTransitioning}
            >
              <ChevronRight className="w-5 h-5 text-gray-700" />
            </button>
          </>
        )}

        {/* Badge */}
        <div className="absolute top-4 left-4 bg-primaryOrange text-white px-3 py-1 rounded-full text-xs font-medium">
          Campanie activă
        </div>
      </div>

      {/* Content Section */}
      <div className={`p-6 transition-opacity duration-300 ${isTransitioning ? 'opacity-70' : 'opacity-100'}`}>
        {/* Athlete Info */}
        <div className="mb-4">
          <h3 className="text-xl font-bold text-black mb-1">{currentAthlete.fullName}</h3>
          <div className="flex items-center gap-3 text-sm text-gray-600">
            {currentAthlete.sport && <span>{currentAthlete.sport}</span>}
            {currentAthlete.city && (
              <>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>{currentAthlete.city}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Achievement (if available) */}
        {currentAthlete.latestAchievement && (
          <div className="mb-4 p-3 bg-orange-50 rounded-lg">
            <div className="flex items-start gap-2">
              <Trophy className="w-4 h-4 text-primaryOrange mt-0.5" />
              <p className="text-sm text-gray-700 line-clamp-2">{currentAthlete.latestAchievement}</p>
            </div>
          </div>
        )}

        {/* Campaign Info */}
        <div className="mb-4">
          <h4 className="font-semibold text-gray-900 mb-2">{campaign.title}</h4>
          <p className="text-sm text-gray-600 line-clamp-2">{campaign.objective}</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between items-baseline mb-2">
            <span className="text-lg font-bold text-primaryOrange">
              {(campaign.raisedAmountCents / 100).toLocaleString('ro-RO')}€
            </span>
            <span className="text-sm text-gray-500">
              din {(campaign.targetAmountCents / 100).toLocaleString('ro-RO')}€
            </span>
          </div>
          <Progress value={progressPercentage} className="h-2 mb-2" />
          <div className="flex justify-between text-xs text-gray-500">
            <span>{campaign.supporterCount} susținători</span>
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{campaign.daysRemaining} zile rămase</span>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <Button className="w-full bg-primaryOrange hover:bg-orange-700" asChild>
          <Link href={`/athletes/${currentAthlete.id}/campaigns`}>Vezi campania</Link>
        </Button>

        {/* Dots Indicator (if multiple athletes) */}
        {athletesWithCampaigns.length > 1 && (
          <div className="flex justify-center gap-2 mt-4">
            {athletesWithCampaigns.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (!isTransitioning) {
                    setIsTransitioning(true)
                    setCurrentIndex(index)
                    setTimeout(() => setIsTransitioning(false), 300)
                  }
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex ? 'bg-primaryOrange w-6' : 'bg-orange-300'
                }`}
                aria-label={`Go to athlete ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}