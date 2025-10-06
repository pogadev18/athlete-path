import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { applicationName } from '@/app-config'
import { PARTNERS } from '@/util/constants'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Parteneri`
  }
}

export default function PartnersPage() {
  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      {/* Hero Section */}
      <section className="mb-12">
        <h1 className="mb-6">Parteneri</h1>
        <p className="mb-4">
          La Athlete Path, credem în puterea colaborării. Partenerii noștri joacă un rol esențial în susținerea
          ecosistemului sportiv românesc, oferind resurse, expertiză și oportunități sportivilor talentați.
        </p>
        <p>
          Împreună cu partenerii noștri, construim un viitor în care fiecare sportiv promițător are acces la resursele
          necesare pentru a-și atinge potențialul maxim. Dacă doriți să deveniți partener Athlete Path, vă rugăm să ne
          contactați la{' '}
          <a href="mailto:contact@athletepath.pro" className="underline text-primaryOrange hover:text-orange-700">
            contact@athletepath.pro
          </a>
        </p>
      </section>

      {/* Partners Grid Section */}
      <section>
        <h3 className="mb-8 text-center">Partenerii noștri</h3>
        <div className="grid grid-cols-1 m:grid-cols-2 l:grid-cols-3 gap-8">
          {PARTNERS.map((partner, index) => (
            <Link
              key={index}
              href={partner.website}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl shadow-md p-8 flex flex-col items-center justify-center transition-all hover:shadow-lg hover:scale-105"
            >
              <div className="relative w-full h-32 mb-4">
                <Image src={partner.logo} alt={partner.name} fill className="object-contain" />
              </div>
              <p className="text-center font-medium">{partner.name}</p>
              {partner.description && <p className="text-center text-sm mt-2">{partner.description}</p>}
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
