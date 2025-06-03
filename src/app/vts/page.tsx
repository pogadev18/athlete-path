import type { Metadata } from 'next'
import { applicationName } from '@/app-config'

import { VTSWaitingList } from '@/app/vts/components/vts-waiting-list'
import { Overview } from './components/overview'
import { DetailedAssessmentDescriptions } from './components/detailed-assessment-descriptions'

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
          <h1>Evaluare psihologică comprehensivă</h1>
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

      {/* Waiting List Section */}
      {/* <VTSWaitingList /> */}

      {/* Detailed Assessment Descriptions */}
      <DetailedAssessmentDescriptions />

      {/* Benefits Section */}
      <section className="mb-16">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl text-white p-8 md:p-12">
          <h2 className="text-3xl font-bold mb-8 text-center">De ce să alegi bateria noastră de evaluare?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="font-semibold mb-2">Comprehensivă</h3>
              <p className="text-sm text-blue-100">Evaluare completă a factorilor mentali, fizici și de performanță</p>
            </div>
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔬</span>
              </div>
              <h3 className="font-semibold mb-2">Științifică</h3>
              <p className="text-sm text-blue-100">Instrumente validate cu fiabilitate și acuratețe dovedite</p>
            </div>
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👥</span>
              </div>
              <h3 className="font-semibold mb-2">Condusă de experți</h3>
              <p className="text-sm text-blue-100">Realizată de profesioniști calificați în psihologie sportivă</p>
            </div>
            <div className="text-center">
              <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="font-semibold mb-2">Actionabilă</h3>
              <p className="text-sm text-blue-100">Perspective clare și recomandări pentru îmbunătățire</p>
            </div>
          </div>
        </div>
      </section>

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
      <section className="mb-16">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Despre partenerul nostru</h2>
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-1">
                <div className="bg-blue-100 rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-4">
                  <span className="text-blue-600 font-bold text-4xl">AV</span>
                </div>
              </div>
              <div className="md:col-span-2">
                <h2 className="mb-2">Andrada Vincze</h2>
                <h3 className="mb-4">Psiholog sportiv</h3>
                <p className="mb-4">
                  Andrada Vincze este specialist în psihologie sportivă aplicată și a început să lucreze cu sportivi din
                  2016. Ea lucrează cu sportivi, antrenori și părinți în diferite formate. În sesiuni individuale,
                  sesiuni de grup sau ateliere, ea este dedicată să facă călătoria prin mediul sportiv mai ordonată și
                  mai sănătoasă pentru toată lumea. Definiția succesului pentru ea înglobează sănătatea mintală,
                  dezvoltarea umană și relațiile sănătoase pe lângă medalii și meciuri câștigate.
                </p>
                <p className="mb-4">
                  Andrada a fost o sportivă de performanță și membră a echipei naționale de tenis de masă în anii ei de
                  juniori. Ulterior, a obținut o dublă diplomă de licență, în educație fizică și sport și în psihologie,
                  un master în psihologie și în prezent este doctorand la Universitatea din București, Facultatea de
                  Psihologie și Științe ale Educației. Îmbinând cele două domenii, sport și psihologie, îi aduce
                  bucurie!
                </p>
                <p>
                  Ceea ce iubește în slujba ei sunt schimbările pozitive mici, dar vizibile; lucrurile mărunte pe care
                  ieri nu le-au stăpânit oamenii cu care lucrează, dar care acum sunt la locul lor. Ea îmbină munca sa
                  practică cu cercetarea pentru a realiza cele mai eficiente intervenții.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="text-center">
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
      </section>
    </div>
  )
}
