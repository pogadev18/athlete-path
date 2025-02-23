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
    objective: 'Pregătire pentru turneul internațional alături de echipa națională.',
    needs: [
      { title: 'Cantonament de pregătire intensivă ', amount: 700 },
      { title: 'Program nutrițional specializat', amount: 400 }
    ],
    amountRaised: 758,
    buttonText: 'Susține performanța Maiei'
  },
  {
    name: 'Alex Mureșan',
    imageSrc: '/alex_muresan.png',
    imageAlt: 'Alex Mureșan',
    age: '17',
    sport: 'Atletism',
    // specialty: '100m & 200m',
    dream: 'Următorul pas, pentru mine, ar fi recordul național la juniori.',
    objective: 'Calificare Campionat Mondial U18',
    needs: [
      { title: 'Pregătire specializată', amount: 900 },
      { title: 'Consiliere psihologică sportivă', amount: 700 }
    ],
    amountRaised: 500,
    buttonText: 'Susține performanța lui Alex'
  },
  {
    name: 'Vlad Dumitriu',
    imageSrc: '/vlad_dumitru.png',
    imageAlt: 'Vlad Dumitriu',
    age: '15',
    sport: 'Înot',
    dream: 'Îmi doresc să duc înotul românesc în elita mondială!',
    objective: 'Campionatul Balcanic',
    needs: [
      { title: 'Stagiu de pregătire', amount: 1000 },
      { title: 'Program de recuperare', amount: 500 }
    ],
    amountRaised: 1050,
    buttonText: 'Susține performanța lui Vlad'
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
