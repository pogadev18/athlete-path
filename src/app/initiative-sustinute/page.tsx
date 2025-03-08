import type { Metadata } from 'next'

import { applicationName } from '@/app-config'
import { WeSupportProjectsCard } from '@/components/we-support-projects-card'
import { SUPPORTED_PROJECTS } from '@/util/constants'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Inițiative susținute`
  }
}

export default function InitiativeSustinute() {
  const { bucatariaSportivilor } = SUPPORTED_PROJECTS

  return (
    <div className="container py-10 m:py-24 m:max-w-[1000px] m-auto">
      <section className="mb-12">
        <h1 className="text-4xl font-bold mb-6">Inițiative susținute</h1>
        <p className="mb-4">
          La Athlete Path credem în puterea comunității și în impactul eforturilor colective. Pe această pagină,
          celebrăm și susținem inițiativele care împărtășesc viziunea noastră de a transforma sportul românesc.
        </p>
        <p className="mb-4">
          Aceste proiecte, conduse de oameni pasionați și dedicați, completează misiunea noastră de a crea un ecosistem
          sportiv mai puternic și mai accesibil. Fiecare dintre aceste inițiative abordează provocări diferite din
          universul sportiv, de la nutriție la educație, de la echipament la susținere emoțională.
        </p>
        <p>
          Împreună, formăm o rețea de sprijin pentru tinerii sportivi, multiplicând impactul individual și construind o
          comunitate care crede în potențialul extraordinar al talentelor românești.
        </p>
      </section>

      <section className="space-y-12">
        <h3 className="text-2xl font-bold mb-4">Proiecte pe care le susținem</h3>

        <WeSupportProjectsCard
          title={bucatariaSportivilor.title}
          subtitle={bucatariaSportivilor.subtitile}
          content={bucatariaSportivilor.content}
          imageSrc={bucatariaSportivilor.imageSrc}
          tags={bucatariaSportivilor.tags}
          benefits={bucatariaSportivilor.benefits}
          ctaText={bucatariaSportivilor.ctaText}
          ctaLink={bucatariaSportivilor.ctaLink}
          visitText={bucatariaSportivilor.visitText}
          visitLink={bucatariaSportivilor.visitLink}
        />
      </section>
    </div>
  )
}
