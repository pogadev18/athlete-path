import React, { FC } from 'react'

type CampaingProgressProps = {
  progressPercentage: number
  amountRaised: number
  totalNeeded: number
}

export const CampaingProgress: FC<CampaingProgressProps> = ({ amountRaised, progressPercentage, totalNeeded }) => {
  return (
    <div className="bg-orange-50/50 rounded-lg p-3 sm:p-4 text-sm mb-6">
      <div className="flex justify-between mb-2">
        <p>Progres</p>
        <span className="text-orange-700">{progressPercentage.toFixed(0)}%</span>
      </div>
      <div className="h-2 bg-gray-300 rounded-full mb-2">
        <div
          className="h-full bg-orange-700 rounded-full transition-all duration-500"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
      <div className="flex justify-between text-sm">
        <span>{amountRaised.toLocaleString()}€ strânși</span>
        <span className="whitespace-nowrap">din {totalNeeded.toLocaleString()}€</span>
      </div>
    </div>
  )
}
