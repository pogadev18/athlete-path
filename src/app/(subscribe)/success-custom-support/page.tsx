'use client'

import { Suspense } from 'react'

import Confetti from '@/components/confetti'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

function CustomSupportContent() {
  return (
    <div className="container py-10 m:py-10 m:max-w-[1000px] m-auto">
      <section className="mb-12">
        <Button
          variant="link"
          className="p-0 mb-5 text-primary rounded-lg hover:text-orange-700 transition-colors font-medium hover:no-underline"
        >
          <Link href="/#athletes" className="flex items-center text-[16px]">
            <ChevronLeft />
            Înapoi la campanii
          </Link>
        </Button>
        <h1 className="text-4xl font-bold mb-6">Mulțumim pentru susținere</h1>
        <p className="mb-2">Plata ta a fost procesată cu succes.</p>
      </section>

      <Confetti />
    </div>
  )
}

export default function CustomSupportSuccess() {
  return (
    <Suspense>
      <CustomSupportContent />
    </Suspense>
  )
}
