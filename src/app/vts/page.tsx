import type { Metadata } from 'next'
import { applicationName } from '@/app-config'

import { VTSWaitingList } from '@/app/vts/components/vts-waiting-list'
import { Overview } from './components/overview'
import { DetailedAssessmentDescriptions } from './components/detailed-assessment-descriptions'
import { AboutAV } from './components/about-av'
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
      <section className="text-center mb-16">
        <div className="max-w-4xl mx-auto">
          <h1>Evaluare psihologică completă</h1>
          <h3 className="my-6">
            În parteneriat cu <span className="font-semibold">Andrada Vincze</span>, specialist în psihologie sportivă
            aplicată
          </h3>
          <p>
            Pentru a susține performanța durabilă și sănătoasă în sportul de elită, este esențial să înțelegem nu doar
            abilitățile cognitive și trăsăturile de personalitate ale sportivilor, ci și bunăstarea lor psihologică și
            echilibrul dintre stres și recuperare.
          </p>
        </div>
      </section>

      {/* Assessment Overview */}
      <Overview />

      {/* Detailed Assessment Descriptions */}
      <DetailedAssessmentDescriptions />

      {/* Waiting List Section */}
      <VTSWaitingList />

      {/* Benefits Section */}
      {/* <Benefits /> */}

      {/* Pricing Section */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Pachete de Evaluare</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Individual Test */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-gray-200 hover:border-blue-300 transition-colors">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Evaluare Individuală</h3>
            <div className="mb-6">
              <span className="text-3xl font-bold text-gray-900">€75</span>
              <span className="text-gray-600 ml-2">per test</span>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-gray-700">Alegerea dintre SFTEAM, SMHAT-1, sau RESTQ-S72</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-gray-700">Raport individual detaliat</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-gray-700">Interpretare profesională</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-gray-700">Recomandări pentru dezvoltare</span>
              </li>
            </ul>
            <button className="w-full bg-gray-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-gray-700 transition-colors">
              Selectează Test Individual
            </button>
          </div>

          {/* Complete Battery - Highlighted */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-blue-500 relative transform scale-105">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                Cel mai popular
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Bateria Completă de Evaluare</h3>
            <div className="mb-6">
              <span className="text-3xl font-bold text-gray-900">€180</span>
              <span className="text-gray-600 ml-2">toate cele trei teste</span>
              <div className="text-sm text-green-600 font-semibold">Economisești €45!</div>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-gray-700">Toate cele trei evaluări (SFTEAM + SMHAT-1 + RESTQ-S72)</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-gray-700">Raport integrat comprehensiv</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-gray-700">Sesiune de consultanță cu expert</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-gray-700">Plan personalizat de dezvoltare</span>
              </li>
            </ul>
            <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Obține Bateria Completă
            </button>
          </div>

          {/* Team Package */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-gray-200 hover:border-purple-300 transition-colors">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Pachet pentru Echipă</h3>
            <div className="mb-6">
              <span className="text-3xl font-bold text-gray-900">€150</span>
              <span className="text-gray-600 ml-2">per sportiv</span>
              <div className="text-sm text-purple-600 font-semibold">Minim 5 sportivi</div>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-gray-700">Bateria completă pentru fiecare sportiv</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-gray-700">Raport individual + dinamica echipei</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-gray-700">Sesiune de consultanță de grup</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-gray-700">Strategii de dezvoltare a echipei</span>
              </li>
            </ul>
            <button className="w-full bg-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-purple-700 transition-colors">
              Contactează pentru Prețul Echipei
            </button>
          </div>
        </div>
      </section>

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
