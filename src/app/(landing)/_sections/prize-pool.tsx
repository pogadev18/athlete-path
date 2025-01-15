import { SectionWrapper } from './section-wrapper'
import { Coins, TrendingUp, Users, PieChart } from 'lucide-react'

import React from 'react'

export const PrizePool = () => {
  const phases = [
    {
      name: 'Faza de Lansare',
      value: '€3/Share/Lună',
      description: 'Early adopters beneficiază de potențial maxim de creștere'
    },
    {
      name: 'Faza de Creștere',
      value: '€3.75/Share/Lună',
      description: 'Platforma se extinde, beneficiile cresc'
    },
    {
      name: 'Faza de Scalare',
      value: '€4.50/Share/Lună',
      description: 'Ecosistemul atinge maturitatea'
    }
  ]

  return (
    <SectionWrapper
      id="prizePool"
      title="Cum funcționează Prize Pool-ul?"
      subtitle="Sistemul nostru de recompense pentru susținători."
    >
      {/* Main Explanation */}
      <div className="mb-12">
        <div className="flex flex-col gap-8 text-left">
          <div>
            <h3 className="text-2xl mb-2">Share System</h3>
            <p>
              Pentru fiecare 10€ investiți în atleții noștri, primești 1 Share în Prize Pool. Shares-urile îți oferă
              acces permanent la beneficii lunare din veniturile platformei.
            </p>
          </div>

          <div>
            <h3 className="text-2xl mb-2">Distribuția Veniturilor pentru Prize Pool</h3>
            <p>30% din veniturile adiționale ale platformei sunt distribuite lunar către deținătorii de Shares.</p>
            <p>Aceste venituri provin din:</p>
            <ul className="text-left list-disc">
              <li>Funcționalități premium ale platformei</li>
              <li>Parteneriate strategice</li>
              <li>Sponsorizări</li>
              <li>Vânzări în marketplace</li>
              <li>Programe speciale</li>
            </ul>
            <p className="font-bold text-left">veniturile din campania unui atlet nu fac parte din prize pool</p>
          </div>

          <div>
            <h3 className="text-2xl mb-2">Exemplu Practic</h3>
            <p>Să presupunem că:</p>
            <ul className="text-left list-disc">
              <li>Investești 50€ în atletul preferat</li>
              <li>Primești 5 Shares în Prize Pool</li>
              <li>Venitul lunar al platformei este de 10.000€</li>
              <li>Prize Pool-ul lunar: 3.000€ (30%)</li>
              <li>
                Total Shares în platformă: 1.000 (suma tuturor share-urilor deținute de toți suporterii care au investit
                în atleți)
              </li>
            </ul>
            <p>Cum se calculează câștigul tău:</p>
            <p>
              1. Valoarea per Share = Prize Pool ÷ Total Shares în platformă <br /> 3.000€ ÷ 1.000 shares = 3€ per share
            </p>
            <p>Câștigul tău lunar = 5 Shares × 3€ = 15€</p>
          </div>

          <div>
            <h3 className="text-2xl mb-2">Important de Știut</h3>
            <ul className="text-left list-disc">
              <li>Shares-urile rămân active permanent</li>
              <li>Distribuția este automată și lunară</li>
              <li>Prize Pool-ul crește odată cu platforma</li>
              <li className="font-bold">Nu afectează suma primită de atlet (75%)</li>
            </ul>
          </div>
        </div>
        <p>intrebari frecvente despre Prize Pool</p>
      </div>
    </SectionWrapper>
  )
}
