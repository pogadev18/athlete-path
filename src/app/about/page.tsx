import { Card, CardContent } from '@/components/ui/card'
import type { Metadata } from 'next'

import { appConfig, applicationName } from '@/app-config'
import { redirect } from 'next/navigation'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Despre Noi`
  }
}

export default function AboutPage() {
  if (appConfig.mode === 'comingSoon') {
    redirect('/')
  }

  return (
    <div className="container py-10 m:py-24 m:max-w-[1000px] m-auto">
      {/* Hero Section */}
      <section className="mb-12">
        <h1 className="text-4xl font-bold mb-6">Despre Noi</h1>
        <p className="mb-8">
          În fiecare sportiv de performanță există o poveste extraordinară de spus. La Athlete Path, ne-am propus să
          transformăm modul în care aceste povești prind viață și cum sportivii își pot construi drumul spre excelență.
        </p>
      </section>

      {/* Vision Section */}
      <section className="mb-12">
        <h3 className="text-2xl font-bold mb-4">Viziunea noastră</h3>
        <p>
          Credem într-un ecosistem sportiv în care talentul și dedicarea sunt susținute de o comunitate puternică. Ne
          imaginăm o lume în care fiecare sportiv promițător are șansa să-și atingă potențialul maxim, sprijinit de
          oameni care cred în visul său.
        </p>
      </section>

      {/* Journey Section */}
      <section className="mb-12">
        <h3 className="text-2xl font-bold mb-6">Drumul nostru spre excelență</h3>

        <div className="space-y-8">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-2xl font-bold mb-4">Lansarea platformei (2025 Q2)</h3>
              <p className="mb-4">
                Primul nostru pas este crearea unui pod direct între sportivi și susținătorii lor. Platforma noastră
                revoluționează modul în care sportivii pot fi sprijiniți în drumul lor spre performanță, oferind o
                conexiune directă și transparentă cu comunitatea lor de suporteri.
              </p>
              <p>
                Pentru primii noștri utilizatori, pregătim o experiență unică și privilegii exclusive. Credem în puterea
                comunității și vom construi împreună cu membrii fondatori un ecosistem în care fiecare voce contează și
                fiecare contribuție face diferența.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h3 className="text-2xl font-bold mb-4">Evoluție și performanță (2025 Q3)</h3>
              <p className="mb-4">
                Succesul în sport înseamnă mai mult decât antrenament fizic. De aceea, în a doua etapă ne concentrăm pe
                dezvoltarea holistică a sportivilor noștri:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Colaborăm cu nutriționiști de top pentru planuri personalizate de alimentație</li>
                <li>Oferim suport psihologic și coaching mental pentru performanță optimă</li>
                <li>Dezvoltăm programe educaționale specifice pentru gestionarea finanțelor</li>
                <li>Creăm o bază de resurse completă pentru dezvoltarea continuă</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h3 className="text-2xl font-bold mb-4">Creștere și promovare (2025 Q4)</h3>
              <p className="mb-4">În această etapă, extindem orizonturile și oportunitățile pentru sportivii noștri:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Construim parteneriate media strategice pentru a crește vizibilitatea sportivilor</li>
                <li>Dezvoltăm un marketplace exclusiv pentru oportunități de sponsorizare</li>
                <li>Implementăm un sistem inovator de asistență pentru burse sportive</li>
                <li>Introducem protocoale specializate pentru prevenirea accidentărilor și recuperare optimă</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <h3 className="text-2xl font-bold mb-4">Ecosistem complet (2026 Q1)</h3>
              <p className="mb-4">Viziunea noastră culminează cu crearea unui ecosistem sportiv complet:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Deschidem porțile către competiții internaționale prin parteneriate strategice</li>
                <li>Implementăm sisteme avansate de monitorizare a progresului sportivilor</li>
                <li>
                  Lansăm un program de mentorat cu sportivi de elită, conectând generațiile viitoare cu modelele lor
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Impact Section */}
      <section className="mb-12">
        <h3 className="text-2xl font-bold mb-4">Impactul nostru</h3>
        <p>
          La Athlete Path, nu construim doar o platformă - modelăm viitorul sportului. Credem că fiecare sportiv merită
          șansa de a străluci, iar împreună cu comunitatea noastră, facem acest lucru posibil.
        </p>
      </section>

      {/* Call to Action Section */}
      <section className="text-center bg-orange-400/15 p-5 rounded-md">
        <h3 className="text-2xl font-bold mb-4">Alătură-te revoluției</h3>
        <p className="mb-6">
          Fie că ești sportiv, susținător sau partener potențial, te invităm să faci parte din această călătorie
          transformațională. Împreună, putem rescrie regulile succesului în sport și putem crea oportunități reale
          pentru următoarea generație de campioni.
        </p>
        <p className="font-bold">Fii parte din schimbare. Fii parte din Athlete Path.</p>
      </section>
    </div>
  )
}
