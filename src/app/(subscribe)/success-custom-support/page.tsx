'use client'

import { Suspense } from 'react'
import { redirect, useSearchParams } from 'next/navigation'
import { LinkedinIcon, InstagramIcon, ChevronLeft } from 'lucide-react'

import Confetti from '@/components/confetti'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

function CustomSupportContent() {
  const searchParams = useSearchParams()

  const paymentSucess = searchParams.get('payment_success')
  const booleanPaymentSuccess = Boolean(paymentSucess)

  if (!booleanPaymentSuccess) {
    redirect('/')
  }

  return (
    <div className="container py-10 m:py-10 m:max-w-[700px] m-auto">
      <section className="mb-12">
        <Button
          variant="link"
          className="p-0 mb-5 text-primary rounded-lg hover:text-orange-700 transition-colors font-medium hover:no-underline"
        >
          <Link href="/suport" className="flex items-center text-[16px]">
            <ChevronLeft />
            Înapoi
          </Link>
        </Button>
        <h1 className="text-4xl font-bold mb-6">Îți mulțumim pentru contribuție!</h1>
        <p className="mb-2">
          Tocmai ai făcut un pas important pentru viitorul sportului românesc. Contribuția ta ne ajută să construim
          produsul Athlete Path într-un mod optim, sustenabil și cu viziune pe termen lung.
        </p>
        <p>
          Fiecare susținere contribuie la crearea unui ecosistem care va transforma modul în care tinerii sportivi își
          pot atinge potențialul maxim, eliminând orice fel de bariere din calea performanței.
        </p>
      </section>
      <section className="mb-12">
        <h3 className="text-2xl font-bold mb-4">Rămâi conectat cu noi</h3>
        <a
          href="https://www.linkedin.com/company/athlete-path"
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-primary flex items-center gap-2 mt-4"
        >
          <LinkedinIcon className="text-primary" />
          LinkedIn
        </a>
        <a
          href="https://www.instagram.com/athletepath.pro/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-primary flex items-center gap-2 mt-4"
        >
          <InstagramIcon className="text-primary" />
          Instagram
        </a>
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
