import Image from 'next/image'
import { SquarePen, Video, Brush, Users, Trophy, Dot } from 'lucide-react'
import clsx from 'clsx'

const TEAM_MEMBERS = [
  {
    name: 'Bogdan Pogăcean',
    role: 'Fondator',
    image: '/bogdan.jpeg',
    description: `După 12 ani de baschet, Bogdan este acum programator și fondatorul Athlete Path, un proiect de suflet prin care ajută sportivii să-și atingă potențialul maxim.`
  },
  {
    name: '[Numele Tău]',
    role: 'Specialist Dezvoltare Sportivi',
    icon: Trophy,
    status: 'open',
    roles: [
      'Dezvoltarea programelor de suport pentru sportivi',
      'Coordonarea parteneriatelor cu specialiști',
      'Monitorizarea progresului sportivilor'
    ]
  },
  {
    name: '[Numele Tău]',
    role: 'Creator de Conținut & Povești',
    icon: SquarePen,
    status: 'open',
    roles: [
      'Crearea de conținut (blog și social media)',
      'Interviuri cu sportivii și crearea de povești autentice',
      'Dezvoltarea strategiei de content și unei voci unice pentru brand'
    ]
  },
  {
    name: '[Numele Tău]',
    role: 'Producător Video',
    icon: Video,
    status: 'open',
    roles: [
      'Crearea materialelor video pentru sportivi',
      'Documentarea progresului și realizărilor',
      'Producția video-urilor pentru social media'
    ]
  },
  {
    name: '[Numele Tău]',
    role: 'UI/UX Designer',
    icon: Brush,
    status: 'open',
    roles: [
      'Dezvoltarea identității vizuale',
      'Optimizarea experienței utilizatorilor',
      'Design-ul materialelor de marketing'
    ]
  },
  {
    name: '[Numele Tău]',
    role: 'Coordonator Comunitate',
    icon: Users,
    status: 'open',
    roles: [
      'Facilitarea comunicării între sportivi și susținători',
      'Coordonarea comunicării pe social media',
      'Organizarea evenimentelor și întâlnirilor'
    ]
  }
]

export default function TeamPage() {
  return (
    <div className="container py-10 m:py-24 m:max-w-[1000px] m-auto">
      {/* Hero Section */}
      <section className="mb-12">
        <h1 className="text-4xl font-bold mb-6">Echipă</h1>
        <p className="mb-2">
          Suntem o echipă în creștere, formată din profesioniști pasionați de sport și tehnologie. Căutăm oameni
          talentați care împărtășesc viziunea noastră de a transforma modul în care sportivii își pot atinge potențialul
          maxim. Dacă vrei să fii parte din revoluția sportului românesc, explorează rolurile disponibile și alătură-te
          misiunii noastre.
        </p>
        <p>
          Pentru oportunitățile disponibile, ne puteți contacta la&nbsp;
          <a href="mailto:contact@athletepath.pro" className="underline text-primary">
            contact@athletepath.pro
          </a>
        </p>
      </section>

      {/* Team Section */}
      <section className="grid grid-cols-1 l:gap-16 gap-12 l:grid-cols-2">
        {TEAM_MEMBERS.map((member, index) => (
          <div
            key={index}
            className="team-member flex flex-col items-center justify-center text-center m:max-w-[450px] m-auto"
          >
            {member.image && (
              <Image
                src={member.image}
                alt={member.name}
                width={350}
                height={100}
                className="transition-all rounded-md"
              />
            )}

            {member.icon && (
              <div className="relative w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center">
                {/* <SquarePen className="w-16 h-16" /> */}
                <member.icon className="w-16 h-16" />
              </div>
            )}
            <p className="text-xl text-gray-600 mt-2">{member.name}</p>
            <h3
              className={clsx('text-2xl', {
                'mb-4': member.status !== 'open'
              })}
            >
              {member.role}
            </h3>
            {member.status === 'open' && (
              <p className="bg-primary text-sm font-bold p-1 rounded-md text-white mt-2 mb-4">rol deschis</p>
            )}
            <p>{member.description}</p>
            {member.roles && (
              <ul className="flex flex-col items-center">
                {member.roles.map((role, i) => (
                  <li key={i} className="flex">
                    <Dot className="relative top-[2px]" />
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>
    </div>
  )
}
