import React, { FC } from 'react'
import { Dot } from 'lucide-react'
import Image from 'next/image'
import { Button } from './ui/button'
import clsx from 'clsx'

import type { Athlete } from '@/app/(landing)/_sections/support-flow/steps/athletes-grid'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { CampaingProgress } from './campaign/campaing-progress'
import { CampaignObjective } from './campaign/campaign-objective'

type AthleteCardProps = {
  className?: string
  onSelect: () => void
} & Athlete

export const AthleteCard: FC<AthleteCardProps> = ({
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
  amountRaised,
  buttonText,
  camapaignRunning,
  campaignId,
  onSelect
}) => {
  const totalNeeded = needs.reduce((sum, need) => sum + need.amount, 0)
  const progressPercentage = Math.min((amountRaised / totalNeeded) * 100, 100)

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
            <h3 className="text-lg s:text-xl l:text-2xl mb-2">
              {name} <span className="">| {age} ani</span>
            </h3>
            <p className="text-orange-700 mt-1 text-sm s:text-base">
              {sport}
              {specialty && <span> • {specialty}</span>}
            </p>
          </div>

          {/* Dream Quote */}
          <blockquote className="italic mb-4 text-sm s:text-base">"{dream}"</blockquote>

          {/* Divider */}
          <div className="border-t border-gray-300 my-4"></div>

          {/* Objective */}
          <CampaignObjective objective={objective} />

          {/* Needs */}
          <div className="space-y-2 mb-6">
            {needs.map((need, index) => (
              <div key={index} className="text-[18px] flex text-left">
                <span className="text-orange-700">
                  <Dot />
                </span>
                <p className="flex justify-between w-full">
                  <span>{need.title}</span>
                  <span>{need.amount}€</span>
                </p>
              </div>
            ))}
          </div>

          {/* Progress Section */}
          <CampaingProgress
            amountRaised={amountRaised}
            progressPercentage={progressPercentage}
            totalNeeded={totalNeeded}
          />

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
