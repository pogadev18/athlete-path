import React, { FC } from 'react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { InfoIcon } from 'lucide-react'

type CampaignProgressProps = {
  progressPercentage: number
  amountRaised: number
  totalNeeded: number
  netAmountForAthlete?: number
  showNetAmount?: boolean
}

export const CampaignProgress: FC<CampaignProgressProps> = ({
  amountRaised,
  progressPercentage,
  totalNeeded,
  netAmountForAthlete,
  showNetAmount = true
}) => {
  // Ensure percentage is between 0-100
  const boundedProgress = Math.min(Math.max(progressPercentage, 0), 100)

  // Calculate the additional amount needed due to platform fees
  const platformFeePercentage = 20 // 20%

  /**
   * Calculate the additional percentage needed due to platform fees.
   *
   * Math explanation:
   * - If an athlete needs to receive X euros (totalNeeded)
   * - And the platform takes 20% (platformFeePercentage)
   * - Then the athlete only receives 80% (100% - 20%) of each donation
   *
   * To calculate how much MORE they need to raise:
   * 1. If they receive 80% of donations, then:
   *    actualDonationsNeeded = totalNeeded / 0.8
   *
   * 2. Additional amount = actualDonationsNeeded - totalNeeded
   *    = totalNeeded / 0.8 - totalNeeded
   *    = totalNeeded * (1/0.8 - 1)
   *    = totalNeeded * (1.25 - 1)
   *    = totalNeeded * 0.25
   *
   * 3. As a percentage of the totalNeeded:
   *    additionalPercentage = (additional amount / totalNeeded) * 100
   *    = (totalNeeded * 0.25 / totalNeeded) * 100
   *    = 25%
   *
   * So for a 20% platform fee, athletes need to raise 25% more than their actual goal.
   */
  const additionalPercentage = (platformFeePercentage / (100 - platformFeePercentage)) * 100 // 25%

  return (
    <div className="bg-orange-50/50 rounded-lg p-3 sm:p-4 text-sm mb-6">
      <div className="flex justify-between mb-2">
        <p>Progres</p>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex items-center">
                <span className="text-orange-700">{boundedProgress.toFixed(0)}%</span>
                <InfoIcon className="ml-1 h-3 w-3 text-gray-400" />
              </div>
            </TooltipTrigger>
            <TooltipContent className="max-w-xs text-xs">
              <p>
                Pentru a atinge obiectivul, sportivii trebuie să strângă cu {additionalPercentage.toFixed(0)}% mai mult
                decât suma necesară pentru a acoperi comisionul platformei de {platformFeePercentage}%.
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-gray-300 rounded-full mb-2">
        <div
          className="h-full bg-orange-700 rounded-full transition-all duration-500"
          style={{ width: `${boundedProgress}%` }}
        />
      </div>

      {/* Amounts raised and needed */}
      <div className="flex justify-between text-sm">
        <span>{amountRaised.toLocaleString()}€ strânși</span>
        <span className="whitespace-nowrap">din {totalNeeded.toLocaleString()}€</span>
      </div>

      {/* Net amount with tooltip explanation (modified to include fee context) */}
      {showNetAmount && netAmountForAthlete !== undefined && (
        <div className="mt-2 text-xs text-gray-600 flex items-center">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center">
                  <span>Suma netă pentru sportiv: {netAmountForAthlete.toLocaleString()}€</span>
                  <InfoIcon className="ml-1 h-3 w-3" />
                </div>
              </TooltipTrigger>
              <TooltipContent className="max-w-xs">
                <p>
                  Această sumă reprezintă valoarea estimată pe care o va primi sportivul după deducerea comisionului
                  platformei ({platformFeePercentage}%).
                </p>
                <p className="mt-2">
                  Pentru a primi {totalNeeded}€, sportivul trebuie să strângă aproximativ{' '}
                  {(totalNeeded * (1 + additionalPercentage / 100)).toFixed(0)}€.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      )}
    </div>
  )
}
