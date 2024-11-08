import { ChevronRight, Star, Trophy, Users, ArrowRight } from 'lucide-react'
import type { FC } from 'react'
import Image from 'next/image'

import { Button } from '@/components/ui/button'
import { SectionWrapper } from './section-wrapper'

const SUPPORTER_STEPS = [
  { title: 'Alege un sportiv', substep: 'Descoperă poveștile atleților și viziunea lor.' },
  {
    title: 'Stabilește contribuția',
    substep: 'Alege suma și metoda de plată.'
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
    substep: 'Detaliază costurile pentru dezvoltarea ta.'
  },
  {
    title: 'Conectează-te cu fanii',
    substep: 'Oferă actualizări despre progresul tău.'
  }
]

type StepCardProps = {
  number: string
  title: string
  steps: { title: string; substep?: string }[]
  buttonText: string
  iconSrc: string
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

const StepCard: FC<StepCardProps> = ({ number, title, steps, buttonText, iconSrc }) => (
  <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-md transition-shadow relative overflow-hidden group">
    {/* Background Number */}
    <div className="absolute -right-3 -top-4 text-[120px] font-bold text-gray-200 select-none">{number}</div>

    {/* Icon and Title */}
    <div className="relative">
      <div className="inline-flex items-center justify-center mb-6">
        <Image src={iconSrc} alt={title} width={150} height={100} className="transition-all" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-6">{title}</h3>
    </div>

    {/* Steps */}
    <div className="space-y-4 mb-8 relative">
      {steps.map((step, index) => (
        <div key={index} className="flex gap-4 text-left">
          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-700/10 text-orange-700 flex items-center justify-center text-sm font-medium">
            {index + 1}
          </div>
          <div className="text-gray-600">
            {step.title}
            <span className="block text-sm font-medium">{step.substep}</span>
          </div>
        </div>
      ))}
    </div>

    {/* Button */}
    <Button
      className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white transition-colors group"
      variant="outline"
    >
      {buttonText}
      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
    </Button>
  </div>
)

const BenefitsCard: FC<BenefitsCardProps> = ({ title, groups, buttonText, iconSrc }) => (
  <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-md transition-shadow relative overflow-hidden group">
    {/* Icon and Title */}
    <div className="relative">
      <div className="inline-flex items-center justify-center mb-6">
        <Image src={iconSrc} alt={title} width={150} height={100} className="transition-all" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-6">{title}</h3>
    </div>

    {/* Benefits Groups */}
    <div className="space-y-6 mb-8">
      {groups.map((group, index) => (
        <div key={index}>
          <h4 className="font-medium text-gray-900 mb-2 text-left">{group.title}</h4>
          <ul className="space-y-2">
            {group.benefits.map((benefit, i) => (
              <li key={i} className="flex items-start gap-2 text-gray-600">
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

    {/* Button */}
    <Button
      className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white transition-colors group"
      variant="outline"
    >
      {buttonText}
      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
    </Button>
  </div>
)

export const HowItWorksSection = () => {
  return (
    <SectionWrapper
      bgGradient
      fullHeightOnDesktop
      id="howItWorks"
      title="Cum funcționează Athlete Path?"
      subtitle="Simplu, transparent și cu impact direct în dezvoltarea sportivilor"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
        {/* Connecting Arrows for Desktop */}
        <div className="hidden lg:block absolute top-1/2 left-1/3 w-1/6 h-0.5 bg-gray-200">
          <ArrowRight className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-300 w-6 h-6" />
        </div>
        <div className="hidden lg:block absolute top-1/2 right-1/3 w-1/6 h-0.5 bg-gray-200">
          <ArrowRight className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-300 w-6 h-6" />
        </div>

        {/* Supporters Card */}
        <StepCard
          number="1"
          iconSrc="https://athletepath.pro/fans_support_icon.svg"
          title="Susține campionii de mâine"
          steps={SUPPORTER_STEPS}
          buttonText="Descoperă sportivii"
        />

        {/* Athletes Card */}
        <StepCard
          number="2"
          iconSrc="https://athletepath.pro/how_it_works_step1.svg"
          title="Dezvoltă-ți cariera sportivă"
          steps={ATHLETES_STEPS}
          buttonText="Alătură-te ca sportiv"
        />

        {/* Benefits Card */}
        <BenefitsCard
          iconSrc="https://athletepath.pro/benefits.svg"
          title="Beneficii program fondator"
          groups={[
            {
              title: 'Susținători:',
              benefits: ['Acces prioritar la evenimente', 'Badge special Founding Supporter', 'Beneficii exclusive']
            },
            {
              title: 'Sportivi:',
              benefits: ['Expunere către primii susținători', 'Suport în crearea profilului', 'Promovare preferențială']
            }
          ]}
          buttonText="Află mai multe"
        />
      </div>
    </SectionWrapper>
  )
}
