'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { CampaignDream, CampaignHeader, CampaignProgress, CampaignObjective } from '@/components/campaign'

import { captureEvent } from '@/lib/posthog'
import { getCampaignState } from '@/util/campaign/campaign-utils'

import { Sheet, SheetContent } from '@/components/ui/sheet'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { CalendarIcon, CheckCircleIcon, ClockIcon, XCircleIcon } from 'lucide-react'
import type { SupportOption } from '@/components/support-flow/components/support-option-card'

import { SupportSelection } from '@/components/support-flow/steps/support-selection'
import type { CampaignProgressData } from '@/use-cases/campaign-payments'

export type AthleteInfo = {
  athleteName: string
  athleteId: string
  athleteSport: string
  athleteClub: string
  athleteAge: string
  athleteImageSrc: string
  athleteImageAlt: string
  objective: string
  dream: string
}

type HeroCampaignProps = {
  athlete: {
    campaign: any
    info: AthleteInfo
  }
  totalNeeded: number
  campaignProgressData: CampaignProgressData | null
  daysRemaining: number
}

export type SelectedAthlete = {
  athlete: AthleteInfo
  step: number
  selectedSupport?: {
    option: SupportOption | null
    amount: number
  }
  paymentMethod?: 'card' | 'paypal'
}

export const HeroCampaign: React.FC<HeroCampaignProps> = ({
  athlete,
  totalNeeded,
  campaignProgressData,
  daysRemaining
}) => {
  const { athleteName, athleteAge, athleteSport, dream, objective, athleteImageSrc } = athlete.info
  const [selectedAthlete, setSelectedAthlete] = useState<SelectedAthlete | null>(null)

  // Determine campaign state
  const campaignState = getCampaignState(campaignProgressData, daysRemaining)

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

  const onAthleteSelect = async (athlete: AthleteInfo) => {
    if (campaignState.buttonDisabled) return

    setSelectedAthlete({ athlete, step: 1 })

    await captureEvent('support_started', {
      actionType: 'click',
      component: 'support_flow',
      athleteName: athlete.athleteName,
      step: 1,
      description: 'User selected an athlete to support and can now see the payment options'
    })
  }

  const renderCampaignProgress = () => {
    if (!campaignProgressData) {
      return (
        <CampaignProgress
          progressPercentage={0}
          amountRaised={0}
          totalNeeded={totalNeeded}
          daysRemaining={daysRemaining}
          supporterCount={0}
          showNetAmount={true}
        />
      )
    }

    const { progressPercentage, amountRaised, netAmountForAthlete, supporterCount } = campaignProgressData

    return (
      <CampaignProgress
        progressPercentage={progressPercentage || 0}
        amountRaised={amountRaised || 0}
        totalNeeded={totalNeeded}
        netAmountForAthlete={netAmountForAthlete}
        daysRemaining={daysRemaining}
        supporterCount={supporterCount}
        showNetAmount={true}
      />
    )
  }

  // Campaign status banner/alert
  const renderCampaignStatusAlert = () => {
    if (campaignState.isActive) return null

    return (
      <Alert className={`mb-4 border-${campaignState.statusColor.replace('text-', '')}`}>
        {campaignState.isCompleted ? (
          <CheckCircleIcon className={`h-5 w-5 text-${campaignState.statusColor}`} />
        ) : (
          <ClockIcon className={`h-5 w-5 text-${campaignState.statusColor}`} />
        )}
        <AlertTitle className={`text-${campaignState.statusColor} font-semibold`}>
          {campaignState.isCompleted ? 'Campanie finalizată cu succes!' : 'Campanie încheiată!'}
        </AlertTitle>
        <AlertDescription className="mt-2 text-[16px]">{campaignState.statusMessage}</AlertDescription>
      </Alert>
    )
  }

  return (
    <>
      {renderCampaignStatusAlert()}

      <Card className="w-full border-0 shadow-md overflow-hidden">
        <CardContent className="p-0">
          <div className="grid grid-cols-1 m:grid-cols-2 gap-6">
            {/* Campaign status overlay for completed/expired campaigns */}
            {!campaignState.isActive && (
              <div className="absolute top-0 left-0 m-4 z-10">
                <div
                  className={`px-4 py-2 rounded-full bg-white shadow-md border-2 border-${campaignState.statusColor.replace('text-', '')}`}
                >
                  <span className={`text-${campaignState.statusColor} font-medium flex items-center`}>
                    {campaignState.isCompleted ? (
                      <>
                        <CheckCircleIcon className="h-4 w-4 mr-1" />
                        Obiectiv atins
                      </>
                    ) : (
                      <>
                        <XCircleIcon className="h-4 w-4 mr-1" />
                        Campanie încheiată
                      </>
                    )}
                  </span>
                </div>
              </div>
            )}

            {/* Left side - Athlete Image */}
            <div className="relative w-full h-[400px] m:h-full overflow-hidden">
              {/* Apply overlay filter for expired campaigns */}
              {campaignState.isExpired && (
                <div className="absolute inset-0 bg-gray-900 bg-opacity-50 z-10 flex flex-col items-center justify-center">
                  <XCircleIcon className="h-16 w-16 text-white mb-2" />
                  <p className="text-white text-xl font-semibold">Campanie încheiată</p>
                  <p className="text-white text-center max-w-xs">Timpul alocat campaniei s-a încheiat</p>
                </div>
              )}
              <Image
                src={athleteImageSrc}
                alt={athleteName}
                fill
                className={`object-cover ${campaignState.isExpired ? 'filter grayscale' : ''}`}
                priority
              />
            </div>

            {/* Right side - Athlete Info */}
            <div className="p-6 flex flex-col justify-center">
              <div className="space-y-6">
                <CampaignHeader name={athleteName} age={athleteAge} sport={athleteSport} />
                <CampaignDream dream={dream} />
                <hr />

                {/* Objective section */}
                <div className="mb-10">
                  <CampaignObjective objective={objective} />
                </div>

                {renderCampaignProgress()}

                {/* Conditional button rendering based on campaign state */}
                {campaignState.isCompleted ? (
                  <p className="text-center p-3 border-2 border-green-600 text-green-600 rounded-md">
                    Obiectiv atins! Mulțumim tuturor susținătorilor!
                  </p>
                ) : campaignState.isExpired ? (
                  <p className="text-center p-3 border-2 border-red-600 text-red-600 rounded-md">
                    Campanie încheiată. Obiectiv neatins.
                  </p>
                ) : (
                  <Button
                    disabled={campaignState.buttonDisabled}
                    className="w-full bg-primaryOrange text-white rounded-lg hover:bg-orange-700 transition-colors font-medium"
                    onClick={() => onAthleteSelect(athlete)}
                  >
                    Susține acum
                  </Button>
                )}

                {/* Campaign timing info */}
                {!campaignState.isActive && (
                  <div className="flex items-center justify-center text-gray-500 text-sm mt-2">
                    {campaignState.isCompleted && (
                      <>
                        <CalendarIcon className="h-4 w-4 mr-1" />
                        <p>Obiectiv atins în avans</p>
                      </>
                    )}
                  </div>
                )}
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
