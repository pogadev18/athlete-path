import { AthleteCard } from '@/components/athlete-card'
import { cn } from '@/lib/utils'

import { ACTIVE_ATHLETES } from '@/util/constants'

export type Need = {
  title: string
  amount: number
}

export type Campaing = {
  id: string
  amountRaised: number
  isRunning: boolean
  endDate: string
  objective: string
  needs: Need[]
}

export type Athlete = {
  id: string
  name: string
  imageSrc: string
  imageAlt: string
  club?: string
  age: string
  sport: string
  specialty?: string
  dream: string
  buttonText: string
  campaign: Campaing
}

export const AthletesGrid = () => {
  return (
    <>
      <h2 className="mt-10 leading-snug">Campanii active</h2>

      <div className="flex flex-col my-10">
        {ACTIVE_ATHLETES.map((athlete, index) => (
          <AthleteCard key={index} {...athlete} />
        ))}
      </div>
      {/* <hr /> */}
      {/* <h2 className="text-4xl mt-10 leading-snug">Campanii viitoare</h2>
      <div className="flex flex-col my-10">
        {COMING_SOON_ATHLETES.map((athlete, index) => (
          <AthleteCard
            key={index}
            {...athlete}
            className={cn('', {
              'select-none opacity-30 cursor-not-allowed pointer-events-none': !athlete.campaign.isRunning
            })}
          />
        ))}
      </div> */}
    </>
  )
}
