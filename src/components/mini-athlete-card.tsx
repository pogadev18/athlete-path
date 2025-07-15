// MiniAthleteCard.tsx
import React, { FC } from 'react'
import Image from 'next/image'
import { Button } from './ui/button'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { Star } from 'lucide-react'
import { getAthleteById } from '@/data-access/athletes'

type AthleteCardProps = {
  className?: string
  athleteId: number
  buttonText?: string
  // Legacy campaign fields for backward compatibility
  type?: string
  campaigns?: any[]
}

export const MiniAthleteCard: FC<AthleteCardProps> = async ({
  className,
  athleteId,
  type,
  buttonText = 'Vezi detalii',
  campaigns
}) => {
  const athlete = await getAthleteById(athleteId)

  if (!athlete) {
    return null
  }

  const isBrandAmbassador = type === 'brand-ambassador'
  const hasUrgentCampaign = campaigns?.some((campaign) => campaign.isUrgent && campaign.isRunning)
  
  // Get first photo for display if available
  const profilePhoto = athlete.media.find((m) => m.type === 'photo')
  
  // Calculate age from dateOfBirth
  const age = athlete.dateOfBirth ? 
    new Date().getFullYear() - new Date(athlete.dateOfBirth).getFullYear() : 
    null

  return (
    <div
      className={cn(
        'bg-white rounded-md shadow-md overflow-hidden h-full flex flex-col transition-transform hover:shadow-lg',
        className
      )}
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
            {age && `${age} ani`}
            {age && athlete.sport && ' • '}
            {athlete.sport}
            {athlete.city && (!age || !athlete.sport) && athlete.city}
            {athlete.city && age && athlete.sport && ` • ${athlete.city}`}
          </p>
        </div>

        {/* Button */}
        <Button
          asChild
          className="w-full bg-primaryOrange text-white rounded-md hover:bg-orange-700 transition-colors mt-auto"
        >
          <Link href={`/athletes/${athlete.id}`}>{buttonText}</Link>
        </Button>
      </div>
    </div>
  )
}
