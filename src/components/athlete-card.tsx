import React, { FC } from 'react'
import Image from 'next/image'
import { Button } from './ui/button'
import clsx from 'clsx'

import type { Athlete } from './support-flow/steps/athletes-grid'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { CampaignHeader, CampaignDream, CampaignObjective, CampaignNeeds, CampaignProgressWithData } from './campaign'
import { cachedCampaignProgress } from '@/components/campaign/actions'

type AthleteCardProps = {
  className?: string
} & Athlete

export const AthleteCard: FC<AthleteCardProps> = async ({
  className,
  name,
  age,
  sport,
  specialty = null,
  dream,
  imageSrc,
  imageAlt,
  objective,
  needs,
  buttonText,
  camapaignRunning,
  campaignId
}) => {
  const totalNeeded = needs.reduce((sum, need) => sum + need.amount, 0)
  const campaignProgressFromDB = await cachedCampaignProgress({
    campaignId: campaignId,
    totalNeeded
  })

  const campaignProgressData = campaignProgressFromDB[0]

  return (
    <div className={cn('bg-white rounded-xl shadow-md overflow-hidden w-full mb-8 max-w-5xl mx-auto', className)}>
      <div className="flex flex-col s:flex-col m:flex-row">
        {/* Image */}
        <div className="relative w-full m:w-2/5 aspect-square m:aspect-[4/5]">
          <Image src={imageSrc} alt={imageAlt} fill className="object-cover" />
        </div>

        {/* Content */}
        <div className="p-4 s:p-6 w-full m:w-3/5">
          {/* Header */}
          <div className="mb-4">
            <CampaignHeader name={name} age={age} sport={sport} specialty={specialty} />
          </div>

          {/* Dream Quote */}
          <CampaignDream dream={dream} />

          {/* Divider */}
          <div className="border-t border-gray-300 my-4"></div>

          {/* Objective */}
          <CampaignObjective objective={objective} />

          {/* Needs */}
          <div className="space-y-2 mb-6">
            <CampaignNeeds needs={needs} />
          </div>

          {/* Progress Section */}
          <CampaignProgressWithData campaignProgressData={campaignProgressData} totalNeeded={totalNeeded} />

          {/* Button */}
          <Button
            asChild
            // onClick={onSelect}
            className={clsx(
              '2s:w-1/2 w-full bg-primary text-white rounded-lg hover:bg-orange-600 transition-colors font-medium',
              {
                'opacity-30 cursor-not-allowed pointer-events-none': !camapaignRunning
              }
            )}
          >
            <Link href={`/campaign/${campaignId}`}>{buttonText}</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
