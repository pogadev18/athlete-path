import type { FC } from 'react'
import { AthleteCard } from '@/components/athlete-card'
import { cn } from '@/lib/utils'

import { ACTIVE_ATHLETES, COMING_SOON_ATHLETES } from '@/util/constants'

export type Athlete = {
  name: string
  imageSrc: string
  imageAlt: string
  age: string
  sport: string
  specialty?: string
  dream: string
  objective: string
  needs: { title: string; amount: number }[]
  amountRaised: number
  buttonText: string
  camapaignRunning?: boolean
  campaignId: string
}

export const AthletesGrid = () => {
  return (
    <>
      <h2 className="text-4xl mt-10 leading-snug">Campanii active</h2>

      <div className="flex flex-col my-10">
        {ACTIVE_ATHLETES.map((athlete, index) => (
          <AthleteCard key={index} {...athlete} campaignId={athlete.campaignId} camapaignRunning />
        ))}
      </div>
      <hr />
      <h2 className="text-4xl mt-10 leading-snug">Campanii viitoare</h2>
      <div className="flex flex-col my-10">
        {COMING_SOON_ATHLETES.map((athlete, index) => (
          <AthleteCard
            key={index}
            {...athlete}
            camapaignRunning={false}
            campaignId={athlete.campaignId as string}
            className={cn('', {
              'select-none opacity-30 cursor-not-allowed pointer-events-none': !athlete.camapaignRunning
            })}
          />
        ))}
      </div>
    </>
  )
}
