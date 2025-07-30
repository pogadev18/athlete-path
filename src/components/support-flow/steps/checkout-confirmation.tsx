'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AthleteAvatarProfile } from '../components/athlete-avatar-profile'
import { CheckoutCampaignButton } from '@/components/stripe/campaign-button/checkout-campaign-button'
import { ArrowLeft, CreditCard, User, MessageCircle, Heart } from 'lucide-react'
import { getPriceIdForAmount } from '@/util/stripe/price-id-utilities'
import type { AthleteInfo } from '@/app/athletes/[id]/campaigns/components/hero-campaign'
import type { SupportOption } from '../components/support-option-card'

type CheckoutConfirmationProps = {
  campaign: AthleteInfo
  selectedSupport: {
    option: SupportOption | null
    amount: number
  }
  donorInfo: {
    donorDisplayName?: string
    isAnonymous: boolean
    supportMessage?: string
  }
  onBack: () => void
}

export const CheckoutConfirmation: React.FC<CheckoutConfirmationProps> = ({
  campaign,
  selectedSupport,
  donorInfo,
  onBack
}) => {
  const { option, amount } = selectedSupport
  const { donorDisplayName, isAnonymous, supportMessage } = donorInfo

  // Get price ID for the selected amount
  const priceId = option?.priceId || getPriceIdForAmount(amount) || ''

  return (
    <div className="flex flex-col h-full">
      {/* Fixed Header */}
      <div className="sticky top-0 bg-white py-5 border-b">
        <button onClick={onBack} className="flex items-center hover:text-gray-800 mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Înapoi
        </button>

        {/* Athlete Mini Profile */}
        <AthleteAvatarProfile
          imageSrc={campaign.athleteImageSrc}
          imageAlt={campaign.athleteImageAlt}
          name={campaign.athleteName}
          sport={campaign.athleteSport}
        />
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto py-6">
        <div className="space-y-6">
          {/* Summary Card */}
          <Card className="border-primaryOrange/20 bg-orange-50/50">
            <CardHeader>
              <h3 className="flex items-center gap-2">Rezumat</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Amount */}
              <div className="flex justify-between items-center">
                <p>Suma:</p>
                <p className="text-2xl font-bold text-primaryOrange">{amount.toLocaleString()} EUR</p>
              </div>

              {/* Package Type */}
              {option && (
                <div className="flex justify-between items-center">
                  <p>Pachet:</p>
                  <p className="font-bold">{option.title}</p>
                </div>
              )}

              {/* Display Name */}
              <div className="flex justify-between items-center">
                <p className=" flex items-center gap-1">
                  <User className="h-4 w-4" />
                  Afișat ca:
                </p>
                <p className="font-bold">{isAnonymous ? 'Anonim' : donorDisplayName || 'Nume din facturare'}</p>
              </div>

              {/* Support Message */}
              {supportMessage && (
                <div className="pt-2 border-t">
                  <div className="flex items-start gap-2">
                    <MessageCircle className="h-4 w-4 text-gray-500 mt-1 flex-shrink-0" />
                    <div>
                      <p className="mb-1">Mesajul tău:</p>
                      <div className="text-sm bg-white p-3 rounded border italic">"{supportMessage}"</div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Fee Transparency */}
          <div className="px-2 py-3 2s:px-3 2s:py-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="space-y-2 2s:space-y-2">
              <p className="font-bold">Transparență completă:</p>

              <div className="space-y-3 2s:space-y-2">
                <div className="flex flex-col 2s:flex-row 2s:justify-between 2s:items-center">
                  <span className="2s:text-base">Pentru sportiv ({campaign.athleteName}):</span>
                  <span className="font-bold 2s:text-base">{(amount * 0.8).toLocaleString()} EUR (80%)</span>
                </div>
                <div className="flex flex-col 2s:flex-row 2s:justify-between 2s:items-center">
                  <span className="2s:text-base">Pentru dezvoltarea platformei:</span>
                  <span className="font-bold 2s:text-base">{(amount * 0.2).toLocaleString()} EUR (20%)</span>
                </div>
              </div>

              <p className="text-sm mt-2 2s:mt-3 leading-relaxed ">
                Taxa de 20% ne ajută să dezvoltăm platforma, să acoperim costurile operaționale și să promovăm proiectul
                pentru a atrage mai mulți atleți și susținători.
              </p>
            </div>
          </div>

          {/* Payment Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Finalizare plată
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Vei fi redirecționat către Stripe pentru a finaliza plata în siguranță. Vei primi o factură pe email
                după finalizarea tranzacției.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Fixed Footer */}
      <div className="sticky bottom-0 px-6 py-5 bg-white border-t border-gray-300">
        <CheckoutCampaignButton
          athleteName={campaign.athleteName}
          athleteSport={campaign.athleteSport}
          athleteId={campaign.athleteId}
          priceId={priceId}
          campaignId={campaign.id}
          customAmount={amount.toString()}
          donorDisplayName={donorDisplayName}
          isAnonymous={isAnonymous}
          supportMessage={supportMessage}
          className="w-full bg-primaryOrange hover:bg-orange-700 text-white font-medium"
        >
          Finalizează cu {amount.toLocaleString()}€
        </CheckoutCampaignButton>
      </div>
    </div>
  )
}
