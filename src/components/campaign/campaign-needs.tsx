'use client'

import { useState } from 'react'
import type { FC } from 'react'
import { Dot, ChevronDown, ChevronUp } from 'lucide-react'

type CampaignNeedProps = {
  needs: { title: string; amount: number }[]
}

export const CampaignNeeds: FC<CampaignNeedProps> = ({ needs }) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const totalNeeds = needs.length

  // If expanded, show all needs; otherwise, show only the first 2
  const visibleNeeds = isExpanded ? needs : needs.slice(0, 2)
  const hasMoreNeeds = totalNeeds > 2

  const toggleExpand = () => {
    setIsExpanded(!isExpanded)
  }

  return (
    <div className="w-full">
      {visibleNeeds.map((need, index) => (
        <div key={index} className="text-[18px] flex text-left mb-5 m:mb-2">
          <span className="text-primaryOrange">
            <Dot />
          </span>
          <p className="flex justify-between w-full">
            <span className="pr-2">{need.title}</span>
            <span>{need.amount}€</span>
          </p>
        </div>
      ))}

      {hasMoreNeeds && (
        <button
          onClick={toggleExpand}
          className="flex items-center mt-3 text-primaryOrange font-medium hover:underline w-full"
        >
          <span>{isExpanded ? 'Arată mai puțin' : `Arată toate costurile (${totalNeeds})`}</span>
          {isExpanded ? <ChevronUp className="ml-1 h-4 w-4" /> : <ChevronDown className="ml-1 h-4 w-4" />}
        </button>
      )}
    </div>
  )
}
