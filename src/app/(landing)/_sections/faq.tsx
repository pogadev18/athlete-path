import { SectionWrapper } from './section-wrapper'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'

interface FAQ {
  question: string
  answer: string
}

interface FAQSectionProps {
  title: string
  data: FAQ[]
}

const faqsMVP = {
  general: [
    {
      question: 'Cum sunt folosiți banii?',
      answer: `75% din contribuție merge direct către sportiv indiferent dacă este afiliat cu un club sau o organizație. 20% către platformă pentru dezvoltare și operare, sau 12% + 8% către clubul partener (dacă există), și 5% pentru inițiative dedicate comunității de susținători.`
    },
    {
      question: 'Care este suma minimă cu care pot susține un sportiv?',
      answer: `Nu există o sumă minimă. Poți susține cu orice sumă dorești.`
    },
    {
      question: 'Ce beneficii primesc ca susținător?',
      answer: `Ca membru al Programului Fondator, vei primi:
      • Câștiguri din Prize Pool + 3 Shares din partea platformei.
      • Beneficiezi de fondul comun (5%) strâns special pentru inițiative dedicate comunității.
      • Badge special "Founding Supporter".
      • Update-uri exclusive de la sportivii susținuți.
      • Beneficii permanente pe platformă.`
    },
    {
      question: 'Când se lansează platforma?',
      answer: `Suntem în etapa finală de dezvoltare. În prezent, colectăm primii 15 susținători și 15 sportivi care vor face parte din Programul Fondator. Aceștia vor beneficia de avantaje exclusive și acces prioritar la lansare.`
    }
  ],
  prizePool: [
    {
      question: 'Ce este Prize Pool-ul?',
      answer: `Prize Pool este sistemul nostru de recompense prin care susținătorii primesc beneficii lunare bazate pe veniturile platformei. Pentru fiecare 10€ investiți într-un sportiv, primești 1 Share în Prize Pool.`
    },
    {
      question: 'De unde provin banii pentru Prize Pool?',
      answer: `Prize Pool-ul este format din 30% din veniturile adiționale ale platformei (nu din banii de campanii pentru sportivi). Acestea includ venituri din funcționalități premium, sponsorizări, marketplace și parteneriate.`
    },
    {
      question: 'Cum se calculează câștigurile mele lunare?',
      answer: `Formula este simplă:
      • Se calculează valoarea per Share (Prize Pool lunar ÷ Număr total de Shares).
      • Se înmulțește cu numărul tău de Shares. Exemplu: Dacă ai 5 Shares și valoarea per Share este 3€, primești 15€ lunar.
      `
    },
    {
      question: 'Cât timp rămân valabile Shares-urile mele?',
      answer: `Shares-urile rămân active permanent, indiferent dacă campania sportivului s-a încheiat sau nu. Vei primi în continuare beneficii lunare din Prize Pool.`
    },
    {
      question: 'Ce se întâmplă cu Shares-urile dacă sportivul renunță?',
      answer: `Shares-urile tale rămân active și vei continua să primești beneficii din Prize Pool, indiferent de decizia sportivului.`
    },
    {
      question: 'Există un număr maxim de Shares pe care le pot deține?',
      answer: `Nu există limită superioară pentru numărul de Shares. Cu cât investești mai mult în sportivi, cu atât primești mai multe Shares.`
    },
    {
      question: 'Cum pot urmări câștigurile din Prize Pool?',
      answer: `Prin contul tău poți vedea în timp real:
      • Numărul total de Shares deținute.
      • Valoarea per Share.
      • Istoricul câștigurilor lunare.
      • Distribuțiile viitoare estimate.
      `
    },
    {
      question: 'Ce se întâmplă dacă platforma crește?',
      answer: `Pe măsură ce platforma crește și generează mai multe venituri adiționale, Prize Pool-ul crește proporțional, putând duce la creșterea valorii per Share.`
    },
    {
      question: 'Pot vinde sau transfera Shares-urile mele?',
      answer: `În acest moment, Shares-urile sunt personale și legate de contul tău. Nu pot fi vândute sau transferate între utilizatori.`
    },
    {
      question: 'Cum primesc banii din Prize Pool?',
      answer: `Distribuția este automată și lunară. Poți:
      • Folosi suma pentru a susține alți sportivi.
      • Accesa beneficii premium în platformă.
      • Retrage banii conform termenilor și condițiilor.
      `
    }
  ],
  sportivi: [
    {
      question: 'Cum mă pot alătura ca sportiv?',
      answer: `În această etapă, selectăm primii 15 sportivi pentru Programul Fondator. Dacă ești interesat(ă), contactează-ne la adresa de email: contact@athletepath.pro`
    },
    {
      question: 'Ce procent din fonduri primesc ca sportiv?',
      answer: `75% din toate contribuțiile merg direct către tine, indiferent dacă ești afiliat unui club sau independent. Acest procent este fix și transparent.`
    }
  ],
  cluburi: [
    {
      question: 'Care sunt beneficiile pentru cluburi?',
      answer: `Cluburile partenere primesc:
      • 8% din contribuțiile făcute către sportivii lor.
      • Vizibilitate crescută.
      • Acces la statistici și analize.
      • Suport prioritar pentru sportivi.`
    }
  ]
}

const FAQAccordion: React.FC<FAQSectionProps> = ({ title, data }) => (
  <div className="bg-white rounded-xl p-6 md:p-8">
    <div className="flex items-center gap-3 mb-2">
      <h3 className="text-2xl text-primary">{title}</h3>
    </div>

    <Accordion type="single" collapsible className="w-full">
      {data.map((faq, index) => (
        <AccordionItem key={index} value={`${title}-faq-${index}`} className="border-b border-gray-200 last:border-0">
          <AccordionTrigger className="text-left py-4 hover:text-orange-700 transition-colors">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="text-left text-[18px] pb-4 whitespace-pre-line">{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </div>
)

export const FaqSection = () => {
  const sections = [
    {
      title: 'Informații Generale',
      data: faqsMVP.general
    },
    {
      title: 'Prize Pool',
      data: faqsMVP.prizePool
    },
    {
      title: 'Pentru Sportivi',
      data: faqsMVP.sportivi
    },
    {
      title: 'Pentru Cluburi',
      data: faqsMVP.cluburi
    }
  ]

  return (
    <SectionWrapper
      id="faq"
      title="Întrebări frecvente"
      subtitle="Cele mai frecvente întrebări pe care le-am primit până acum."
    >
      <div className="grid grid-cols-1 gap-6">
        {sections.map((section, index) => (
          <FAQAccordion key={index} title={section.title} data={section.data} />
        ))}
      </div>

      {/* Optional: Contact CTA */}
      <div className="mt-12 text-center">
        <h3 className="text-2xl mb-4">Nu ai găsit răspunsul căutat?</h3>
        <p>
          Ne poți trimite un email pe adresa
          <a
            href="mailto:contact@athletepath.pro"
            className="text-orange-700 underline inline-block mx-2 transition-colors hover:text-orange-800"
          >
            contact@athletepath.pro
          </a>
          și te vom ajuta cu plăcere.
        </p>
      </div>
    </SectionWrapper>
  )
}
