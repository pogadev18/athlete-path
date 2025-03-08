import type { Metadata } from 'next'

import { applicationName } from '@/app-config'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Despre Noi`
  }
}

export default function AboutPage() {
  return (
    <div className="container py-10 m:py-24 m:max-w-[1000px] m-auto">
      {/* Hero Section */}
      <section className="mb-12">
        <h1 className="text-4xl font-bold mb-6">Despre Noi</h1>
        <p className="mb-8">
          În fiecare sportiv de performanță există o poveste extraordinară de spus. La Athlete Path, ne-am propus să
          transformăm modul în care aceste povești prind viață și cum sportivii își pot construi drumul spre excelență.
        </p>
      </section>

      {/* Vision Section */}
      <section className="mb-12">
        <h3 className="text-2xl font-bold mb-4">Viziunea noastră</h3>
        <p className="mb-4">
          Credem într-un ecosistem sportiv în care talentul și dedicarea sunt susținute de o comunitate puternică. Ne
          imaginăm o lume în care fiecare sportiv promițător are șansa să-și atingă potențialul maxim, sprijinit de
          oameni care cred în visul său.
        </p>
        <p className="mb-4">
          Construim un model sustenabil care elimină bariere din calea performanței și conectează direct sportivii cu
          resursele necesare dezvoltării lor complete.
        </p>
        <p>
          Obiectivul nostru este să transformăm fundamental modul în care sportul de performanță este susținut în
          România, trecând de la modele fragmentate la un sistem transparent, măsurabil și accesibil tuturor talentelor
          autentice, indiferent de sportul practicat sau de regiunea din care provin.
        </p>
      </section>

      {/* Impact Section */}
      <section className="mb-12">
        <h3 className="text-2xl font-bold mb-4">Impactul nostru</h3>
        <p>
          La Athlete Path, nu construim doar o platformă, ci modelăm viitorul sportului. Credem că fiecare sportiv
          merită șansa de a străluci, iar împreună cu comunitatea noastră, facem acest lucru posibil.
        </p>
      </section>
    </div>
  )
}
