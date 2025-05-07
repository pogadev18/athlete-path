import React, { FC } from 'react'
import { InfoIcon } from 'lucide-react'
import { CampaignStats } from './campaign-stats'

type CampaignProgressProps = {
  progressPercentage: number
  amountRaised: number
  totalNeeded: number
  netAmountForAthlete?: number
  averageAmountCents?: number
  showNetAmount?: boolean
  daysRemaining?: number
  supporterCount?: number
  isOnHomePage?: boolean
}

export const CampaignProgress: FC<CampaignProgressProps> = ({
  amountRaised,
  progressPercentage,
  totalNeeded,
  averageAmountCents,
  netAmountForAthlete,
  showNetAmount = true,
  daysRemaining,
  supporterCount,
  isOnHomePage
}) => {
  console.log('averageAmountCents', averageAmountCents)

  // Ensure percentage is between 0-100
  const boundedProgress = Math.min(Math.max(progressPercentage, 0), 100)

  // Calculate the additional amount needed due to platform fees
  const platformFeePercentage = 20 // 20%

  return (
    <div className="bg-orange-50/50 rounded-lg p-3 sm:p-4 text-sm mb-6">
      {/* Header with progress percentage */}
      <div className="flex justify-between mb-2">
        <p>Progres</p>
        <div className="flex items-center">
          <span className="text-primaryOrange">{boundedProgress.toFixed(2)}%</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-gray-300 rounded-full mb-2">
        <div
          className="h-full bg-primaryOrange rounded-full transition-all duration-500"
          style={{ width: `${boundedProgress}%` }}
        />
      </div>

      {/* Amounts raised and needed */}
      <div className="flex justify-between text-sm">
        <span>{netAmountForAthlete && netAmountForAthlete.toLocaleString()}€ strânși</span>
        <span className="whitespace-nowrap">din {totalNeeded.toLocaleString()}€</span>
      </div>

      {/* Net amount - always visible */}
      {!isOnHomePage && showNetAmount && netAmountForAthlete !== undefined && (
        <div className="mt-3 text-[13px] border-t pt-2 border-gray-200">
          <div className="flex items-center gap-1 text-gray-700 my-3">
            <InfoIcon className="h-3.5 w-3.5" />
            <span className="font-medium">Suma brută strânsă: {amountRaised.toLocaleString()}€</span>
          </div>

          {/* Net amount with icon */}
          <div className="flex items-center gap-1 text-gray-700 mb-1">
            <InfoIcon className="h-3.5 w-3.5" />
            <span className="font-medium">Suma netă pentru sportiv: {netAmountForAthlete.toLocaleString()}€</span>
          </div>

          {/* Always visible explanation */}
          <p className="text-gray-700 ml-4">
            Această sumă reprezintă ceea ce primește sportivul după deducerea comisionului platformei (
            {platformFeePercentage}%).
          </p>

          {/* Progress calculation explanation - always visible */}
          <p className="text-gray-700 mt-1 ml-4">
            Progresul arată raportul dintre suma netă ({netAmountForAthlete.toLocaleString()}€) și obiectivul
            sportivului ({totalNeeded.toLocaleString()}€).
          </p>

          {averageAmountCents && (
            <>
              <div className="flex items-center gap-1 text-gray-700 mt-3">
                <InfoIcon className="h-3.5 w-3.5" />
                <span className="font-medium">
                  Susținere medie per persoană: {(averageAmountCents / 100)?.toLocaleString()}€
                </span>
              </div>
              {/* Always visible explanation */}
              <p className="text-gray-700 ml-4">
                Această sumă reprezintă valoarea medie a unei susțineri în această campanie.
              </p>
            </>
          )}
        </div>
      )}

      {/* Footer stats */}
      {!isOnHomePage && (
        <div className="mt-5">
          <CampaignStats daysRemaining={Number(daysRemaining)} supporters={Number(supporterCount)} />
        </div>
      )}
    </div>
  )
}
