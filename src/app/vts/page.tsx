import type { Metadata } from 'next'
import { applicationName } from '@/app-config'

import { VTSWaitingList } from '@/app/vts/components/vts-waiting-list'
import { Overview } from './components/overview'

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
      <VTSWaitingList />

      {/* Detailed Assessment Descriptions */}
      <section className="mb-16 space-y-12">
        {/* SFTEAM */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-blue-600 text-white p-6">
            <h3 className="text-2xl font-bold mb-2">SFTEAM - Success Factor Team Sport</h3>
            <p className="text-blue-100">Instrument psihologic validat științific</p>
          </div>
          <div className="p-8">
            <div className="space-y-6">
              <p className="text-gray-700 leading-relaxed">
                SFTEAM este un instrument psihologic validat științific, dezvoltat pentru măsurarea Factorilor de Succes
                pentru sporturile de echipă. Acesta evaluează caracteristicile psihologice și comportamentale ale
                sportivilor care sunt asociate cu performanța în sporturile de echipă, inclusiv aspecte precum
                abilitatea de a lucra în echipă, reziliența, motivația, gestionarea stresului și alți factori importanți
                pentru performanțele sportive excelente.
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Ce măsoară:</h4>
                  <p className="text-gray-700 mb-4">
                    Instrumente care evaluează de obicei aspecte cognitive și factori de personalitate relevanți pentru
                    performanță, abordând factori cognitivi fundamentali precum flexibilitatea, inhibiția cognitivă și
                    abilitatea de a procesa informația.
                  </p>
                  <p className="text-gray-700">
                    Varianta specifică pentru sporturile de echipă evaluează de obicei aspecte cognitive și factori de
                    personalitate relevanți pentru performanță, abordând factori cognitivi fundamentali precum
                    flexibilitatea, inhibiția cognitivă și abilitatea de a procesa informația.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Detalii evaluare:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      96 de întrebări distribuite pe dimensiuni variate
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      Durata aproximativă de completare 20-25 de minute
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      Validat pentru sportivii de echipă cu vârsta de 14 ani și peste
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SMHAT-1 */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-green-600 text-white p-6">
            <h3 className="text-2xl font-bold mb-2">SMHAT-1 - Screening Mental Health Tool</h3>
            <p className="text-green-100">Instrument de screening pentru sănătatea mentală</p>
          </div>
          <div className="p-8">
            <div className="space-y-6">
              <p className="text-gray-700 leading-relaxed">
                SMHAT-1 este un instrument de screening pentru sănătatea mentală, dezvoltat de Comitetul Olimpic
                Internațional pentru a sprijini sportivii de toate nivelurile în identificarea precoce a problemelor de
                sănătate mentală sau a factorilor de risc. Instrumentul acoperă domenii precum anxietatea, depresia,
                tulburările alimentare și alte probleme care pot afecta bunăstarea generală a unui sportiv.
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Obiective principale:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      Identificarea precoce a simptomelor de sănătate mentală
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      Evaluarea factorilor de risc psihologic
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      Ghidarea către resurse de sprijin profesional când este necesar
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Caracteristici cheie:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      Instrument validat științific și fiabil
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      Evaluare confidențială și profesională
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      Recomandări actionabile pentru sprijin
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RESTQ-S72 */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-purple-600 text-white p-6">
            <h3 className="text-2xl font-bold mb-2">RESTQ-S72 - Recovery-Stress Questionnaire</h3>
            <p className="text-purple-100">Chestionar pentru evaluarea stresului și recuperării</p>
          </div>
          <div className="p-8">
            <div className="space-y-6">
              <p className="text-gray-700 leading-relaxed">
                RESTQ-Sport 72 este un instrument de evaluare psihologică validat, utilizat pentru a evalua echilibrul
                dintre stres și recuperare la sportivi. Acesta măsoară stresul și capacitatea de recuperare a unei
                persoane în diverse domenii ale vieții, precum antrenamentul, viața socială, performanța sportivă și
                bunăstarea generală.
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Ce analizează:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">•</span>
                      Nivelurile de stres în multiple domenii ale vieții
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">•</span>
                      Capacitățile și strategiile de recuperare
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">•</span>
                      Echilibrul dintre stres și recuperare
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">•</span>
                      Identificarea factorilor de risc și resurselor protectoare
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Structura evaluării:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">•</span>
                      72 de întrebări care acoperă 18 dimensiuni
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">•</span>
                      Evaluează ultimele 3 zile și 3 nopți
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">•</span>
                      Instrument validat pentru sportivi
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">•</span>
                      Recomandări personalizate de dezvoltare
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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
