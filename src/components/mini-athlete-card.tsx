// MiniAthleteCard.tsx
import React, { FC } from 'react'
import Image from 'next/image'
import { Button } from './ui/button'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { Star, Heart, Clock } from 'lucide-react'
import { getAthleteById } from '@/data-access/athletes'
import { getPublicCampaignsByAthleteId, getUpcomingCampaignsByAthleteId } from '@/data-access/campaigns'
import { formatCampaignTimeMessage } from '@/util/campaign/campaign-utils'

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

  // Get active campaigns for this athlete
  const activeCampaigns = await getPublicCampaignsByAthleteId(athleteId)

  // Get upcoming campaigns if no active campaigns
  const upcomingCampaigns = activeCampaigns.length === 0 ? await getUpcomingCampaignsByAthleteId(athleteId) : []

  const isBrandAmbassador = type === 'brand-ambassador'
  const hasUrgentCampaign = campaigns?.some((campaign) => campaign.isUrgent && campaign.isRunning)

  // Get first photo for display if available
  const profilePhoto = athlete.media.find((m) => m.type === 'photo')

  // Calculate age from dateOfBirth
  const age = athlete.dateOfBirth ? new Date().getFullYear() - new Date(athlete.dateOfBirth).getFullYear() : null

  // Calculate countdown for upcoming campaigns
  const countdownInfo =
    upcomingCampaigns.length > 0 ? formatCampaignTimeMessage(upcomingCampaigns[0].startDate, 'start') : null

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
            <span className="text-gray-400 text-4xl font-bold">{athlete.fullName?.charAt(0).toUpperCase() || 'A'}</span>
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

        {/* Buttons */}
        <div className="flex flex-col gap-2 mt-auto">
          {activeCampaigns.length > 0 && (
            <Button asChild variant="default" className="w-full rounded-md transition-colors">
              <Link href={`/athletes/${athlete.id}/campaigns/${activeCampaigns[0].campaignId}`}>
                <Heart className="w-4 h-4 mr-2" />
                Susține-i campania
              </Link>
            </Button>
          )}
          {!activeCampaigns.length && upcomingCampaigns.length > 0 && (
            <Button
              asChild
              variant="secondary"
              className="w-full rounded-md transition-colors bg-blue-50 text-blue-700 hover:bg-blue-100"
            >
              <Link href={`/athletes/${athlete.id}/campaigns/${upcomingCampaigns[0].campaignId}`}>
                <div className="flex flex-col items-center">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    Vezi campania viitoare
                  </div>
                  {countdownInfo && (
                    <div className="text-xs mt-1 opacity-80">
                      {countdownInfo.formattedMessage}
                    </div>
                  )}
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
  )
}
