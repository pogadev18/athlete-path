import React, { FC } from 'react'
import { Dot } from 'lucide-react'
import Image from 'next/image'
import { Button } from './ui/button'

import type { Athlete } from '@/app/(landing)/_sections/support-flow/steps/athletes-grid'
import { cn } from '@/lib/utils'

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
  onSelect
}) => {
  const totalNeeded = needs.reduce((sum, need) => sum + need.amount, 0)
  const progressPercentage = Math.min((amountRaised / totalNeeded) * 100, 100)

  return (
    <div className={cn('bg-white rounded-xl shadow-md overflow-hidden w-full mb-8', className)}>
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
          <div className="mb-10">
            <p className="mb-1 border rounded-md inline-block text-sm px-2 py-1 bg-orange-100">Obiectiv</p>
            <p className="font-medium">{objective}</p>
          </div>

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
          <div className="bg-orange-50/50 rounded-lg p-3 sm:p-4 text-sm mb-6">
            <div className="flex justify-between mb-2">
              <p>Progres</p>
              <span className="text-orange-700">{progressPercentage.toFixed(0)}%</span>
            </div>
            <div className="h-2 bg-gray-300 rounded-full mb-2">
              <div
                className="h-full bg-orange-700 rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <div className="flex justify-between text-sm">
              <span>{amountRaised.toLocaleString()}€ strânși</span>
              <span className="whitespace-nowrap">din {totalNeeded.toLocaleString()}€</span>
            </div>
          </div>

          {/* Button */}
          <Button
            onClick={onSelect}
            className="w-full bg-primary text-white rounded-lg hover:bg-orange-600 transition-colors font-medium"
          >
            {buttonText}
          </Button>
        </div>
      </div>
    </div>
  )
}
