import { SectionWrapper } from './section-wrapper'
import { Coins, Calculator, AlertCircle, TrendingUp } from 'lucide-react'
import Link from 'next/link'

import React from 'react'
import { PrizePoolCalculator } from './support-flow/components/prize-pool-calculator'

// @ts-ignore
const InfoCard = ({ icon: Icon, title, children, className = '' }) => (
  <div className={`bg-white rounded-xl p-6 shadow-sm ${className}`}>
    <div className="flex gap-4 mb-4 justify-center items-center">
      <div className="flex-shrink-0 flex items-center justify-center">
        <Icon className="w-6 h-6 text-orange-700" />
      </div>
      <h3 className="text-2xl">{title}</h3>
    </div>
    {children}
  </div>
)

export const PrizePool = () => {
  return (
    <SectionWrapper
      bgGradient
      id="prizePool"
      title="Cum funcționează Prize Pool-ul?"
      subtitle="Sistemul nostru de recompense pentru susținători."
    >
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Share System */}
        <InfoCard icon={Coins} title="Share System">
          <p className="leading-relaxed">
            Pentru fiecare <span className="font-semibold">10€ investiți</span> în atleții noștri, primești{' '}
            <span className="font-semibold">1 Share în Prize Pool</span>. Shares-urile îți oferă acces permanent la
            beneficii lunare din veniturile platformei.
          </p>
        </InfoCard>

        {/* Revenue Distribution */}
        <InfoCard icon={TrendingUp} title="Distribuția Veniturilor pentru Prize Pool">
          <div className="space-y-3">
            <p>
              <span className="font-semibold">30%</span> din veniturile adiționale ale platformei sunt distribuite lunar
              către deținătorii de Shares.
            </p>
            <p>Aceste venituri provin din funcționalități premium ale platformei și alte parteneriate strategice</p>
            <div className="bg-orange-50 p-4 rounded-lg mt-4">
              <p className="font-semibold text-orange-700">
                Veniturile din campania unui atlet nu fac parte din prize pool.
              </p>
            </div>
          </div>
        </InfoCard>

        {/* Practical Example */}
        <InfoCard icon={Calculator} title="Exemplu Practic" className="bg-gray-50">
          <div className="space-y-4">
            <div className="text-center">
              <p className="font-medium mb-2">Să presupunem că:</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Investești 50€ în atletul preferat
                </li>
                <li className="flex items-center gap-2 justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Primești 5 Shares în Prize Pool
                </li>
                <li className="flex items-center gap-2 justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Venitul lunar al platformei este de 10.000€
                </li>
                <li className="flex items-center gap-2 justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Prize Pool-ul lunar: 3.000€ (30%)
                </li>
                <li className="flex items-center gap-2 justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  Total Shares în platformă: 1.000
                </li>
              </ul>
            </div>

            <div className="bg-white p-4 rounded-lg">
              <p className="font-medium mb-2">Cum se calculează câștigul tău:</p>
              <div className="space-y-2">
                <p>1. Valoarea per Share = Prize Pool ÷ Total Shares în platformă</p>
                <p className="pl-4 text-orange-700">3.000€ ÷ 1.000 shares = 3€ per share</p>
                <p className="font-medium text-orange-700">Câștigul tău lunar = 5 Shares × 3€ = 15€</p>
              </div>
            </div>
          </div>
        </InfoCard>

        {/* Important Notes */}
        <InfoCard icon={AlertCircle} title="Important de Știut">
          <ul className="space-y-2">
            <li className="flex items-center gap-2 justify-center">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span>
              <span>Shares-urile rămân active permanent</span>
            </li>
            <li className="flex items-center gap-2 justify-center">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span>
              <span>Distribuția este automată și lunară</span>
            </li>
            <li className="flex items-center gap-2 justify-center">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span>
              <span>Prize Pool-ul crește odată cu platforma</span>
            </li>
            <li className="flex items-center gap-2 justify-center">
              <span className="w-2 h-2 rounded-full bg-orange-500"></span>
              <span className="font-semibold">Nu afectează suma primită de atlet (75%)</span>
            </li>
          </ul>
        </InfoCard>
        <PrizePoolCalculator />

        {/* FAQ Link */}
        <div className="text-center mt-8">
          <Link href="#prizePool" className="block mt-4 text-orange-700 underline">
            Vezi întrebările frecvente despre Prize Pool
          </Link>
        </div>
      </div>
    </SectionWrapper>
  )
}
