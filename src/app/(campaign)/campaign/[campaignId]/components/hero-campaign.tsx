'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useCampaignProgress } from '@/hooks/use-campaign-progress'
import {
  CampaignDream,
  CampaignHeader,
  CampaignStats,
  CampaignProgress,
  CampaignProgressBarLoader,
  CampaignObjective
} from '@/components/campaign'
import type { Athlete } from '@/components/support-flow/steps/athletes-grid'

import { captureEvent } from '@/lib/posthog'

import { Sheet, SheetContent } from '@/components/ui/sheet'
import type { SupportOption } from '@/components/support-flow/components/support-option-card'

import { SupportSelection } from '@/components/support-flow/steps/support-selection'

type HeroCampaignProps = {
  athlete: Athlete
  totalNeeded: number
}

export type SelectedAthlete = {
  athlete: Athlete
  step: number
  selectedSupport?: {
    option: SupportOption | null
    amount: number
  }
  paymentMethod?: 'card' | 'paypal'
}

export const HeroCampaign: React.FC<HeroCampaignProps> = ({ athlete, totalNeeded }) => {
  const { name, age, sport, dream, objective, imageSrc } = athlete
  const [selectedAthlete, setSelectedAthlete] = useState<SelectedAthlete | null>(null)

  const { data, isLoading, error } = useCampaignProgress(athlete.campaignId, totalNeeded, {
    enabled: athlete.camapaignRunning,
    staleTime: 60000,
    refetchInterval: 300000
  })

  const renderContent = () => {
    if (!selectedAthlete) return null

    switch (selectedAthlete.step) {
      case 1:
        return (
          <SupportSelection
            athlete={selectedAthlete.athlete}
            onBack={() => setSelectedAthlete(null)}
            onContinue={(option, amount) =>
              setSelectedAthlete((prev) => (prev ? { ...prev, step: 2, selectedSupport: { option, amount } } : null))
            }
          />
        )
    }
  }

  const onAthleteSelect = async (athlete: Athlete) => {
    setSelectedAthlete({ athlete, step: 1 })

    await captureEvent('support_started', {
      actionType: 'click',
      component: 'support_flow',
      athleteName: athlete.name,
      step: 1,
      description: 'User selected an athlete to support and can now see the payment options'
    })
  }

  const renderCampaignProgress = () => {
    if (isLoading && !data) {
      return <CampaignProgressBarLoader />
    }

    if (!data || error) {
      return (
        <CampaignProgress
          progressPercentage={0}
          amountRaised={0}
          totalNeeded={totalNeeded}
          daysRemaining={12}
          showNetAmount={true}
        />
      )
    }

    return (
      <CampaignProgress
        progressPercentage={data.progressPercentage || 0}
        amountRaised={data.amountRaised || 0}
        totalNeeded={totalNeeded}
        netAmountForAthlete={data.netAmountForAthlete}
        supporterCount={data.supporterCount}
        daysRemaining={12}
        showNetAmount={true}
      />
    )
  }

  return (
    <>
      <Card className="w-full border-0 shadow-md overflow-hidden">
        <CardContent className="p-0">
          <div className="grid grid-cols-1 m:grid-cols-2 gap-6">
            {/* Left side - Athlete Image */}
            <div className="relative w-full h-[400px] m:h-full overflow-hidden">
              <Image src={imageSrc} alt={name} fill className="object-cover" priority />
            </div>

            {/* Right side - Athlete Info */}
            <div className="p-6 flex flex-col justify-center">
              <div className="space-y-6">
                <CampaignHeader name={name} age={age} sport={sport} />
                <CampaignDream dream={dream} />
                <hr />

                {/* Objective section */}
                <div className="mb-10">
                  <CampaignObjective objective={objective} />
                </div>

                {renderCampaignProgress()}

                <CampaignStats supporters={data?.supporterCount || 0} daysRemaining={12} />

                <Button
                  className={
                    ' w-full bg-primary text-white rounded-lg hover:bg-orange-600 transition-colors font-medium'
                  }
                  onClick={() => onAthleteSelect(athlete)}
                >
                  Susține acum
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      <Sheet
        modal
        open={!!selectedAthlete}
        onOpenChange={(open) => {
          if (!open) setSelectedAthlete(null)
        }}
      >
        <SheetContent
          side="left"
          className="h-[100dvh] overflow-y-auto m:h-[100vh] w-[90%] m:max-w-3xl m:mx-auto py-0 pt-5 m:pt-10"
        >
          {renderContent()}
        </SheetContent>
      </Sheet>
    </>
  )
}
