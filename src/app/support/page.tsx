import type { Metadata } from 'next'

import { applicationName } from '@/app-config'
import { CustomSupport } from '@/components/custom-support'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Support`
  }
}

export default function SupportPage() {
  return (
    <div className="container py-10  m:max-w-[700px] m-auto">
      {/* Hero Section */}
      <section className="mb-5">
        <h1 className="text-4xl font-bold mb-6">Susține viitorul sportului românesc</h1>
        {/* <h3 className="text-2xl mb-6">
          Contribuția ta ajută la construirea primei platforme de crowdfunding sportiv din România
        </h3> */}
        <ul className="list-disc pl-7">
          <li>Suport pentru costuri operaționale și dezvoltare</li>
          <li>Construirea unei comunități în jurul sportivilor tineri</li>
          <li>Ecosistem complet de dezvoltare sportivă </li>
        </ul>
        <Link href="/#roadmap" className="flex gap-2 items-center text-primary underline mt-5">
          Descoperă roadmap-ul nostru
          <ChevronRight />
        </Link>
      </section>
      <CustomSupport />
    </div>
  )
}
