import { ComingSoon } from '@/app/(coming-soon)/coming-soon'
import type { Metadata } from 'next'
import { applicationName, appConfig } from '@/app-config'

import { HeroSection } from '@/app/(landing)/_sections/hero'

import { Maintenance } from '../maintenance'
import { AthletesSection } from './_sections/athletes'
import { HowItWorksSection } from './_sections/how-it-works'
import { TrustAndTransparency } from './_sections/trust-and-transparency'
import { FaqSection } from './_sections/faq'
import { RevenueModel } from './_sections/revenue-model'
import { RoadMap } from './_sections/roadmap'

import { BackToTopArrow } from './back-to-top-arrow'
import { HOME_FAQS_SECTIONS } from '@/util/constants'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Acasă`
  }
}

export default async function Home() {
  if (appConfig.mode === 'comingSoon') {
    return <ComingSoon />
  }

  if (appConfig.mode === 'maintenance') {
    return <Maintenance />
  }

  if (appConfig.mode === 'live') {
    // const user = await getCurrentUser()
    // const hasSubscription = user ? (await getUserPlanUseCase(user.id)) !== 'free' : false

    {
      /* TODO:
      - calculate stripe commisions and the platform comissions when showing the progress of the campaign
      - create other cards for payments (1, 3, 5 EUR) or think about a custom amount together with stripe
      - create an athelte page for the campaing
      - fix the html inside the FAQS on home page
      */
    }

    return (
      <div>
        <HeroSection />
        <AthletesSection />
        <HowItWorksSection />
        <TrustAndTransparency />
        <RoadMap />
        <RevenueModel />
        <FaqSection sections={HOME_FAQS_SECTIONS} />
        <BackToTopArrow sectionLink="#hero" />
      </div>
    )
  }
}
