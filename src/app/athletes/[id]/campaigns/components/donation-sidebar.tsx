'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Heart, User, Clock, Info, Handshake } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { ro } from 'date-fns/locale'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

import type { AthleteInfo, SelectedAthlete } from './hero-campaign'
import type { CampaignProgressData } from '@/use-cases/campaign-payments'
import { getCampaignState } from '@/util/campaign/campaign-utils'
import { captureEvent } from '@/lib/posthog'
import { CampaignDetailsModal } from './campaign-details-modal'
import { ShareModal } from './share-modal'
import { getPartnerByCostTitle } from '@/lib/specialists'

import { Sheet, SheetContent } from '@/components/ui/sheet'
import { SupportSelection } from '@/components/support-flow/steps/support-selection'
import { DonorInformation } from '@/components/support-flow/steps/donor-information'
import { CheckoutConfirmation } from '@/components/support-flow/steps/checkout-confirmation'

type DonationSidebarProps = {
  campaign: AthleteInfo & {
    needs: Array<{ title: string; amount: number }>
    createdAt: string
    endDate: string
  }
  totalNeeded: number
  campaignProgressData: CampaignProgressData | null
  daysRemaining: number
  countdownInfo?: {
    days: number
    hours: number
    totalHours: number
    formattedMessage: string
  } | null
  supporters: Array<{
    id: number
    displayName: string
    amountCents: number
    message: string | null
    paidAt: Date
  }>
}

