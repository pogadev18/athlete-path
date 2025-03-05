import type { FC } from 'react'
import { AthleteCard } from '@/components/athlete-card'

import { ATHLETES } from '@/util/constants'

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
}

type AthletesGridProps = {
  onAthleteSelect: (athlete: Athlete) => void
}

export const AthletesGrid: FC<AthletesGridProps> = ({ onAthleteSelect }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-10">
      {ATHLETES.map((athlete, index) => (
        <AthleteCard key={index} {...athlete} onSelect={() => onAthleteSelect(athlete)} />
      ))}
    </div>
  )
}
