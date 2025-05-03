import React, { FC } from 'react'
import { Button } from './ui/button'
import clsx from 'clsx'
import { Badge } from './ui/badge'
import { CheckCircleIcon, XCircleIcon, ChevronRight } from 'lucide-react'

import type { Athlete } from '@/util/campaign/campaign-utils'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { CampaignProgressWithData } from './campaign'
import { cachedCampaignProgress } from '@/components/campaign/actions'
import { getCampaignState, calculateDaysRemaining } from '@/util/campaign/campaign-utils'

type AthleteCardProps = {
  className?: string
} & Athlete

export const CampaignPreview: FC<AthleteCardProps> = async ({ className, id, campaign }) => {
  const runningCampaigns = campaign.filter((c) => c.isRunning)
  const totalNeeded = runningCampaigns[0].needs.reduce((sum, need) => sum + need.amount, 0)

  const campaignProgressFromDB = await cachedCampaignProgress({
    campaignId: runningCampaigns[0].id,
    totalNeeded
  })

  const campaignProgressData = campaignProgressFromDB[0]
  const daysRemaining = calculateDaysRemaining(runningCampaigns[0])
  const campaignState = getCampaignState(campaignProgressData, daysRemaining)

  return (
    <div className={cn('bg-white rounded-md overflow-hidden', className)}>
      <div className="flex flex-col s:flex-col m:flex-row">
        {/* Campaign Status Badge (positioned top-right) */}
        <div className="absolute top-2 right-2 z-10">
          {!campaignState.isActive && (
            <Badge variant={campaignState.isCompleted ? 'default' : 'destructive'} className="gap-1">
              {campaignState.isCompleted ? (
                <>
                  <CheckCircleIcon className="h-3 w-3" />
                  Obiectiv atins
                </>
              ) : (
                <>
                  <XCircleIcon className="h-3 w-3" />
                  Campanie încheiată
                </>
              )}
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
              <Link className="block w-full h-full" href={`/athletes/${id}/campaigns/${runningCampaigns[0].id}`}>
                Vezi campania finalizată
              </Link>
            </Button>
          ) : campaignState.isExpired ? (
            <Button
              variant="outline"
              className="w-full bg-white border-2 border-red-600 text-red-600 py-2 px-4 rounded-md text-center"
            >
              <Link className="block w-full h-full" href={`/campaign/${runningCampaigns[0].id}`}>
                Vezi detalii campanie
              </Link>
            </Button>
          ) : (
            <Button
              variant="link"
              className={clsx('text-black underline p-0 m-0', {
                'opacity-30 cursor-not-allowed pointer-events-none':
                  !runningCampaigns[0].isRunning || campaignState.buttonDisabled
              })}
            >
              <Link href={`/athletes/${id}/campaigns/${runningCampaigns[0].id}`}>Vezi detalii</Link>{' '}
              <ChevronRight className="inline h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
