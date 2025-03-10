import Image from 'next/image'
import { SquarePen, Video, Brush, Users, Trophy, Dot, LinkedinIcon } from 'lucide-react'
import clsx from 'clsx'
import type { Metadata } from 'next'

import { applicationName } from '@/app-config'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Echipă`
  }
}

const TEAM_MEMBERS = [
  {
    name: 'Bogdan Pogăcean',
    role: 'Fondator & CEO',
    image: '/bogdan.jpeg',
    description: `După 12 ani de baschet, Bogdan este acum programator și fondatorul Athlete Path, un proiect de suflet prin care ajută sportivii să-și atingă potențialul maxim.`,
    linkedInProfileUrl: 'https://www.linkedin.com/in/pogadev/'
  },
  {
    name: 'Nikolina Ount',
    role: 'Product Manager',
    image: '/nikolina.jpeg',
    description: `Nikolina aduce o experiență de peste 5 ani în managementul produselor digitale și este pasionată de sport, tehnologie și dezvoltarea personală.`,
    linkedInProfileUrl: 'https://www.linkedin.com/in/nikolina-ount-208737b0/'
  },
  {
    name: 'Ioana Stupariu',
    role: 'Advisor - Legal & Operations ',
    image: '/ioana_stupariu.jpeg',
    description:
      'Jurist de profesie, Ioana lucrează îndeaproape cu startup-uri europene de 8 ani, ca advisor, mentor, sau co-fondator. Pentru ea, Athlete Path e îmbinarea perfectă dintre sport, mentorat, performanță și startupuri, arii pentru care a avut mereu un interes aparte.',
    linkedInProfileUrl: 'https://www.linkedin.com/in/ioanastupariu/'
  }
]

const OPEN_ROLES = [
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
    role: 'Producător Video',
    icon: Video,
    status: 'soon',
    roles: [
      'Crearea materialelor video pentru sportivi',
      'Documentarea progresului și realizărilor',
      'Producția video-urilor pentru social media'
    ]
  },
  {
    name: '[Numele Tău]',
    role: 'Specialist Dezvoltare Sportivi',
    icon: Trophy,
    status: 'soon',
    roles: [
      'Dezvoltarea programelor de suport pentru sportivi',
      'Coordonarea parteneriatelor cu specialiști',
      'Monitorizarea progresului sportivilor'
    ]
  },
  {
    name: '[Numele Tău]',
    role: 'Coordonator Comunitate',
    icon: Users,
    status: 'soon',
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
          maxim. Dacă vrei să fii parte din schimbarea sportului românesc, explorează rolurile disponibile și alătură-te
          misiunii noastre.
        </p>
        <p>
          Pentru oportunitățile disponibile și mai multe detalii, ne puteți contacta la&nbsp;
          <a href="mailto:contact@athletepath.pro" className="underline text-primary">
            contact@athletepath.pro
          </a>
        </p>
      </section>

      {/* Team Section */}
      <section className="grid grid-cols-1 m:grid-cols-2 gap-8 m:gap-12">
        {TEAM_MEMBERS.map((member, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center h-full">
            {/* Profile Image/Icon Container */}
            <div className="mb-4">
              <div className="w-[160px] h-[180px] relative rounded-full overflow-hidden mb-4 shadow-md">
                <Image src={member.image} alt={member.name} fill className="object-cover" />
              </div>
            </div>

            {/* Content Container */}
            <div className="flex flex-col flex-grow">
              {/* Name and Role */}
              <div className="mb-4">
                <p className="text-lg">{member.name}</p>
                <h3 className="text-2xl">{member.role}</h3>
                {member.linkedInProfileUrl && (
                  <a
                    href={member.linkedInProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary block my-2"
                  >
                    <LinkedinIcon className="w-6 h-6 inline-block" />
                  </a>
                )}
              </div>

              {/* Description  */}
              <div className="flex-grow">{member.description && <p>{member.description}</p>}</div>
            </div>
          </div>
        ))}
      </section>

      {/* Open Roles */}
      <h3 className="mb-10 mt-20 text-center text-2xl">Roluri Disponibile</h3>
      <section className="grid grid-cols-1 m:grid-cols-2 gap-8 m:gap-12">
        {OPEN_ROLES.map((member, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center text-center h-full">
            {/* Profile Image/Icon Container */}
            <div className="mb-4">
              <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                {member.icon && <member.icon className="w-10 h-10" />}
              </div>
            </div>

            {/* Content Container */}
            <div className="flex flex-col flex-grow">
              {/* Name and Role */}
              <div className="mb-4">
                <p className="text-lg">{member.name}</p>
                <h3 className="text-2xl">{member.role}</h3>
              </div>

              {/* Status Badge */}
              {member.status && (
                <div className="mb-4">
                  <span
                    className={clsx('px-3 py-1 text-sm font-medium rounded-full', {
                      'bg-gray-100 text-gray-600': member.status === 'soon',
                      'bg-primary text-white': member.status === 'open',
                      'bg-orange-700 text-white': member.status === 'advisor'
                    })}
                  >
                    {member.status === 'open' && 'Rol Disponibil'}
                    {member.status === 'soon' && 'În Curând'}
                    {member.status === 'advisor' && 'Consultant'}
                  </span>
                </div>
              )}

              {/* Description or Roles */}
              <div className="flex-grow">
                {member.roles && (
                  <ul className="space-y-2 text-left">
                    {member.roles.map((role, i) => (
                      <li key={i} className="flex items-start">
                        <Dot className="flex-shrink-0 w-6 h-6 text-primary" />
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}
