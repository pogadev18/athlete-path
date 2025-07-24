'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { CampaignProgress, CampaignObjective } from '@/components/campaign'

import { captureEvent } from '@/lib/posthog'
import { getCampaignState } from '@/util/campaign/campaign-utils'

import { Sheet, SheetContent } from '@/components/ui/sheet'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { CalendarIcon, CheckCircleIcon, ClockIcon, XCircleIcon } from 'lucide-react'
import type { SupportOption } from '@/components/support-flow/components/support-option-card'

import { SupportSelection } from '@/components/support-flow/steps/support-selection'
import { DonorInformation } from '@/components/support-flow/steps/donor-information'
import { CheckoutConfirmation } from '@/components/support-flow/steps/checkout-confirmation'
import type { CampaignProgressData } from '@/use-cases/campaign-payments'
import type { Campaing } from '@/util/campaign/campaign-utils'

export type AthleteInfo = {
  athleteName: string
  athleteId: string
  athleteSport: string
  athleteClub: string
  athleteAge: string
  athleteImageSrc: string
  athleteImageAlt: string
  objective: string
  title: string
  dream: string
} & Campaing

type HeroCampaignProps = {
  campaign: AthleteInfo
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
  donorInfo?: {
    donorDisplayName?: string
    isAnonymous: boolean
    supportMessage?: string
  }
  paymentMethod?: 'card' | 'paypal'
}

export const HeroCampaign: React.FC<HeroCampaignProps> = ({
  campaign,
  totalNeeded,
  campaignProgressData,
  daysRemaining
}) => {
  const { title } = campaign
  const [selectedAthlete, setSelectedAthlete] = useState<SelectedAthlete | null>(null)

  // Determine campaign state
  let campaignState = getCampaignState(campaignProgressData, daysRemaining)
  
  // Override with database status if available (more reliable than calculated state)
  if (campaign.status) {
    switch (campaign.status) {
      case 'completed':
        campaignState = {
          state: 'completed',
          isActive: false,
          isCompleted: true,
          isExpired: false,
          buttonDisabled: true,
          statusMessage: 'Obiectiv atins! Mulțumim tuturor susținătorilor!',
          statusColor: 'green-600'
        }
        break
      case 'expired':
        campaignState = {
          state: 'expired',
          isActive: false,
          isCompleted: false,
          isExpired: true,
          buttonDisabled: true,
          statusMessage: 'Perioada de finanțare s-a încheiat',
          statusColor: 'red-600'
        }
        break
      case 'active':
        // Keep calculated state for active campaigns to show progress
        break
    }
  }

  const renderContent = () => {
    if (!selectedAthlete) return null

    switch (selectedAthlete.step) {
      case 1:
        return (
          <SupportSelection
            campaign={selectedAthlete.athlete} // this has all the campaign info
            onBack={() => setSelectedAthlete(null)}
            onContinue={(option, amount) =>
              setSelectedAthlete((prev) => (prev ? { ...prev, step: 2, selectedSupport: { option, amount } } : null))
            }
          />
        )
      case 2:
        return (
          <DonorInformation
            campaign={selectedAthlete.athlete}
            amount={selectedAthlete.selectedSupport?.amount || 0}
            onBack={() => setSelectedAthlete((prev) => (prev ? { ...prev, step: 1 } : null))}
            onContinue={(donorInfo) =>
              setSelectedAthlete((prev) => (prev ? { ...prev, step: 3, donorInfo } : null))
            }
          />
        )
      case 3:
        if (selectedAthlete.selectedSupport && selectedAthlete.donorInfo) {
          return (
            <CheckoutConfirmation
              campaign={selectedAthlete.athlete}
              selectedSupport={selectedAthlete.selectedSupport}
              donorInfo={selectedAthlete.donorInfo}
              onBack={() => setSelectedAthlete((prev) => (prev ? { ...prev, step: 2 } : null))}
            />
          )
        }
        return null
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
          averageAmountCents={0}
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
        averageAmountCents={campaignProgressData.averageAmountCents}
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
          <div className="grid grid-cols-1">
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

            {/* Right side - Athlete Info */}
            <div className="p-6 flex flex-col justify-center">
              <div className="space-y-6">
                {renderCampaignProgress()}

                {/* Campaign completion stats */}
                {(campaignState.isCompleted || campaignState.isExpired) && campaignProgressData && (
                  <div className="space-y-3">
                    {/* Stats summary */}
                    <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">
                          {Math.round(campaignProgressData.progressPercentage)}%
                        </div>
                        <div className="text-sm text-gray-600">Obiectiv atins</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-900">{campaignProgressData.supporterCount}</div>
                        <div className="text-sm text-gray-600">Susținători</div>
                      </div>
                    </div>
                    
                    {/* Final amount raised */}
                    <div className="text-center p-3 bg-gray-100 rounded-md">
                      <div className="text-lg font-semibold text-gray-900">
                        {campaignProgressData.amountRaised.toFixed(2)} EUR strânși
                      </div>
                      <div className="text-sm text-gray-600">
                        din {totalNeeded} EUR necesari
                      </div>
                    </div>
                  </div>
                )}

                {/* Conditional button rendering based on campaign state */}
                {campaignState.isCompleted ? (
                  <p className="text-center p-3 border-2 border-green-600 text-green-600 rounded-md">
                    Obiectiv atins! Mulțumim tuturor susținătorilor!
                  </p>
                ) : campaignState.isExpired ? (
                  <p className="text-center p-3 border-2 border-red-600 text-red-600 rounded-md">
                    Perioada de finanțare s-a încheiat
                  </p>
                ) : (
                  <Button
                    disabled={campaignState.buttonDisabled}
                    className=" bg-primaryOrange text-white rounded-lg hover:bg-orange-700 transition-colors font-medium"
                    onClick={() => onAthleteSelect(campaign)}
                  >
                    Susține acum
                  </Button>
                )}

                {/* Campaign timing info */}
                {!campaignState.isActive && (
                  <div className="flex items-center justify-center text-gray-500 text-sm mt-2">
                    <CalendarIcon className="h-4 w-4 mr-1" />
                    {campaignState.isCompleted ? (
                      <p>
                        Finalizată în {campaign.completedAt ? 
                          new Date(campaign.completedAt).toLocaleDateString('ro-RO', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          }) : 
                          'data necunoscută'
                        }
                      </p>
                    ) : (
                      <p>
                        Expirată la {new Date(campaign.endDate).toLocaleDateString('ro-RO', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </p>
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
