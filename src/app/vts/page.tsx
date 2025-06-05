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
    <div className="container py-10 mx-auto max-w-6xl px-4">
      {/* Hero Section */}
      <Hero />

      {/* Assessment Overview */}
      <Overview />

      {/* Detailed Assessment Descriptions */}
      <DetailedAssessmentDescriptions />

      {/* Waiting List Section */}
      <VTSWaitingList />

      {/* Benefits Section */}
      {/* <Benefits /> */}

      {/* Pricing Section */}
      <PricingSection />

      {/* About Andrada Section */}
      <AboutAV />

      {/* Waiting List Section */}
      <VTSWaitingList />
      {/* Footer CTA */}
      {/* <section className="text-center">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl text-white p-8 md:p-12">
          <h2 className="text-3xl font-bold mb-4">Pregătit să îți optimizezi performanța mentală?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Fă primul pas către înțelegerea și îmbunătățirea punctelor tale forte psihologice, identificarea domeniilor
            de îmbunătățire și atingerea întregului tău potențial atletic.
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors">
            Începe Astăzi
          </button>
        </div>
      </section> */}
    </div>
  )
}
