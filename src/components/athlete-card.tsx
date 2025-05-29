import React, { FC } from 'react'
import Image from 'next/image'
import { Button } from './ui/button'
import clsx from 'clsx'
import { Badge } from './ui/badge'
import { CheckCircleIcon, XCircleIcon, ChevronRight } from 'lucide-react'

import type { Athlete } from '@/util/campaign/campaign-utils'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { CampaignHeader, CampaignDream, CampaignObjective, CampaignNeeds, CampaignProgressWithData } from './campaign'
import { cachedCampaignProgress } from '@/components/campaign/actions'
import { getCampaignState, calculateDaysRemaining } from '@/util/campaign/campaign-utils'

type AthleteCardProps = {
  className?: string
  isOnHero?: boolean
} & Athlete

export const AthleteCard: FC<AthleteCardProps> = async ({
  className,
  id,
  name,
  age,
  sport,
  specialty = null,
  dream,
  type,
  imageSrc,
  imageAlt,
  buttonText,
  isOnHero = false,
  campaigns
}) => {
  const totalNeeded = campaigns[0].needs.reduce((sum, need) => sum + need.amount, 0)

  const campaignProgressFromDB = await cachedCampaignProgress({
    campaignId: campaigns[0].id,
    totalNeeded
  })

  const campaignProgressData = campaignProgressFromDB[0]
  const daysRemaining = calculateDaysRemaining(campaigns[0])
  const campaignState = getCampaignState(campaignProgressData, daysRemaining)

  const isBrandAmbassador = type === 'brand-ambassador'

  return (
    <div
      className={cn('bg-white rounded-xl shadow-md overflow-hidden w-full mb-8 max-w-5xl mx-auto relative', className)}
    >
      <div className="flex flex-col s:flex-col m:flex-row">
        {/* Campaign Status Badge (positioned top-right) */}
        <div className="absolute top-2 right-2 z-10">
          {!campaignState.isActive && (
            <Badge variant={campaignState.isCompleted ? 'default' : 'destructive'} className="gap-1">
              {campaignState.isCompleted && (
                <>
                  <CheckCircleIcon className="h-3 w-3" />
                  Obiectiv atins
                </>
              )}

              {campaignState.isExpired && (
                <>
                  <XCircleIcon className="h-3 w-3" />
                  Timp expirat
                </>
              )}
            </Badge>
          )}
        </div>

        {/* Image */}
        <div
          className={clsx('relative w-full m:w-2/5 aspect-square m:aspect-[4/5]', {
            hidden: isOnHero
          })}
        >
          {/* Gray overlay for expired campaigns */}
          {campaignState.isExpired && (
            <div className="absolute inset-0 bg-gray-800 bg-opacity-40 z-10 flex items-center justify-center">
              <div className="bg-white bg-opacity-90 px-4 py-2 rounded-md shadow-sm">
                <p className="text-gray-900 font-medium text-center">Campanie încheiată</p>
              </div>
            </div>
          )}
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className={`object-cover ${campaignState.isExpired ? 'filter grayscale' : ''}`}
          />
        </div>

        {/* Content */}
        <div
          className={clsx('p-4 s:p-6 w-full ', {
            'w-full': isOnHero,
            'm:w-3/5': !isOnHero
          })}
        >
          {/* Header */}
          <div
            className={clsx('mb-4', {
              'py-5': campaignState.isCompleted || campaignState.isExpired
            })}
          >
            <CampaignHeader
              isBrandAmbassador={isBrandAmbassador}
              name={name}
              age={age}
              sport={sport}
              specialty={specialty}
            />
          </div>

          {/* Dream Quote */}
          <CampaignDream dream={dream} />

          {/* Divider */}
          <div className="border-t border-gray-300 my-4"></div>

          {/* Objective */}
          <CampaignObjective objective={campaigns[0].objective} />

          {/* Needs */}
          <div className="space-y-2 mb-6">
            <CampaignNeeds needs={campaigns[0].needs} />
          </div>

          {/* Progress Section */}
          <CampaignProgressWithData campaignProgressData={campaignProgressData} totalNeeded={totalNeeded} />

          {/* Campaign status message for completed/expired campaigns */}
          {!campaignState.isActive && (
            <div className={`text-sm mb-3 text-${campaignState.statusColor} flex items-center gap-1`}>
              {campaignState.isCompleted && <CheckCircleIcon className="h-4 w-4" />}
              {campaignState.statusMessage}
            </div>
          )}

          {/* Button */}
          {campaignState.isCompleted ? (
            <Button className="w-full" variant="outline">
              <Link className="block w-full h-full" href={`/athletes/${id}/campaigns/${campaigns[0].id}`}>
                Vezi campania finalizată
              </Link>
            </Button>
          ) : campaignState.isExpired ? (
            <Button
              variant="outline"
              className="w-full bg-white border-2 border-red-600 text-red-600 py-2 px-4 rounded-md text-center"
            >
              <Link className="block w-full h-full" href={`/athletes/${id}/campaigns/${campaigns[0].id}`}>
                Vezi detalii campanie
              </Link>
            </Button>
          ) : (
            <Button
              asChild
              className={clsx(
                '2s:w-1/2 w-full bg-primaryOrange text-white rounded-md hover:bg-orange-700 transition-colors font-medium',
                {
                  'opacity-30 cursor-not-allowed pointer-events-none': campaignState.buttonDisabled,
                  'bg-transpare text-black hover:bg-transparent hover:underline': isOnHero
                }
              )}
            >
              <Link href={`/athletes/${id}/campaigns/${campaigns[0].id}`}>
                {buttonText} {isOnHero && <ChevronRight />}
              </Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
