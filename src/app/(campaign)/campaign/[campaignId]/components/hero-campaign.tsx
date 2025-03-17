import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { CampaingProgress } from '@/components/campaign/campaing-progress'
import { CampaignObjective } from '@/components/campaign/campaign-objective'
import { CampaignDream, CampaignHeader, CampaignStats } from '@/components/campaign'

interface HeroCampaignProps {
  athleteName: string
  age: number | string
  sport: string
  objective: string
  image: string
  progressPercentage: number
  amountRaised: number
  targetAmount: number
  supporters: number
  daysRemaining: number
  currency?: string
  dream: string
}

export const HeroCampaign: React.FC<HeroCampaignProps> = ({
  athleteName,
  age,
  sport,
  objective,
  image,
  amountRaised,
  progressPercentage,
  dream,
  targetAmount,
  supporters,
  daysRemaining
}) => {
  return (
    <Card className="w-full border-0 shadow-md overflow-hidden">
      <CardContent className="p-0">
        <div className="grid grid-cols-1 m:grid-cols-2 gap-6">
          {/* Left side - Athlete Image */}
          <div className="relative w-full h-[400px] m:h-full overflow-hidden">
            <Image src={image} alt={athleteName} fill className="object-cover" priority />
          </div>

          {/* Right side - Athlete Info */}
          <div className="p-6 flex flex-col justify-center">
            <div className="space-y-6">
              <CampaignHeader name={athleteName} age={age} sport={sport} />
              <CampaignDream dream={dream} />
              <hr />

              {/* Objective section */}
              <div className="mb-10">
                <CampaignObjective objective={objective} />
              </div>

              <CampaingProgress
                amountRaised={amountRaised}
                progressPercentage={progressPercentage}
                totalNeeded={targetAmount}
              />

              <CampaignStats supporters={supporters} daysRemaining={daysRemaining} />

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
