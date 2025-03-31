import type { Metadata } from 'next'

import { applicationName } from '@/app-config'
import { CustomSupport } from '@/components/custom-support'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { redirect } from 'next/navigation'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Suport`
  }
}

export default function SupportPage() {
  redirect('/')
  return (
    <div className="container py-10  m:max-w-[700px] m-auto">
      {/* Hero Section */}
      <section className="mb-5">
        <h1 className="mb-6">Susține viitorul sportului românesc</h1>

        <ul className="list-disc pl-7">
          <li>Suport pentru costuri operaționale și dezvoltare</li>
          <li>Construirea unei comunități în jurul sportivilor tineri</li>
          <li>Ecosistem complet de dezvoltare sportivă </li>
        </ul>
        <Link
          href="/#roadmap"
          className="flex gap-2 items-center text-primaryOrange hover:text-orange-700 underline mt-5"
        >
          Vezi roadmap-ul nostru
          <ChevronRight />
        </Link>
      </section>
      <CustomSupport />
    </div>
  )
}
