import { SectionWrapper } from './section-wrapper'

import { AthleteCard } from '@/components/athlete-card'

const athletes = [
  {
    name: 'Maria Popescu',
    imageSrc:
      'https://images.unsplash.com/photo-1583155778358-9da4eb5e0c1d?q=80&w=2344&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    imageAlt: 'Maria Popescu',
    age: '12',
    sport: 'Gimnastică Artistică',
    dream: 'Visez să reprezint România la Olimpiada 2028 și să inspir alte generații!',
    objective: 'Pregătire pentru Campionatul European',
    needs: [
      { title: 'Echipament specializat', amount: 800 },
      { title: 'Cantonament intensiv', amount: 1200 }
    ],
    progress: 45,
    buttonText: 'Susține performanța Mariei'
  },
  {
    name: 'Alex Mureșan',
    imageSrc:
      'https://images.unsplash.com/photo-1461897104016-0b3b00cc81ee?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    imageAlt: 'Alex Mureșan',
    age: '16',
    sport: 'Atletism',
    specialty: '100m & 200m',
    dream: 'Următorul pas, pentru mine, ar fi recordul național la juniori U18.',
    objective: 'Calificare Campionat Mondial U18',
    needs: [
      { title: 'Pregătire specializată', amount: 900 },
      { title: 'Echipament performanță', amount: 700 }
    ],
    progress: 60,
    buttonText: 'Susține performanța lui Alex'
  },
  {
    name: 'Vlad Dumitriu',
    imageSrc:
      'https://plus.unsplash.com/premium_photo-1701030722930-2d2182df09a7?q=80&w=2342&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    imageAlt: 'Vlad Dumitriu',
    age: '15',
    sport: 'Înot',
    dream: 'Îmi doresc să duc înotul românesc în elita mondială!',
    objective: 'Campionatul Balcanic',
    needs: [
      { title: 'Stagiu de pregătire', amount: 1000 },
      { title: 'Deplasare și cazare', amount: 500 }
    ],
    progress: 35,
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
  progress: number
  buttonText: string
}

export const AthletesSection = () => {
  return (
    <SectionWrapper
      id="athletes"
      title="Descoperă sportivii care scriu istorie"
      subtitle="Fiecare dintre ei are un vis. Tu poți face diferența."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-10">
        {athletes.map((athlete, index) => (
          <AthleteCard key={index} {...athlete} />
        ))}
      </div>
    </SectionWrapper>
  )
}
