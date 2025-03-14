import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { CampaingProgress } from '@/components/campaign/campaing-progress'
import { CampaignObjective } from '@/components/campaign/campaign-objective'

interface HeroCampaignProps {
  athleteName: string
  age: number | string
  sport: string
  club: string
  objective: string
  image: string
  progressPercentage: number
  amountRaised: number
  targetAmount: number
  supporters: number
  daysRemaining: number
  currency?: string
}

export const HeroCampaign: React.FC<HeroCampaignProps> = ({
  athleteName,
  age,
  sport,
  club,
  objective,
  image,
  amountRaised,
  progressPercentage,
  targetAmount,
  supporters,
  daysRemaining
}) => {
  return (
    <Card className="w-full border-0 shadow-md overflow-hidden">
      <CardContent className="p-0">
        <div className="grid grid-cols-1 m:grid-cols-2 gap-6">
          {/* Left side - Athlete Image */}
          <div className="relative w-full h-[400px] m:h-[500px] overflow-hidden">
            <Image src={image} alt={athleteName} fill className="object-cover" priority />
          </div>

          {/* Right side - Athlete Info */}
          <div className="p-6 flex flex-col justify-center">
            <div className="space-y-6">
              {/* Athlete name, age and sport */}
              <div>
                <h3 className="text-2xl mb-2">
                  {athleteName} | {age} ani
                </h3>
                <p>
                  <span className="font-bold">Sport:</span> {sport}
                </p>
                <p>
                  <span className="font-bold">Club:</span> {club}
                </p>
              </div>

              <div className="mb-10">
                <CampaignObjective objective={objective} />
              </div>

              {/* Progress section */}
              <CampaingProgress
                amountRaised={amountRaised}
                progressPercentage={progressPercentage}
                totalNeeded={targetAmount}
              />

              {/* Stats row */}
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <p className="font-bold">{supporters}</p>
                  <p>susținători</p>
                </div>
                <div className="flex items-center gap-2">
                  <p className="font-bold">{daysRemaining}</p>
                  <p>zile rămase</p>
                </div>
              </div>

              {/* CTA Button */}
              <Button
                className={' w-full bg-primary text-white rounded-lg hover:bg-orange-600 transition-colors font-medium'}
              >
                Susține acum
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
