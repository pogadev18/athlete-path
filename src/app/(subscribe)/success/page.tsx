'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense, useState } from 'react'
import { SubstackSubscribe } from '@/components/substack-subscribe'

import Confetti from '@/components/confetti'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { LinkedinIcon, InstagramIcon, ChevronLeft, PlayCircle } from 'lucide-react'
import { FaqSection } from '@/app/(landing)/_sections/faq'
import { SUCCESS_PAGE_FAQS_SECTION } from '@/util/constants'
import { CanvasCertificate } from '@/components/digital-support-certificate'
import { VideoPopup } from '@/components/intro-video'
import { env } from '@/env'

function PageContent() {
  const searchParams = useSearchParams()
  const athleteName = searchParams.get('athleteName')
  const numberOfAthletes = athleteName?.includes('și') ? 2 : 1
  const [isThankYouVideoOpen, setIsThankYouVideoOpen] = useState(false)

  const athleteSport = searchParams.get('athleteSport')

  return (
    <div className="container py-10 m:py-10 m:max-w-[1000px] m-auto">
      <section className="mb-12">
        <Button
          variant="link"
          className="p-0 mb-5 text-primaryOrange rounded-lg hover:text-orange-700 transition-colors font-medium hover:no-underline"
        >
          <Link href="/athletes?active_campaign=true" className="flex items-center text-[16px]">
            <ChevronLeft />
            Înapoi la atleți
          </Link>
        </Button>
        <h1 className="mb-6">Mulțumim pentru susținere</h1>

        <div className="mb-8">
          <p className="mb-4">Avem un mesaj special pentru tine. Apasă play pentru a viziona video-ul de mulțumire:</p>
          <div
            className="aspect-video bg-gray-200 rounded-lg overflow-hidden relative group cursor-pointer max-w-2xl"
            onClick={() => setIsThankYouVideoOpen(true)}
          >
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
              <PlayCircle className="h-20 w-20 text-white" />
            </div>
            <img
              src={`${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/misc/intro_video_thumb.png`}
              alt="Video de mulțumire Athlete Path"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <p className="mb-2">
          Plata ta a fost procesată cu succes.
          {athleteName && (
            <span>
              <span className="font-bold">&nbsp;{athleteName}</span> îți{' '}
              {numberOfAthletes === 2 ? 'mulțumesc' : 'mulțumește'} pentru susținere!
            </span>
          )}
        </p>
        <p>Contribuția ta tocmai a adus un sportiv mai aproape de visul său. 🏆</p>
      </section>
      <section className="mb-12">
        <h3 className="mb-4">Certificatul tău de susținere</h3>
        <p className="mb-6">
          Personalizează-ți certificatul adăugând numele tău în câmpul de mai jos și descarcă-l (.png). Distribuie-l
          apoi pe rețelele tale sociale pentru a inspira și alți susținători. Fiecare share crește vizibilitatea
          sportivilor noștri și le oferă șansa unui viitor mai bun în sport!
        </p>
        <CanvasCertificate
          numberOfAthletes={numberOfAthletes}
          athleteName={athleteName || ''}
          athleteSport={athleteSport || ''}
          initialSupporterName=""
        />
      </section>

      <section className="mb-12">
        <h3 className="mb-4">Impactul susținerii tale</h3>
        <ul className="list-disc pl-8">
          <li>
            80% din sumă merge direct către {numberOfAthletes === 2 ? 'sportivii' : 'sportivul'} pe care{' '}
            {numberOfAthletes === 2 ? 'i-ai' : 'l-ai'} susținut
          </li>
          <li>Contribui la construirea unui ecosistem sportiv transparent în România</li>
        </ul>
      </section>

      <section className="mb-5">
        <h2>Următorii pași</h2>
      </section>
      <section className="mb-12">
        <h3 className="mb-4">Sistem de beneficii în dezvoltare</h3>
        <p>
          Sistemul complet de beneficii (updates, video personalizat, invitații la competiții, etc.) va fi implementat
          în următoarele iterații ale platformei. Lucrăm la:
        </p>
        <ul className="list-disc pl-8 mb-4">
          <li>Crearea conturilor personalizate pentru susținători</li>
          <li>Sistemul de livrare a beneficiilor digitale și fizice</li>
          <li>Dashboard-ul de urmărire a progresului sportivilor susținuți</li>
        </ul>
        <p>Te vom ține la curent prin email cu toate noutățile despre:</p>
        <ul className="list-disc pl-8">
          <li>Evoluția sportivului pe care l-ai susținut</li>
          <li>Dezvoltarea platformei și noile funcționalități</li>
        </ul>
      </section>

      {/* Newsletter */}
      <div className="border-t border-gray-800 py-8">
        <h3 className="text-center mb-4">Te poti abona la newsletter aici</h3>

        <div className="max-w-md mx-auto text-center">
          <p className="font-bold mb-4">Fii la curent cu ultimele noutăți</p>
          <SubstackSubscribe bgWhite={false} />
        </div>
      </div>
      <section className="mb-12">
        <h3 className="mb-4">Rămâi conectat cu noi</h3>
        <a
          href="https://www.linkedin.com/company/athlete-path"
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-primaryOrange flex items-center gap-2 mt-4"
        >
          <LinkedinIcon className="text-primaryOrange" />
          LinkedIn
        </a>
        <a
          href="https://www.instagram.com/athletepath.pro/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-primaryOrange flex items-center gap-2 mt-4"
        >
          <InstagramIcon className="text-primaryOrange" />
          Instagram
        </a>
      </section>
      <section>
        <FaqSection sections={SUCCESS_PAGE_FAQS_SECTION} />
        <Button
          variant="link"
          className="block m-auto bg-primaryOrange text-white rounded-lg hover:bg-orange-700 transition-colors font-medium hover:no-underline"
        >
          <Link href="/athletes?active_campaign=true">Înapoi la campanii</Link>
        </Button>
      </section>
      <Confetti />
      {/* Video Popup */}
      <VideoPopup isOpen={isThankYouVideoOpen} onClose={() => setIsThankYouVideoOpen(false)} videoId="WE-wvt-hkq0" />
    </div>
  )
}

export default function SuccessPage() {
  return (
    <Suspense>
      <PageContent />
    </Suspense>
  )
}
