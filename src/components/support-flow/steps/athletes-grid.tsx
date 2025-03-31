import { AthleteCard } from '@/components/athlete-card'
import { cn } from '@/lib/utils'

import { COMING_SOON_ATHLETES } from '@/util/constants'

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
  objective: string
  needs: { title: string; amount: number }[]
  amountRaised: number
  camapaignRunning: boolean
  campaignId: string
}

export const AthletesGrid = () => {
  return (
    <>
      <h2 className="mt-10 leading-snug">Campanii active</h2>
      <h3 className="my-6">Lansăm oficial prima campanie Athlete Path pe 8 Aprilie 2025! 🚀</h3>
      <p className="m:w-[700px] mx-auto mb-10">
        Suntem entuziasmați să anunțăm că platforma Athlete Path își deschide porțile pentru prima campanie oficială de
        crowdfunding dedicată tinerilor sportivi. Marchează data în calendar și fii printre primii care contribuie la
        transformarea sportului românesc.
      </p>

      {/* <div className="flex flex-col my-10">
        {ACTIVE_ATHLETES.map((athlete, index) => (
          <AthleteCard key={index} {...athlete} />
        ))}
      </div> */}
      <hr />
      <h2 className="text-4xl mt-10 leading-snug">Campanii viitoare</h2>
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
      </div>
    </>
  )
}
