'use client'

import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { CustomSupport } from '@/components/custom-support'

export function SupportPageClient() {
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null)

  const copyToClipboard = async (text: string, accountType: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedAccount(accountType)
      setTimeout(() => setCopiedAccount(null), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  return (
    <div className="container py-6 s:py-8 m:py-10 m:max-w-[800px] m-auto">
      {/* Hero Section */}
      <section className="mb-8 s:mb-10 m:mb-12">
        <h1 className="text-2xl s:text-3xl m:text-4xl">Transformă sportul românesc</h1>

        <div className="my-6 s:my-8 text-base s:text-lg leading-relaxed">
          <p className="mb-6">
            Athlete Path conectează direct sportivii cu susținătorii lor, aduce transparență totală în utilizarea
            donațiilor și creează un ecosistem complet de dezvoltare sportivă. Nu mai vrem să așteptăm ca talentele să
            ajungă la performanță "în ciuda sistemului".
          </p>
        </div>
      </section>

      {/* Payment Methods */}
      <div className="space-y-8 s:space-y-10 m:space-y-12">
        {/* Card Payment Section */}
        <section className="bg-white rounded-lg shadow-md p-4 s:p-6 m:p-8">
          <h2 className="text-xl s:text-2xl font-bold mb-4 s:mb-6 text-center">Plată cu cardul</h2>
          <CustomSupport />
        </section>

        {/* Bank Transfer Section */}
        <section className="bg-white rounded-lg shadow-md p-4 s:p-6 m:p-8">
          <h2 className="text-xl s:text-2xl font-bold mb-4 s:mb-6 text-center">Donează prin cont bancar</h2>

          <div className="bg-gray-50 p-4 s:p-6 rounded-lg">
            <div className="text-center mb-4 s:mb-6">
              <h3 className="font-semibold text-base s:text-lg mb-2">Asociația Athlete Path</h3>
            </div>

            <div className="space-y-4">
              <div className="bg-white p-3 m:p-4 rounded border">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-sm text-gray-600">CONT RON:</p>
                  <button
                    onClick={() => copyToClipboard('RO70BTRLRONCRT0CZ7977601', 'RON')}
                    className="p-2 hover:bg-gray-100 rounded-md transition-colors flex-shrink-0"
                    title="Copiază numărul de cont"
                  >
                    {copiedAccount === 'RON' ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <Copy className="h-4 w-4 text-gray-600" />
                    )}
                  </button>
                </div>
                <p className="font-mono text-sm s:text-base m:text-lg break-all s:break-normal">
                  RO70BTRLRONCRT0CZ7977601
                </p>
              </div>

              <div className="bg-white p-3 m:p-4 rounded border">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium text-sm text-gray-600">CONT EUR:</p>
                  <button
                    onClick={() => copyToClipboard('RO17BTRLEURCRT0CZ7977601', 'EUR')}
                    className="p-2 hover:bg-gray-100 rounded-md transition-colors flex-shrink-0"
                    title="Copiază numărul de cont"
                  >
                    {copiedAccount === 'EUR' ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <Copy className="h-4 w-4 text-gray-600" />
                    )}
                  </button>
                </div>
                <p className="font-mono text-sm s:text-base m:text-lg break-all s:break-normal">
                  RO17BTRLEURCRT0CZ7977601
                </p>
              </div>

              <div className="text-center text-sm text-gray-600 mt-4">
                <p>Banca Transilvania</p>
              </div>
            </div>
          </div>
        </section>

        <div className="bg-orange-50 p-4 s:p-6 rounded-lg border-l-4 border-primaryOrange mb-6 s:mb-8">
          <h3 className="font-semibold mb-3">Susținerea ta finanțează direct:</h3>
          <ul className="space-y-2">
            <li>
              • Dezvoltarea platformei: costuri operaționale și promovarea proiectului pentru a atrage mai mulți atleți
              și susținători.
            </li>
            <li>• Echipamente profesioniste pentru antrenament și competiții</li>
            <li>• Participarea la concursuri și cantonamente</li>
            <li>• Suport specializat: nutriție, pregătire fizică / mentală, kinetoterapie</li>
            <li>• Construirea unei comunități în jurul sportivilor</li>
          </ul>
        </div>

        {/* Corporate Tax Redirection - Placeholder */}
        <section className="bg-white rounded-lg shadow-md p-4 s:p-6 m:p-8">
          <h2 className="text-lg s:text-xl m:text-2xl font-bold mb-4 s:mb-6 text-center">Redirecționează | PERSOANE JURIDICE</h2>

          <div className="text-center mb-4 s:mb-6">
            <h3 className="text-primaryOrange text-base s:text-lg">20% din impozitul companiei.</h3>
          </div>

          <div className="bg-white p-4 s:p-6 rounded-lg border-2 border-dashed border-gray-300">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
                <span className="text-2xl text-gray-500">⏳</span>
              </div>
              <p className="font-semibold mb-2">Secțiune în dezvoltare</p>
              <p className="mb-4">
                Funcionalitatea de redirecționare a 20% din impozitul pe profit va fi disponibilă în curând pentru
                persoanele juridice.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
