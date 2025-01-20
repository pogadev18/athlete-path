import { ComingSoon } from '@/app/(coming-soon)/coming-soon'

import { HeroSection } from '@/app/(landing)/_sections/hero'
// import { NewsletterSection } from '@/app/(landing)/_sections/newsletter'

import { appConfig } from '@/app-config'
import { getUserPlanUseCase } from '@/use-cases/subscriptions'
import { getCurrentUser } from '@/lib/session'
import { Maintenance } from '../maintenance'
import { AthletesSection } from './_sections/athletes'
import { HowItWorksSection } from './_sections/how-it-works'
import { TrustAndTransparency } from './_sections/trust-and-transparency'
import { FaqSection } from './_sections/faq'
import { RevenueModel } from './_sections/revenue-model'
import { RoadMap } from './_sections/roadmap'
import { BackToTopArrow } from './back-to-top-arrow'
import { PrizePool } from './_sections/prize-pool'

export default async function Home() {
  if (appConfig.mode === 'comingSoon') {
    return <ComingSoon />
  }

  if (appConfig.mode === 'maintenance') {
    return <Maintenance />
  }

  if (appConfig.mode === 'live') {
    const user = await getCurrentUser()
    const hasSubscription = user ? (await getUserPlanUseCase(user.id)) !== 'free' : false

    return (
      <div>
        <HeroSection />
        <HowItWorksSection />
        <PrizePool />
        <AthletesSection />
        <TrustAndTransparency />
        <RoadMap />
        <RevenueModel />
        <FaqSection />
        <BackToTopArrow sectionLink="#hero" />
      </div>
    )
  }
}
