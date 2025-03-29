import type { FC } from 'react'
import { ShieldCheck } from 'lucide-react'
import Image from 'next/image'
import { env } from '@/env'

import { SectionWrapper } from './section-wrapper'
import { SubstackSubscribe } from '@/components/substack-subscribe'

const trustPoints = [
  {
    iconSrc: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/svg/icons/percentage.svg`,
    title: '80% din fonduri direct către sportiv',
    description:
      'Majoritatea fondurilor strânse sunt direcționate către dezvoltarea sportivului, asigurând un impact maxim. Restul de 20% acoperă costurile operaționale pentru susținerea platformei. Pentru transparență totală, toate rapoartele financiare sunt publicate.'
  },
  {
    iconSrc: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/svg/icons/updates.svg`,
    title: 'Actualizări regulate despre progres',
    description: 'Urmărește evoluția sportivilor și vezi cum contribuția ta face diferența în timp real.'
  },
  {
    iconSrc: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/svg/icons/secured.svg`,
    title: 'Sistem de plăți securizat',
    description: 'Toate tranzacțiile sunt protejate și procesate în siguranță prin platforma Stripe.'
  }
]

type TrustPointProps = {
  iconSrc: string
  title: string
  description: string
}

const TrustPoint: React.FC<TrustPointProps> = ({ iconSrc, title, description }) => (
  <div className="flex flex-col items-center text-center p-6 rounded-xl  hover:shadow-md transition-all">
    <div className="mb-4">
      <Image src={iconSrc} alt={title} width={100} height={100} className="transition-all" />
    </div>
    <h3 className="text-2xl mb-2">{title}</h3>
    <p>{description}</p>
  </div>
)

export const TrustAndTransparency: FC = () => {
  return (
    <SectionWrapper id="trust" title="Transparență totală în sprijinul sportivilor">
      {/* Trust points grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {trustPoints.map((point, index) => (
          <TrustPoint key={index} iconSrc={point.iconSrc} title={point.title} description={point.description} />
        ))}
      </div>

      {/* Additional trust indicators */}
      <div className="flex flex-wrap justify-center items-center gap-8 pt-8 border-t border-gray-200">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-orange-700" />
          <span className="text-sm">Verified by Stripe</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-orange-700" />
          <span className="text-sm">SSL Secure Payment</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-orange-700" />
          <span className="text-sm">GDPR Compliant</span>
        </div>
      </div>

      <div className="py-5 px-4 l:px-0 l:w-[550px] mx-auto rounded-md my-10 shadow-md">
        <div className="max-w-md mx-auto">
          <p className="font-bold mb-4 text-left">Fii la curent cu ultimele noutăți</p>
          <p className="text-left text-sm text-[15px]">
            Abonează-te la acest newsletter pentru a primi actualizări despre:
          </p>
          <ul className="text-left list-disc pl-5 text-[15px]">
            <li>Poveștile impresionante ale sportivilor noștri</li>
            <li>Progresul platformei și noi funcționalități</li>
            <li>Oportunități de implicare și sprijin</li>
          </ul>
          <SubstackSubscribe />
        </div>
      </div>
    </SectionWrapper>
  )
}
