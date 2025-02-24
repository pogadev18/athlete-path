import { MailIcon } from 'lucide-react'
import type { Metadata } from 'next'

import { appConfig, applicationName } from '@/app-config'
import { redirect } from 'next/navigation'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Contact`
  }
}

export default function ContactPage() {
  if (appConfig.mode === 'comingSoon') {
    redirect('/')
  }

  return (
    <div className="container py-10 m:py-24 m:max-w-[700px] m-auto">
      {/* Hero Section */}
      <section className="mb-12">
        <h1 className="text-4xl font-bold mb-6">Contact</h1>
        <p>
          Cel mai simplu mod de a intra în contact cu noi este să ne trimiți un email la adresa de mai jos. Îndată ce
          primim mesajul tău, un reprezentant al echipei noastre va lua legătura cu tine pentru a discuta mai multe
          detalii.
        </p>
        <a href="mailto:contact@athletepath.pro" className="underline text-primary flex items-center gap-2 mt-4">
          <MailIcon className="text-primary" />
          contact@athletepath.pro
        </a>
      </section>
    </div>
  )
}
