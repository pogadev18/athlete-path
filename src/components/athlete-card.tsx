import React, { FC } from 'react'
import { User, ChevronRight } from 'lucide-react'
import { Button } from './ui/button'

import type { Athlete } from '@/app/(landing)/_sections/support-flow/steps/athletes-grid'

type AthleteCardProps = {
  onSelect: () => void
} & Athlete

export const AthleteCard: FC<AthleteCardProps> = ({
  name,
  age,
  sport,
  specialty = null,
  dream,
  objective,
  needs,
  amountRaised,
  buttonText,
  onSelect
}) => {
  const totalNeeded = needs.reduce((sum, need) => sum + need.amount, 0)
  const progressPercentage = Math.min((amountRaised / totalNeeded) * 100, 100)

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      {/* Image placeholder */}
      <div className="relative h-0 pb-[66.67%] overflow-hidden">
        <User className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 text-gray-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Header */}
        <div className="mb-4">
          <p className="font-semibold">
            {name} <span className="">| {age} ani</span>
          </p>
          <div className="text-orange-700 font-medium mt-1">
            {sport}
            {specialty && <span> • {specialty}</span>}
          </div>
        </div>

        {/* Dream Quote */}
        <blockquote className="italic mb-4">"{dream}"</blockquote>

        {/* Divider */}
        <div className="border-t border-gray-300 my-4"></div>

        {/* Objective */}
        <div className="mb-4">
          <div className="text-sm font-bold mb-1">Obiectiv</div>
          <p className="font-medium">{objective}</p>
        </div>

        {/* Needs */}
        <div className="space-y-2 mb-6">
          {needs.map((need, index) => (
            <div key={index} className="flex items-center text-sm">
              <span className="text-orange-700">
                <ChevronRight />
              </span>
              <div className="flex justify-between w-full">
                <span className="font-medium">{need.title}</span>
                <span className="font-medium">{need.amount} €</span>
              </div>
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
            <span>{amountRaised.toLocaleString()} € strânși</span>
            <span className="whitespace-nowrap">din {totalNeeded.toLocaleString()} €</span>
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
  )
}
