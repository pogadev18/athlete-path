import React, { FC } from 'react'
import { User, ChevronRight } from 'lucide-react'
import { Button } from './ui/button'
import Image from 'next/image'

import type { Athlete } from '@/app/(landing)/_sections/athletes'

type AthleteCardProps = Athlete

export const AthleteCard: FC<AthleteCardProps> = ({
  name,
  imageSrc,
  imageAlt,
  age,
  sport,
  specialty = null,
  dream,
  objective,
  needs,
  progress,
  buttonText
}) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden">
    {/* Image placeholder */}
    <div className="relative h-0 pb-[66.67%] overflow-hidden">
      <Image
        src={imageSrc}
        width={400}
        height={300}
        alt={imageAlt}
        className="absolute inset-0 w-full h-full object-cover object-center hover:scale-105 transition-transform"
      />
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

      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm mb-1">
          <span>Progres</span>
          <span className="text-orange-700">{progress}%</span>
        </div>
        <div className="h-2 bg-gray-300 rounded-full">
          <div
            className="h-full bg-orange-700 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Button */}
      <Button className="w-full bg-primary text-white rounded-lg hover:bg-orange-600 transition-colors font-medium">
        {buttonText}
      </Button>
    </div>
  </div>
)