export const DonationSidebar: React.FC<DonationSidebarProps> = ({
  campaign,
  totalNeeded,
  campaignProgressData,
  daysRemaining,
  countdownInfo,
  supporters
}) => {
  const [selectedAthlete, setSelectedAthlete] = useState<SelectedAthlete | null>(null)
  const [showAllSupporters, setShowAllSupporters] = useState(false)

  // Determine campaign state
  let campaignState = getCampaignState(campaignProgressData, daysRemaining)

  // Override with database status if available
  if (campaign.status) {
    switch (campaign.status) {
      case 'completed':
        campaignState = {
          state: 'completed',
          isActive: false,
          isCompleted: true,
          isExpired: false,
          buttonDisabled: true,
          statusMessage: 'Obiectiv atins!',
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
          statusMessage: 'Campanie încheiată',
          statusColor: 'red-600'
        }
        break
      case 'approved':
        if (!campaign.isRunning && countdownInfo) {
          // Check if the countdown shows the campaign has already started
          // This handles cases where the cron job hasn't run yet due to timing issues
          if (countdownInfo.formattedMessage === 'Campania a început') {
            // Campaign should be active - allow donations
            campaignState = {
              state: 'active',
              isActive: true,
              isCompleted: false,
              isExpired: false,
              buttonDisabled: false,
              statusMessage: 'Campania este activă',
              statusColor: 'green-600'
            }
          } else {
            // Campaign is still upcoming
            campaignState = {
              state: 'upcoming' as any,
              isActive: false,
              isCompleted: false,
              isExpired: false,
              buttonDisabled: true,
              statusMessage: countdownInfo.formattedMessage,
              statusColor: 'blue-600'
            }
          }
        }
        break
    }
  }

  const renderContent = () => {
    if (!selectedAthlete) return null

    switch (selectedAthlete.step) {
      case 1:
        return (
          <SupportSelection
            campaign={selectedAthlete.athlete}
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
            onContinue={(donorInfo) => setSelectedAthlete((prev) => (prev ? { ...prev, step: 3, donorInfo } : null))}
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
      component: 'donation_sidebar',
      athleteName: athlete.athleteName,
      step: 1,
      description: 'User selected an athlete to support from sidebar'
    })
  }

  const formatTimeAgo = (date: Date) => {
    return formatDistanceToNow(date, { addSuffix: true, locale: ro })
  }

  const formatAmount = (amountCents: number) => {
    return `${(amountCents / 100).toFixed(0)} EUR`
  }

  const numberOfDonations = supporters.length
  const displayedSupporters = supporters.slice(0, 3)
  const hasMoreSupporters = supporters.length > 3

  // Check if campaign has any partner services
  const hasPartners = campaign.needs.some((need) => getPartnerByCostTitle(need.title) !== undefined)

  return (
    <>
      <Card className="h-fit flex flex-col">
        <CardHeader className="pb-4">
          {/* Only show fundraising stats for active, completed, or expired campaigns */}
          {campaignState.state !== 'upcoming' && (
            <>
              {/* Amount raised display */}
              <div className="text-center space-y-1 mb-5">
                <h3 className="text-primaryOrange font-bold">
                  {campaignProgressData ? `${Math.round(campaignProgressData.netAmountForAthlete)} EUR` : '0 EUR'}
                </h3>
                <p>strânși din {Math.round(totalNeeded)} EUR</p>

                {/* Progress percentage */}
                {campaignProgressData && (
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-primaryOrange h-2 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(campaignProgressData.progressPercentage, 100)}%` }}
                    ></div>
                  </div>
                )}

                {/* Campaign stats */}
                <div className="space-y-2 pt-2">
                  <p className="text-sm flex justify-between">
                    <span>
                      <span className="font-bold">{numberOfDonations}</span>&nbsp;
                      {Number(numberOfDonations) === 1 ? 'susținere' : 'susțineri'}
                    </span>
                    <span>{daysRemaining > 0 ? `${daysRemaining} zile rămase` : 'Campanie încheiată'}</span>
                  </p>

                  {/* Average donation and info button */}
                  <div className="flex justify-between items-center text-sm">
                    <p className="text-sm">
                      Susținere medie:{' '}
                      <span className="font-bold">
                        {campaignProgressData?.averageAmountCents
                          ? `${Math.round(campaignProgressData.averageAmountCents / 100)} EUR`
                          : '0 EUR'}
                      </span>
                    </p>
                    <CampaignDetailsModal
                      campaign={campaign}
                      totalNeeded={totalNeeded}
                      campaignProgressData={campaignProgressData}
                      daysRemaining={daysRemaining}
                    >
                      <button className="flex items-center gap-1 text-primaryOrange hover:text-orange-700 transition-colors text-xs font-medium">
                        <Info className="h-3 w-3" />
                        Detalii
                      </button>
                    </CampaignDetailsModal>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Support button */}
          <div>
            {campaignState.isCompleted ? (
              <div className="text-center p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
                Obiectiv atins! Mulțumim susținătorilor!
              </div>
            ) : campaignState.isExpired ? (
              <div className="text-center p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                Campanie încheiată
              </div>
            ) : campaignState.state === 'upcoming' ? (
              <div className="space-y-4">
                {/* Enhanced upcoming campaign info */}
                <div className="text-center p-4 border-green-200 bg-green-50 rounded-lg">
                  <div className="flex items-center justify-center mb-3">
                    <Clock className="h-5 w-5 mr-2" />
                    <span className="font-semibold text-lg">Campania va începe în curând</span>
                  </div>
                  <p className="text-sm mb-3 font-medium">{campaignState.statusMessage}</p>

                  {/* Campaign target info */}
                  <div className="mb-3 p-3 border-green-200 bg-green-50 rounded-md">
                    <p className="text-sm font-medium mb-1">Obiectiv campanie:</p>
                    <p className="text-xl font-bold ">{Math.round(totalNeeded)} EUR</p>
                  </div>

                  <p className="text-sm mb-3">Susținerea va fi disponibilă când campania devine activă.</p>

                  {/* Details button */}
                  <CampaignDetailsModal
                    campaign={campaign}
                    totalNeeded={totalNeeded}
                    campaignProgressData={campaignProgressData}
                    daysRemaining={daysRemaining}
                  >
                    <Button variant="outline" size="sm" className="border-green-200 bg-green-50">
                      <Info className="h-4 w-4 mr-2" />
                      Vezi detaliile campaniei
                    </Button>
                  </CampaignDetailsModal>
                </div>
                <Button
                  className="w-full font-medium py-2 bg-gray-100 text-gray-500 cursor-not-allowed"
                  disabled={true}
                >
                  Susținerea nu este încă disponibilă
                </Button>
              </div>
            ) : (
              <Button
                className="w-full font-medium py-2 bg-primaryOrange hover:bg-orange-700 text-white"
                onClick={() => onAthleteSelect(campaign)}
                disabled={campaignState.buttonDisabled}
              >
                Susține acum
              </Button>
            )}
          </div>
          <div>
            {/* Share button */}
            <ShareModal
              campaignUrl={`${typeof window !== 'undefined' ? window.location.origin : 'https://athletepath.pro'}/athletes/${campaign.athleteId}/campaigns/${campaign.id}`}
              campaignTitle={campaign.title}
              athleteName={campaign.athleteName}
            >
              <Button className="w-full mb-5" variant="secondary">
                Share
              </Button>
            </ShareModal>
          </div>

          {/* Partnership Banner */}
          {hasPartners && (
            <div className="p-3 bg-orange-50 border border-primaryOrange rounded-md">
              <div className="text-center">
                <p className="text-sm font-medium flex">
                  <Handshake /> Această campanie este în colaborare cu parteneri oficiali.
                </p>
                <CampaignDetailsModal
                  campaign={campaign}
                  totalNeeded={totalNeeded}
                  campaignProgressData={campaignProgressData}
                  daysRemaining={daysRemaining}
                >
                  <button className="text-xs text-primaryOrange hover:text-orange-700 font-medium mt-1 underline">
                    Vezi detalii
                  </button>
                </CampaignDetailsModal>
              </div>
            </div>
          )}
        </CardHeader>

        <CardContent className="pt-0 flex-1 overflow-hidden">
          {/* Recent activity */}
          {supporters.length > 0 && (
            <div className="space-y-3">
              <p className="flex items-center gap-2 font-medium">Activitate recentă</p>

              <div className="space-y-3">
                {displayedSupporters.map((supporter) => (
                  <div key={supporter.id} className="border-b border-gray-100 pb-3 last:border-b-0">
                    <div className="flex items-start gap-3">
                      {/* Avatar */}
                      <div className="flex-shrink-0 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="h-4 w-4 text-gray-500" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-900">{supporter.displayName}</span>
                          <Badge variant="secondary" className="text-xs">
                            {formatAmount(supporter.amountCents)}
                          </Badge>
                        </div>

                        {/* Support message */}
                        {supporter.message && (
                          <p className="text-xs text-gray-600 mt-1 line-clamp-2">"{supporter.message}"</p>
                        )}

                        {/* Timestamp */}
                        <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                          <Clock className="h-3 w-3" />
                          {formatTimeAgo(supporter.paidAt)}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* View all supporters button */}
              {hasMoreSupporters && (
                <div className="text-center pt-2 border-t border-gray-100 mt-3">
                  <Dialog>
                    <DialogTrigger asChild>
                      <button className="text-sm text-primaryOrange hover:text-orange-700 font-medium py-2">
                        Vezi toate susținerile ({supporters.length})
                      </button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden">
                      <DialogHeader>
                        <DialogTitle>Toate susținerile ({supporters.length})</DialogTitle>
                      </DialogHeader>
                      <div className="overflow-y-auto max-h-[60vh] space-y-3">
                        {supporters.map((supporter) => (
                          <div key={supporter.id} className="border-b border-gray-100 pb-3 last:border-b-0">
                            <div className="flex items-start gap-3">
                              {/* Avatar */}
                              <div className="flex-shrink-0 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                                <User className="h-4 w-4 text-gray-500" />
                              </div>

                              {/* Content */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                  <span className="text-sm font-medium text-gray-900">{supporter.displayName}</span>
                                  <Badge variant="secondary" className="text-xs">
                                    {formatAmount(supporter.amountCents)}
                                  </Badge>
                                </div>

                                {/* Support message */}
                                {supporter.message && (
                                  <p className="text-xs text-gray-600 mt-1">"{supporter.message}"</p>
                                )}

                                {/* Timestamp */}
                                <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                                  <Clock className="h-3 w-3" />
                                  {formatTimeAgo(supporter.paidAt)}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              )}
            </div>
          )}

          {/* Empty state */}
          {supporters.length === 0 && (
            <div className="text-center py-8 ">
              {campaignState.state === 'upcoming' ? (
                <>
                  <Clock className="h-8 w-8 mx-auto mb-2 " />
                  <p>Activitatea va fi disponibilă după ce campania începe.</p>
                </>
              ) : (
                <>
                  <Heart className="h-8 w-8 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">Fii primul susținător!</p>
                </>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Support flow sheet */}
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
