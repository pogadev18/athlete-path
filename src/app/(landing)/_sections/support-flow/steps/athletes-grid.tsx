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
  campaignId?: string
}

type AthletesGridProps = {
  onAthleteSelect: (athlete: Athlete) => void
}

export const AthletesGrid: FC<AthletesGridProps> = ({ onAthleteSelect }) => {
  return (
    <>
      <h2 className="text-4xl my-20 leading-snug">Campanii active</h2>

      <div className="flex flex-col my-10">
        {ACTIVE_ATHLETES.map((athlete, index) => (
          <AthleteCard key={index} {...athlete} campaignId={athlete.campaignId} camapaignRunning onSelect={() => onAthleteSelect(athlete)} />
        ))}
      </div>
      <hr />
      <h2 className="text-4xl mt-10 mb-20 leading-snug">Campanii viitoare</h2>
      <div className="flex flex-col my-10">
        {COMING_SOON_ATHLETES.map((athlete, index) => (
          <AthleteCard
            key={index}
            {...athlete}
            onSelect={() => onAthleteSelect(athlete)}
            camapaignRunning={false}
            className={cn('', {
              'select-none opacity-30 cursor-not-allowed pointer-events-none': !athlete.camapaignRunning
            })}
          />
        ))}
      </div>
    </>
  )
}
