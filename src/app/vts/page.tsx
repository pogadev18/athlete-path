import type { Metadata } from 'next'
import { applicationName } from '@/app-config'

import { VTSWaitingList } from '@/app/vts/components/vts-waiting-list'
import { Overview } from './components/overview'
import { DetailedAssessmentDescriptions } from './components/detailed-assessment-descriptions'
import { AboutAV } from './components/about-av'
import { Hero } from './components/hero'
import { PricingSection } from './components/pricing'
// import { Benefits } from './components/benefits'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | VTS - Evaluare Psihologică pentru Sportivi`,
    description:
      'Baterie de evaluare psihologică comprehensivă pentru sportivii de elită incluzând testele SFTEAM, SMHAT-1, și RESTQ-S72.'
  }
}

export default function VTSPage() {
  return (
    <div className="container py-10 mx-auto max-w-6xl">
      {/* Hero Section */}
      <Hero />

      {/* Assessment Overview */}
      <Overview />
      {/* Waiting List Section */}
      <VTSWaitingList
        emailLabel="email"
        emailLabelId="email"
        phoneLabel="phone"
        phoneLabelId="phone"
        termsLabel="terms"
        termsLabelId="terms"
      />

      {/* Detailed Assessment Descriptions */}
      <DetailedAssessmentDescriptions />


      {/* Pricing Section */}
      <PricingSection />

      {/* About Andrada Section */}
      <AboutAV />

      {/* Waiting List Section */}
      <VTSWaitingList
        emailLabel="email2"
        emailLabelId="email2"
        phoneLabel="phone2"
        phoneLabelId="phone2"
        termsLabel="terms2"
        termsLabelId="terms2"
      />
      {/* Footer CTA */}

    </div>
  )
}
