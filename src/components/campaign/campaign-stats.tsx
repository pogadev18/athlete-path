'use client'

import type { FC } from 'react'

type CampaignStatsProps = {
  supporters: number
  daysRemaining: number
}

export const CampaignStats: FC<CampaignStatsProps> = ({ daysRemaining, supporters }) => {
  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-1">
        <p className="font-bold">{supporters}</p>
        <p>{supporters === 1 ? 'susținător' : 'susținători'}</p>
      </div>
      <div className="flex items-center gap-1">
        <p className="font-bold">{daysRemaining}</p>
        <p>{daysRemaining === 1 ? 'zi rămasă' : 'zile rămase'}</p>
      </div>
    </div>
  )
}
