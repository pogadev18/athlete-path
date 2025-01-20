import { ChevronRight, Star } from 'lucide-react'
import type { FC } from 'react'
import Image from 'next/image'

import { Button } from '@/components/ui/button'
import { SectionWrapper } from './section-wrapper'
import Link from 'next/link'
import { JoinAsAthleteButton } from './join-as-athlete-button'

const SUPPORTER_STEPS = [
  { title: 'Alege un sportiv', substep: 'Descoperă poveștile și potențialul campionilor de mâine.' },
  {
    title: 'Stabilește contribuția',
    substep: 'Investește în dezvoltarea completă a unui sportiv.'
  },
  {
    title: 'Urmărește progresul',
    substep: 'Primește actualizări și fii parte din călătoria lor.'
  }
]

const ATHLETES_STEPS = [
  { title: 'Creează-ți profilul', substep: 'Împărtășește povestea și obiectivele tale.' },
  {
    title: 'Prezintă nevoile',
    substep: 'Detaliază planul tău de dezvoltare sportivă.'
  },
  {
    title: 'Conectează-te cu fanii',
    substep: 'Construiește o comunitate care te sprijină în toate aspectele.'
  }
]

const ATHLETE_BENEFITS = [
  { icon: '🏆', text: 'Primești 75% din toate contribuțiile direct în contul tău.' },
  { icon: '🌟', text: 'Creezi campanii de finanțare între €500 - €10,000.' },
  { icon: '💪', text: 'Îți prezinți povestea și obiectivele într-un mod profesionist.' },
  { icon: '🤝', text: 'Construiești o comunitate care te susține pe termen lung.' },
  { icon: '📈', text: 'Beneficiezi de expunere și oportunități de dezvoltare.' }
]

const SUPPORTER_BENEFITS = [
  { icon: '💎', text: 'Prize pool unic: pentru fiecare 10€ investiți, primești 1 Share.' },
  { icon: '🏦', text: 'Câștiguri lunare: participi la distribuirea lunară din Prize Pool.' },
  { icon: '📈', text: 'Potențial de creștere: valoarea share-urilor crește cu platforma.' },
  { icon: '🤝', text: 'Impact direct: vezi cum contribuția ta transformă vieți.' },
  { icon: '🌟', text: 'Comunitate VIP: acces la evenimente și conținut exclusiv.' }
]

type StepCardProps = {
  title: string
  subtitle: string
  steps: { title: string; substep?: string }[]
  iconSrc: string
  children: React.ReactNode
}

type BenefitGroup = {
  title: string
  benefits: string[]
}

type BenefitsCardProps = {
  title: string
  groups: BenefitGroup[]
  buttonText: string
  iconSrc: string
}

const StepCard: FC<StepCardProps> = ({ title, subtitle, steps, iconSrc, children }) => (
  <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-md transition-shadow relative overflow-hidden group">
    {/* Icon and Title */}
    <div className="relative">
      <div className="inline-flex items-center justify-center mb-6">
        <Image src={iconSrc} alt={title} width={150} height={100} className="transition-all" />
      </div>
      <p className="text-xl text-gray-600">{title}</p>
      <h3 className="text-2xl mb-6">{subtitle}</h3>
    </div>

    {/* Steps */}
    <ul className="space-y-4 mb-8 relative">
      {steps.map((step, index) => (
        <li key={index} className="flex gap-4 text-left">
          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-700/10 text-orange-700 flex items-center justify-center text-sm font-medium">
            {index + 1}
          </div>
          <p>
            {step.title}
            <span className="block text-gray-600">{step.substep}</span>
          </p>
        </li>
      ))}
    </ul>

    <div>{children}</div>
  </div>
)

