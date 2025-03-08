import { MailIcon, LinkedinIcon, InstagramIcon } from 'lucide-react'
import type { Metadata } from 'next'

import { applicationName } from '@/app-config'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Contact`
  }
}

export default function ContactPage() {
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
    </div>
  )
}
