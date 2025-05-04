import React, { FC } from 'react'
import { Button } from './ui/button'
import clsx from 'clsx'
import { Badge } from './ui/badge'
import { CheckCircleIcon, XCircleIcon, ChevronRight } from 'lucide-react'

import type { Athlete, Campaing } from '@/util/campaign/campaign-utils'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { CampaignProgressWithData } from './campaign'
import { cachedCampaignProgress } from '@/components/campaign/actions'
import { getCampaignState, calculateDaysRemaining } from '@/util/campaign/campaign-utils'

type CampaignPreviewProps = {
  className?: string
  campaign: Campaing
  isOnCamapaignsPage?: boolean
  athlete: Athlete
}

export const CampaignPreview: FC<CampaignPreviewProps> = async ({
  className,
  athlete,
  campaign,
  isOnCamapaignsPage
}) => {
  const totalNeeded = campaign.needs.reduce((sum, need) => sum + need.amount, 0)

  const campaignProgressFromDB = await cachedCampaignProgress({
    campaignId: campaign.id,
    totalNeeded
  })

  const campaignProgressData = campaignProgressFromDB[0]
  const daysRemaining = calculateDaysRemaining(campaign)
  const campaignState = getCampaignState(campaignProgressData, daysRemaining)

  console.log('Campaign State:', campaignState)

  return (
    <div
      className={clsx('bg-white rounded-md overflow-hidden', {
        'border border-1 p-3': isOnCamapaignsPage, // Add shadow effect
        className
      })}
    >
      <div className="">
        {/* Campaign Status Badge (positioned top-right) */}
        <div
          className={clsx('top-2 right-2 z-10', {
            'static mb-2': isOnCamapaignsPage,
            absolute: !isOnCamapaignsPage
          })}
        >
          {!campaignState.isActive && (
            <Badge variant={campaignState.isCompleted ? 'default' : 'destructive'} className="gap-1">
              {campaignState.isCompleted && (
                <>
                  <CheckCircleIcon className="h-3 w-3" />
                  Obiectiv atins
                </>
              )}
            </Badge>
          )}

          {campaignState.isExpired && (
            <Badge variant={campaignState.isCompleted ? 'default' : 'destructive'} className="gap-1">
              <div className="flex items-center gap-1">
                <XCircleIcon className="h-3 w-3" />
                Timp expirat
              </div>
            </Badge>
          )}

          {campaignState.isActive && (
            <Badge variant="default" className="gap-1">
              <div className="flex items-center gap-1">
                <XCircleIcon className="h-3 w-3" />
                Campanie activă
              </div>
            </Badge>
          )}
        </div>

        {/* Content */}
        <div className={clsx(' w-full ', {})}>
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
              <Link className="block w-full h-full" href={`/athletes/${athlete.id}/campaigns/${campaign.id}`}>
                Vezi campania finalizată
              </Link>
            </Button>
          ) : campaignState.isExpired ? (
            <Button
              variant="outline"
              className="w-full bg-white border-2 border-red-600 text-red-600 py-2 px-4 rounded-md text-center"
            >
              <Link className="block w-full h-full" href={`/athletes/${athlete.id}/campaigns/${campaign.id}`}>
                Vezi detalii campanie
              </Link>
            </Button>
          ) : (
            <Button
              variant="link"
              className={clsx('text-black underline p-0 m-0', {
                'opacity-30 cursor-not-allowed pointer-events-none': campaignState.buttonDisabled
              })}
            >
              <Link href={`/athletes/${athlete.id}/campaigns/${campaign.id}`}>Vezi detalii</Link>{' '}
              <ChevronRight className="inline h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
