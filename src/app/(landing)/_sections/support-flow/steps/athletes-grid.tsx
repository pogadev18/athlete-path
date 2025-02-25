import type { FC } from 'react'
import { AthleteCard } from '@/components/athlete-card'

const athletes = [
  {
    name: 'Pleș Maia',
    imageSrc: '/ples_maia.png',
    imageAlt: 'Pleș Maia',
    age: '12',
    sport: 'Baschet',
    dream: 'Visez să reprezint România și să inspir alte generații!',
    objective: 'Turneu internațional cu echipa națională.',
    needs: [
      { title: 'Cantonament de pregătire intensivă ', amount: 700 },
      { title: 'Program nutrițional specializat', amount: 400 }
    ],
    amountRaised: 0,
    buttonText: 'Susține performanța Maiei'
  },
  {
    name: 'Alexandra Hudea',
    imageSrc: '/alexandra_hudea.png',
    imageAlt: 'Alexandra Hudea',
    age: '18',
    sport: 'Atletism',
    // specialty: '100m & 200m',
    dream: 'Vreau să ajung la Jocurile Olimpice și să câștig o medalie.',
    objective: 'Calificare Campionat European U18',
    needs: [
      { title: 'Pregătire specializată', amount: 400 },
      { title: 'Pantofi alergare pistă', amount: 350 }
    ],
    amountRaised: 0,
    buttonText: 'Susține performanța Alexandrei'
  },
  {
    name: 'Alexandru Cernea',
    imageSrc: '/alexandru_cernea.png',
    imageAlt: 'Vlad Dumitriu',
    age: '12',
    sport: 'Baschet',
    dream: 'Îmi doresc să joc la un nivel cât mai înalt și să mă dezvolt continuu.',
    objective: 'Campionatul Balcanic',
    needs: [
      { title: 'Program mobilitate și agilitate', amount: 400 },
      { title: 'Pregătire tehnică individuală', amount: 500 }
    ],
    amountRaised: 0,
    buttonText: 'Susține performanța lui Alexandru'
  }
]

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
      {athletes.map((athlete, index) => (
        <AthleteCard key={index} {...athlete} onSelect={() => onAthleteSelect(athlete)} />
      ))}
    </div>
  )
}
