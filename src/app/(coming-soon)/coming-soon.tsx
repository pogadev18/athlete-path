import { ComingSoonHeader } from '@/app/(coming-soon)/header'
import { NewsletterForm } from '@/app/(coming-soon)/newsletter-form'
import Image from 'next/image'

const introText = ''

export function ComingSoon() {
  return (
    <>
      <section className="relative pt-12 min-h-screen gap-8 ">
        <div className="flex items-center justify-center flex-col">
          <ComingSoonHeader />
          <p className="mb-5 font-bold text-center px-5">
            Fii la curent cu lansarea platformei. Abonează-te la newsletter-ul nostru <br className="hidden l:block" />
            și primești notificări despre lansare și promoții.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </>
  )
}
