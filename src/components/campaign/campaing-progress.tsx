// components/CampaignProgress.tsx
import React, { FC } from 'react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { InfoIcon } from 'lucide-react'

type CampaignProgressProps = {
  progressPercentage: number
  amountRaised: number
  totalNeeded: number
  netAmountForAthlete?: number
  supporterCount?: number
  daysRemaining?: number
  showNetAmount?: boolean
}

export const CampaignProgress: FC<CampaignProgressProps> = ({
  amountRaised,
  progressPercentage,
  totalNeeded,
  netAmountForAthlete,
  supporterCount,
  daysRemaining,
  showNetAmount = true
}) => {
  // Ensure percentage is between 0-100
  const boundedProgress = Math.min(Math.max(progressPercentage, 0), 100)

  return (
    <div className="bg-orange-50/50 rounded-lg p-3 sm:p-4 text-sm mb-6">
      <div className="flex justify-between mb-2">
        <p>Progres</p>
        <span className="text-orange-700">{boundedProgress.toFixed(0)}%</span>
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

      {/* Net amount with tooltip explanation (optional) */}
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
              <TooltipContent>
                <p className="max-w-xs">
                  Această sumă reprezintă valoarea estimată pe care o va primi sportivul după deducerea comisionului
                  platformei (20%) și a taxelor de procesare.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      )}

      {/* Additional stats */}
      <div className="flex justify-between mt-2">
        {supporterCount !== undefined && (
          <div className="text-xs text-gray-600">
            <span>{supporterCount} susținători</span>
          </div>
        )}
        {daysRemaining !== undefined && (
          <div className="text-xs text-gray-600">
            <span>{daysRemaining} zile rămase</span>
          </div>
        )}
      </div>
    </div>
  )
}
