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
  // Ensure percentage is between 0-100
  const boundedProgress = Math.min(Math.max(progressPercentage, 0), 100)

  // Calculate the additional amount needed due to platform fees
  const platformFeePercentage = 20 // 20%
  const totalWithFees = Math.ceil(totalNeeded * 1.25) // Total needed including 20% platform fee (1 / 0.8 = 1.25)
  const platformFee = totalWithFees - totalNeeded

  return (
    <div className="bg-orange-50/50 rounded-lg p-3 sm:p-4 text-sm mb-6">
      {/* Platform fee information - displayed prominently at the top */}
      {!isOnHomePage && (
        <div className="bg-white rounded-lg p-3 mb-4 border border-orange-200">
          <div className="flex items-start gap-2">
            <InfoIcon className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
            <div className="text-xs sm:text-sm space-y-1">
              <div className="font-medium text-gray-800">Structura transparentă a costurilor:</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-gray-600">
                <div>Obiectiv atlet: <span className="font-semibold text-gray-800">{totalNeeded.toLocaleString()}€</span></div>
                <div>Taxa platformei (20%): <span className="font-semibold text-gray-800">{platformFee.toLocaleString()}€</span></div>
                <div>Total necesar: <span className="font-semibold text-primaryOrange">{totalWithFees.toLocaleString()}€</span></div>
              </div>
            </div>
          </div>
        </div>
      )}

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

      {/* Additional details section */}
      {!isOnHomePage && showNetAmount && netAmountForAthlete !== undefined && (
        <div className="mt-3 text-[13px] border-t pt-3 border-gray-200 space-y-2">
          <div className="flex items-start gap-1.5 text-gray-600">
            <InfoIcon className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
            <div>
              <span className="font-medium">Detalii colectare:</span>
              <div className="mt-1 space-y-0.5 text-gray-500">
                <p>• Suma brută strânsă: {amountRaised.toLocaleString()}€</p>
                <p>• Suma netă pentru atlet: {netAmountForAthlete.toLocaleString()}€</p>
                <p>• Progresul reprezintă raportul dintre suma netă și obiectivul atletului</p>
              </div>
            </div>
          </div>

          {averageAmountCents !== 0 && averageAmountCents && (
            <div className="flex items-start gap-1.5 text-gray-600 pt-2">
              <InfoIcon className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-medium">
                  Susținere medie: {(averageAmountCents / 100)?.toLocaleString()}€ per persoană
                </span>
              </div>
            </div>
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
