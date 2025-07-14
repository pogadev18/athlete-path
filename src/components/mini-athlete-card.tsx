// MiniAthleteCard.tsx
import React, { FC } from 'react'
import Image from 'next/image'
import { Button } from './ui/button'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { Star } from 'lucide-react'

type AthleteCardProps = {
  className?: string
  id: string
  name: string
  sport?: string
  city?: string
  profileImageId?: string | null
  profileImageExtension?: string
  userId?: number
  buttonText?: string
  // Legacy fields from campaign data
  age?: number
  type?: string
  specialty?: string | null
  dream?: string
  imageSrc?: string
  imageAlt?: string
  campaigns?: any[]
}

export const MiniAthleteCard: FC<AthleteCardProps> = ({
  className,
  name,
  id,
  age,
  type,
  sport,
  city,
  profileImageId,
  profileImageExtension = 'jpg',
  userId,
  specialty = null,
  dream,
  imageSrc,
  imageAlt,
  buttonText = 'Vezi detalii',
  campaigns
}) => {
  const isBrandAmbassador = type === 'brand-ambassador'

  const hasUrgentCampaign = campaigns?.some((campaign) => campaign.isUrgent && campaign.isRunning)

  return (
    <div
      className={cn(
        'bg-white rounded-md shadow-md overflow-hidden h-full flex flex-col transition-transform hover:shadow-lg',
        className
      )}
    >
      {/* Image Container - Full width with aspect ratio */}
      <div className="relative w-full aspect-square">
        {profileImageId && userId ? (
          <Image
            src={`https://assets.athletepath.pro/users/${userId}/media/photos/${profileImageId}.${profileImageExtension}`}
            alt={`${name} photo`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt || `${name} photo`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <span className="text-gray-400 text-4xl font-bold">{name.charAt(0).toUpperCase()}</span>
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
          <h3 className="line-clamp-1">{name}</h3>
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
            {age && sport && ' • '}
            {sport}
            {specialty && ` • ${specialty}`}
            {!age && city && `${city}`}
          </p>
        </div>

        {/* Dream Quote - Limited height with ellipsis */}
        {dream && <p className="text-sm mb-4 line-clamp-3 flex-grow">"{dream}"</p>}

        {/* Button */}
        <Button
          asChild
          className="w-full bg-primaryOrange text-white rounded-md hover:bg-orange-700 transition-colors mt-auto"
        >
          <Link href={`/athletes/${id}`}>{buttonText}</Link>
        </Button>
      </div>
    </div>
  )
}
