import { MailIcon, LinkedinIcon, InstagramIcon } from 'lucide-react'
import type { Metadata } from 'next'

import { applicationName } from '@/app-config'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Support`
  }
}

export default function SupportPage() {
  return (
    <div className="container py-10 m:py-24 m:max-w-[700px] m-auto">
      {/* Hero Section */}
      <section className="mb-12">
        <h1 className="text-4xl font-bold mb-6 leading-relaxed">Susține viitorul sportului românesc</h1>
        <h3 className="text-2xl mb-6">
          Contribuția ta ajută la construirea primei platforme de crowdfunding sportiv din România
        </h3>
        <p>
          Fondurile colectate prin această pagină sunt destinate exclusiv dezvoltării platformei Athlete Path și
          acoperirii costurilor operaționale esențiale.
        </p>
      </section>
    </div>
  )
}
