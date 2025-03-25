import type { Metadata } from 'next'

import { applicationName } from '@/app-config'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Politica de confidențialitate`
  }
}

export default function PrivacyPage() {
  return (
    <div className="container py-10  m:max-w-[700px] m-auto">
      <h1 className="text-4xl font-bold mb-6">Politica de confidențialitate</h1>
      <p className="text-gray-500 mb-2">Ultima actualizare: 29.01.2025</p>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Introducere</h2>
        <p className="mb-4">
          Bine ai venit pe <strong>Athlete Path!</strong> Confidențialitatea ta este importantă pentru noi. Această
          politică explică cum colectăm, folosim și protejăm datele tale în timp ce folosești platforma noastră.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Ce date colectăm</h2>
        <p className="mb-2">Colectăm următoarele tipuri de informații:</p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>Informații despre modul în care folosești platforma</li>
          <li>Date analitice despre interacțiunile tale cu site-ul</li>
          <li>Informații despre dispozitivul și browserul tău</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Cum folosim cookie-urile</h2>
        <p className="mb-4">Folosim cookie-uri și tehnologii similare pentru:</p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>A îmbunătăți experiența ta pe platformă</li>
          <li>A înțelege cum este folosită platforma</li>
          <li>A măsura eficiența funcționalităților noastre</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Tipuri de cookie-uri</h2>

        <div className="mb-4">
          <h3 className="text-xl font-medium mb-2">1. Cookie-uri esențiale</h3>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Necesare pentru funcționarea de bază a platformei</li>
            <li>Nu pot fi dezactivate</li>
          </ul>
        </div>

        <div className="mb-4">
          <h3 className="text-xl font-medium mb-2">2. Cookie-uri analitice</h3>
          <ul className="list-disc pl-6 mb-4 space-y-1">
            <li>Ne ajută să înțelegem cum este folosită platforma</li>
            <li>Pot fi dezactivate din setările tale de confidențialitate</li>
          </ul>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Drepturile tale</h2>
        <p className="mb-2">Ai următoarele drepturi:</p>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>Să știi ce date avem despre tine</li>
          <li>Să ceri ștergerea datelor tale</li>
          <li>Să te opui procesării datelor tale</li>
          <li>Să dezactivezi cookie-urile non-esențiale</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Contact</h2>
        <p className="mb-2">Pentru orice întrebări despre confidențialitatea datelor tale, ne poți contacta la:</p>
        <ul className="list-disc pl-6 mb-4">
          <li>
            Email:{' '}
            <a href="mailto:contact@athletepath.pro" className="text-blue-600 hover:underline">
              contact@athletepath.pro
            </a>
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Modificări ale Politicii</h2>
        <p className="mb-4">
          Ne rezervăm dreptul de a actualiza această politică. Orice modificări vor fi afișate pe această pagină.
        </p>
      </section>
    </div>
  )
}
