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
  const platformFee = totalNeeded * 0.2
  const totalForSupportersEUR = totalNeeded + platformFee

  return (
    <div className="bg-orange-50/50 rounded-lg p-3 sm:p-4 text-sm mb-6">
      {/* Platform fee information - displayed prominently at the top */}
      {!isOnHomePage && (
        <div className="bg-white rounded-lg p-3 mb-4 border border-orange-200">
          <div className="flex items-start gap-2">
            <InfoIcon className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm space-y-1">
              <p className="mb-2">Structura transparentă a campaniei:</p>
              <ul className="list-inside list-disc space-y-2">
                <li>
                  Obiectiv atlet: <span className="font-bold ">{totalNeeded.toLocaleString()}€</span>
                </li>
                <li>
                  Taxa platformei (20%): <span className="font-bold ">{platformFee.toLocaleString()}€</span>
                </li>
                <li>
                  Total necesar: <span className="font-bold">{totalForSupportersEUR.toLocaleString()}€</span>
                </li>
              </ul>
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
        <div className="mt-3 text-sm border-t pt-3 border-gray-200 space-y-2">
          <div>
            <p className="mb-2">Detalii:</p>
            <ul className="list-inside list-disc space-y-2 pl-2">
              <li>
                Suma brută strânsă: <span className="font-bold">{amountRaised.toLocaleString()}€</span>
              </li>
              <li>
                Suma netă pentru atlet: <span className="font-bold">{netAmountForAthlete.toLocaleString()}€</span>
              </li>
              <li>Progresul reprezintă raportul dintre suma netă și obiectivul atletului</li>
            </ul>
          </div>

          {averageAmountCents !== 0 && averageAmountCents && (
            <div className="flex items-start gap-1.5 pt-2">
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
