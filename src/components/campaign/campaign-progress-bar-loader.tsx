import React from 'react'

export const CampaignProgressBarLoader = () => {
  const randomWidth = (min: number, max: number) => {
    return `${Math.floor(Math.random() * (max - min + 1)) + min}%`
  }
  return (
    <div className="bg-orange-50/50 rounded-lg p-3 sm:p-4 text-sm mb-6">
      <div className="flex justify-between mb-2">
        <div className="h-4 w-16 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-4 w-10 bg-gray-200 rounded animate-pulse"></div>
      </div>

      {/* Progress bar skeleton */}
      <div className="h-2 bg-gray-200 rounded-full mb-2">
        <div className="h-full bg-gray-300 rounded-full animate-pulse" style={{ width: randomWidth(15, 85) }}></div>
      </div>

      {/* Amounts raised and needed */}
      <div className="flex justify-between text-sm">
        <div className="h-4 w-28 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-4 w-24 bg-gray-200 rounded animate-pulse"></div>
      </div>

      {/* Net amount skeleton */}
      <div className="mt-2 flex items-center">
        <div className="h-3 w-40 bg-gray-200 rounded animate-pulse"></div>
        <div className="ml-1 h-3 w-3 bg-gray-200 rounded-full animate-pulse"></div>
      </div>

      {/* Additional stats */}
      <div className="flex justify-between mt-2">
        <div className="h-3 w-20 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-3 w-20 bg-gray-200 rounded animate-pulse"></div>
      </div>
    </div>
  )
}