const BenefitsCard: FC<BenefitsCardProps> = ({ title, groups, buttonText, iconSrc }) => (
  <div className="bg-white rounded-xl w-full m:w-[368px] shadow-md p-8 hover:shadow-md transition-shadow relative overflow-hidden group">
    {/* Icon and Title */}
    <div className="relative">
      <div className="inline-flex items-center justify-center mb-6">
        <Image src={iconSrc} alt={title} width={150} height={100} className="transition-all" />
      </div>
      <h3 className="text-2xl mb-6">{title}</h3>
    </div>

    {/* Benefits Groups */}
    <div className="space-y-6 mb-8">
      {groups.map((group, index) => (
        <div key={index}>
          <p className="font-bold mb-2 text-left">{group.title}</p>
          <ul className="space-y-2">
            {group.benefits.map((benefit, i) => (
              <li key={i} className="flex items-start text-left gap-2">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-orange-700/10 text-orange-700 flex items-center justify-center mt-0.5">
                  <Star className="w-3 h-3" />
                </div>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </div>
)

export const HowItWorksSection = () => {
  return (
    <SectionWrapper
      id="howItWorks"
      title="Cum funcționează Athlete Path?"
      subtitle="Simplu, transparent și cu impact direct în dezvoltarea completă a sportivilor."
      motto="Athlete Path este prima platformă din România care îți permite să investești direct în viitorul sportivilor, primind beneficii reale în schimbul suportului tău. Este locul unde pasiunea pentru sport se transformă în oportunități concrete, atât pentru sportivi, cât și pentru susținători."
    >
      <div className="flex flex-col m:flex-row justify-center gap-8 relative mt-6">
        {/* Athletes Card */}
        <StepCard
          iconSrc="/how_it_works_step1.svg"
          title="Pentru sportivi"
          subtitle="Dezvoltă-ți cariera"
          steps={ATHLETES_STEPS}
        >
          <div className="pt-6 pb-6 border-t border-gray-100">
            <ul className="space-y-3">
              {ATHLETE_BENEFITS.map((benefit, index) => (
                <li key={index} className="flex items-center gap-3 text-left">
                  <span className="flex-shrink-0">{benefit.icon}</span>
                  <span className="leading-relaxed">{benefit.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 italic text-gray-600">
              Fără datorii, fără obligații - doar suport real pentru visul tău sportiv.
            </p>
          </div>
          <JoinAsAthleteButton />
        </StepCard>

        {/* Supporters Card */}
        <StepCard
          iconSrc="/fans_support_icon.svg"
          title="Pentru susținători"
          subtitle="Investește în viitorii campioni și primește beneficii reale"
          steps={SUPPORTER_STEPS}
        >
          <div className="pt-6 pb-6 border-t border-gray-100">
            <ul className="space-y-3">
              {SUPPORTER_BENEFITS.map((benefit, index) => (
                <li key={index} className="flex items-center gap-3 text-left">
                  <span className="flex-shrink-0">{benefit.icon}</span>
                  <span className="leading-relaxed">{benefit.text}</span>
                </li>
              ))}
            </ul>
            <Link href="#prizePool" className="block mt-4 text-orange-700 underline">
              Vreau să aflu mai multe despre Prize Pool
            </Link>
          </div>
          <Button className="p-0 w-full bg-white transition-colors group hover:no-underline" variant="outline">
            <Link href="#athletes" className="w-full h-full flex items-center justify-center gap-2">
              Descoperă sportivii
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </StepCard>
      </div>
      <div className="mt-14">
        <h3 className="text-2xl mb-6">Program Fondator - Locuri Limitate</h3>
        <div className="flex justify-center">
          {/* Benefits Card */}
          <BenefitsCard
            iconSrc="/benefits.svg"
            title="Beneficii program fondator"
            groups={[
              {
                title: 'Susținători (5/15):',
                benefits: [
                  '3 Shares în Prize Pool din partea platformei',
                  'Acces prioritar la evenimente',
                  'Badge special Founding Supporter',
                  'Beneficii exclusive'
                ]
              },
              {
                title: 'Sportivi (3/15):',
                benefits: [
                  'Expunere către primii susținători',
                  'Suport în crearea profilului',
                  'Promovare preferențială'
                ]
              }
            ]}
            buttonText="Află mai multe"
          />
        </div>
      </div>
    </SectionWrapper>
  )
}
