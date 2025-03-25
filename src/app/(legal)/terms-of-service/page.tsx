import type { Metadata } from 'next'

import { applicationName } from '@/app-config'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Termeni și Condiții`
  }
}

export default function TermsAndConditions() {
  return (
    <div className="container py-10 m:max-w-[700px] m-auto">
      <section className="mb-12">
        <h1 className="text-4xl font-bold mb-6">Termeni și Condiții</h1>
        <p className="text-gray-500 mb-8">Ultima actualizare: 29.01.2025</p>
      </section>

      <section id="acceptare" className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">1. Acceptarea termenilor</h2>
        <p className="mb-4">
          Prin accesarea și utilizarea platformei AthletePath ("Platforma"), accepți să respecți și să fii obligat de
          acești Termeni și Condiții. Dacă nu ești de acord cu acești termeni, te rugăm să nu folosești Platforma.
        </p>
      </section>

      <section id="descriere" className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">2. Descrierea Serviciului</h2>
        <p className="mb-2">AthletePath este o platformă care facilitează:</p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>Conectarea între sportivi și susținători</li>
          <li>Distribuirea conținutului exclusiv între sportivi și susținători</li>
        </ul>
      </section>

      <section id="eligibilitate" className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">3. Eligibilitate</h2>

        <div className="mb-6">
          <h3 className="text-xl font-medium mb-3">Pentru utilizatori generali și susținători:</h3>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Trebuie să ai cel puțin 18 ani</li>
            <li>Să deții capacitate juridică deplină</li>
            <li>Să furnizezi informații reale și corecte</li>
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-medium mb-3">Pentru sportivi minori:</h3>
          <p className="mb-3">
            Poți avea un cont pe platformă doar cu acordul explicit și verificat al părintelui sau tutorelui legal
          </p>
          <p className="mb-3">
            Este necesară semnarea unui contract între AthletePath și reprezentantul legal al sportivului minor, care
            include:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Acordul pentru crearea și gestionarea contului</li>
            <li>Acordul pentru colectarea și distribuirea fondurilor</li>
            <li>Specificații clare despre modul de utilizare a fondurilor</li>
            <li>Responsabilitățile și drepturile ambelor părți</li>
          </ul>
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-medium mb-3">Documentele necesare pentru verificare:</h3>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Copie carte identitate părinte/tutore legal</li>
            <li>Certificat de naștere sportiv minor</li>
            <li>Documente care atestă calitatea de reprezentant legal (după caz)</li>
            <li>AthletePath își rezervă dreptul de a solicita documente suplimentare pentru verificare</li>
          </ul>
        </div>

        <div className="mb-4">
          <h3 className="text-xl font-medium mb-3">Procesul de verificare:</h3>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Toate documentele sunt verificate manual de echipa noastră</li>
            <li>Contul nu devine activ până la finalizarea procesului de verificare</li>
            <li>Periodic, putem solicita reconfirmarea sau actualizarea documentelor</li>
          </ul>
        </div>
      </section>

      <section id="conturi" className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">4. Conturi și Înregistrare</h2>

        <div className="mb-6">
          <h3 className="text-xl font-medium mb-3">Pentru Sportivi:</h3>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Trebuie să furnizezi informații reale despre cariera ta sportivă</li>
            <li>Ești responsabil pentru actualitatea și acuratețea informațiilor</li>
            <li>Te angajezi să folosești fondurile primite pentru dezvoltarea carierei sportive</li>
          </ul>
        </div>

        <div className="mb-4">
          <h3 className="text-xl font-medium mb-3">Pentru Susținători:</h3>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Ești responsabil pentru securitatea contului tău</li>
            <li>Toate tranzacțiile sunt finale și nerambursabile</li>
            <li>Te angajezi să respecți regulile platformei în interacțiunea cu sportivii</li>
          </ul>
        </div>
      </section>

      <section id="continut" className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">5. Conținut</h2>

        <div className="mb-6">
          <h3 className="text-xl font-medium mb-3">Pentru Sportivi:</h3>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Deții drepturile asupra conținutului pe care îl publici</li>
            <li>Acorzi AthletePath dreptul de a distribui conținutul tău pe platformă</li>
            <li>Te angajezi să publici doar conținut original și legal</li>
          </ul>
        </div>

        <div className="mb-4">
          <h3 className="text-xl font-medium mb-3">Pentru Susținători:</h3>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>Nu ai dreptul să redistribui conținutul exclusiv</li>
            <li>Nu poți folosi conținutul în scopuri comerciale</li>
          </ul>
        </div>
      </section>

      <section id="limitare" className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">6. Limitarea Răspunderii</h2>
        <p className="mb-2">AthletePath:</p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>Nu garantează succesul sportivilor</li>
          <li>Nu este responsabil pentru disputele între utilizatori</li>
          <li>Nu răspunde pentru pierderi indirecte sau consecvente</li>
        </ul>
      </section>

      <section id="modificari" className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">7. Modificări</h2>
        <p className="mb-4">
          Ne rezervăm dreptul de a modifica acești termeni oricând. Modificările vor fi anunțate prin platformă și vor
          intra în vigoare la data publicării.
        </p>
      </section>

      <section id="incetare" className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">8. Încetare</h2>
        <p className="mb-2">Putem suspenda sau închide conturi care:</p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>Încalcă acești termeni</li>
          <li>Folosesc platforma în mod abuziv</li>
          <li>Furnizează informații false</li>
        </ul>
      </section>

      <section id="lege" className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">9. Legea Aplicabilă</h2>
        <p className="mb-4">
          Acești termeni sunt guvernați de legile României și orice dispută va fi soluționată în instanțele competente
          din România.
        </p>
      </section>

      <section id="contact" className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">10. Contact</h2>
        <p className="mb-2">Pentru orice întrebări despre termenii și condițiile platformei, ne poți contacta la:</p>
        <ul className="list-disc pl-6 mb-4">
          <li>
            Email:{' '}
            <a href="mailto:contact@athletepath.pro" className="text-blue-600 hover:underline">
              contact@athletepath.pro
            </a>
          </li>
        </ul>
      </section>
    </div>
  )
}
