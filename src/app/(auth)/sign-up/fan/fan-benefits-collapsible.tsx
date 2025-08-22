'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function FanBenefitsCollapsible() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="mt-10">
      <Button
        variant="ghost"
        onClick={() => setIsOpen(!isOpen)}
        className="p-0 h-auto font-bold text-[16px] underline text-center hover:bg-transparent hover:underline"
      >
        Ce beneficii vei avea ca și susținător?
        {isOpen ? <ChevronUp className="ml-2 h-4 w-4" /> : <ChevronDown className="ml-2 h-4 w-4" />}
      </Button>

      {isOpen && (
        <div className="mt-3 animate-in slide-in-from-top-2 duration-200">
          <p className="mb-3">În calitate de susținător, vei avea acces la o serie de beneficii și oportunități:</p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Abonare recurentă la sportivul ales, pentru a-l susține constant în parcursul său</li>
            <li>Acces la un „Jurnal de susținător", unde poți urmări impactul concret al contribuțiilor tale</li>
            <li>Posibilitatea de a interacționa direct cu sportivul, prin mesaje și actualizări personalizate</li>
            <li>Vei deveni, oficial, parte din echipa lui, primind periodic update-uri exclusive</li>
            <li>Vizibilitate crescută pe platformă, în calitate de membru activ al comunității</li>
            <li>Reduceri speciale oferite de partenerii noștri</li>
            <li>
              Oportunitatea de a colabora cu echipa Athlete Path, de a apărea în materiale video de promovare și în
              viitoarele podcasturi
            </li>
            <li>Posibilitatea de a-ți promova brandul sau afacerea, dacă este cazul</li>
          </ul>
          <p className="my-3">
            Te vom ține la curent cu evoluția acestei funcționalități, iar în curând vei putea să îți creezi contul de
            susținător.
          </p>
          <p className="mb-3">
            Dacă ai idei sau propuneri de beneficii pe care ți-ar plăcea să le includem, scrie-ne oricând — suntem
            deschiși la sugestii!
          </p>
        </div>
      )}
    </div>
  )
}
