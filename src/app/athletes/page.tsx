import type { Metadata } from 'next'

import { applicationName } from '@/app-config'

import { ACTIVE_ATHLETES } from '@/util/constants'

import { MiniAthleteCard } from '@/components/mini-athlete-card'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Atleți`
  }
}

// export const ACTIVE_ATHLETES_MOCKED = [
//   {
//     id: 'paul-mircea-athlete',
//     name: 'Paul și Mircea Popoacă',
//     imageSrc: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/6.jpeg`,
//     imageAlt: 'Paul și Mircea',
//     club: 'Dinamo',
//     age: '16',
//     sport: 'Tennis',
//     dream:
//       'Ne dorim să devenim „dublul de aur al României", să participăm la un turneu Grand Slam și să ne reprezentăm țara la competiții internaționale.',
//     buttonText: 'Vezi detalii'
//   },
//   {
//     id: 'maria-ionescu',
//     name: 'Maria Ionescu',
//     imageSrc: 'https://i.pravatar.cc/600?img=2',
//     imageAlt: 'Maria Ionescu',
//     club: 'CSM București',
//     age: '17',
//     sport: 'Gimnastică',
//     dream:
//       'Visez să ajung la Jocurile Olimpice și să aduc o medalie pentru România, continuând tradiția marilor gimnaste românce.',
//     buttonText: 'Vezi detalii'
//   },
//   {
//     id: 'andrei-dumitrescu',
//     name: 'Andrei Dumitrescu',
//     imageSrc: 'https://i.pravatar.cc/600?img=3',
//     imageAlt: 'Andrei Dumitrescu',
//     club: 'Steaua București',
//     age: '19',
//     sport: 'Natație',
//     specialty: 'Liber 100m',
//     dream:
//       'Îmi doresc să dobor recordul național la 100m liber și să reprezint România la competițiile internaționale de prestigiu.',
//     buttonText: 'Vezi detalii'
//   },
//   {
//     id: 'elena-popescu',
//     name: 'Elena Popescu',
//     imageSrc: 'https://i.pravatar.cc/600?img=4',
//     imageAlt: 'Elena Popescu',
//     club: 'Rapid București',
//     age: '15',
//     sport: 'Atletism',
//     specialty: 'Săritura în lungime',
//     dream:
//       'Vreau să depășesc granița de 7 metri la săritura în lungime și să particip la Campionatele Mondiale de Juniori.',
//     buttonText: 'Vezi detalii'
//   },
//   {
//     id: 'mihai-stan',
//     name: 'Mihai Stan',
//     imageSrc: 'https://i.pravatar.cc/600?img=5',
//     imageAlt: 'Mihai Stan',
//     club: 'FC Viitorul',
//     age: '18',
//     sport: 'Fotbal',
//     dream:
//       'Visul meu este să joc în Premier League și să fiu convocat la echipa națională a României pentru Campionatul European.',
//     buttonText: 'Vezi detalii'
//   },
//   {
//     id: 'alexandra-ilie',
//     name: 'Alexandra Ilie',
//     imageSrc: 'https://i.pravatar.cc/600?img=6',
//     imageAlt: 'Alexandra Ilie',
//     club: 'CS Dinamo',
//     age: '16',
//     sport: 'Scrimă',
//     specialty: 'Floretă',
//     dream:
//       'Îmi doresc să câștig medalia de aur la Campionatele Europene de cadeți și să ajung în top 10 mondial la floretă.',
//     buttonText: 'Vezi detalii'
//   },
//   {
//     id: 'cristian-munteanu',
//     name: 'Cristian Munteanu',
//     imageSrc: 'https://i.pravatar.cc/600?img=7',
//     imageAlt: 'Cristian Munteanu',
//     club: 'CS Municipal Craiova',
//     age: '20',
//     sport: 'Judo',
//     specialty: '-73kg',
//     dream:
//       'Obiectivul meu este să câștig o medalie la Grand Slam-urile de judo și să mă calific la Jocurile Olimpice din 2028.',
//     buttonText: 'Vezi detalii'
//   },
//   {
//     id: 'andreea-georgescu',
//     name: 'Andreea Georgescu',
//     imageSrc: 'https://i.pravatar.cc/600?img=8',
//     imageAlt: 'Andreea Georgescu',
//     club: 'CSU Pitești',
//     age: '17',
//     sport: 'Volei',
//     dream: 'Visez să joc pentru echipa națională și să am o carieră în campionatele puternice din Italia sau Turcia.',
//     buttonText: 'Vezi detalii'
//   },
//   {
//     id: 'gabriel-and-robert',
//     name: 'Gabriel și Robert Dinu',
//     imageSrc: 'https://i.pravatar.cc/600?img=9',
//     imageAlt: 'Gabriel și Robert Dinu',
//     club: 'CSM Constanța',
//     age: '15',
//     sport: 'Canotaj',
//     specialty: 'Dublu vâsle',
//     dream:
//       'Ne propunem să câștigăm aurul la Campionatele Europene de juniori și să ne calificăm în lotul olimpic al României.',
//     buttonText: 'Vezi detalii'
//   },
//   {
//     id: 'ioana-marinescu',
//     name: 'Ioana Marinescu',
//     imageSrc: 'https://i.pravatar.cc/600?img=10',
//     imageAlt: 'Ioana Marinescu',
//     club: 'CS Știința Timișoara',
//     age: '19',
//     sport: 'Handbal',
//     dream: 'Îmi doresc să evoluez pentru echipa națională și să câștig Liga Campionilor cu un club de top din Europa.',
//     buttonText: 'Vezi detalii'
//   }
// ]

export default function AthletesPage() {
  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      {/* Hero Section */}
      <section className="mb-12">
        <h1 className="mb-6">Atleți</h1>
        <p className="mb-2">
          Această pagină este dedicată atleților Athlete Path. Aici poți găsi informații despre carierele lor,
          recordurile personale și realizările lor în sport.
        </p>
      </section>
      <section>
        <div className="grid grid-cols-1 2s:grid-cols-2 m:grid-cols-3 l:grid-cols-4 gap-4">
          {ACTIVE_ATHLETES.map((athlete, index) => (
            <MiniAthleteCard key={index} {...athlete} buttonText="Vezi detalii" />
          ))}
        </div>
      </section>
    </div>
  )
}
