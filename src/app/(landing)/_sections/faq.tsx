import { SectionWrapper } from './section-wrapper'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { ChevronRightIcon } from 'lucide-react'
interface FAQ {
  question: string
  answer: string
  hasComponent?: boolean
  component?: React.ReactNode
}

const JoinAsAthleteButton = () => {
  return (
    <a href="https://forms.gle/AQrafQpCb5KPoSzH7" target="_blank" className="block underline text-primary mt-4">
      Vreau să devin sportiv Athlete Path
      <ChevronRightIcon className="w-4 h-4 inline-block" />
    </a>
  )
}

interface FAQSectionProps {
  title: string
  data: FAQ[]
}

const faqsMVP = {
  general: [
    {
      question: 'Cum sunt folosiți banii?',
      answer: `80% din contribuție merge direct către sportiv indiferent dacă este afiliat cu un club sau o organizație, 20% către platformă pentru dezvoltare și operare, sau 12% + 8% către clubul partener dacă există. Aceste procente sunt stabilite pentru faza de lansare și pot fi ajustate în timp, în funcție de evoluția platformei și a costurilor operaționale. Pentru transparență totală, toate modificările vor fi anunțate în prealabil, iar rapoartele financiare vor fi publicate periodic.`
    },
    {
      question: 'Care este suma minimă cu care pot susține un sportiv?',
      answer: `Nu există o sumă minimă. Poți susține cu orice sumă dorești.`
    },
    {
      question: 'Ce beneficii primesc ca susținător?',
      answer: `Ca membru al Programului Fondator, vei primi:
      • Badge special "Founding Supporter".
      • Update-uri exclusive de la sportivii susținuți.
      • Beneficii permanente pe platformă.`
    },
    {
      question: 'Când se lansează platforma?',
      answer: `Suntem în etapa finală de dezvoltare. În prezent, colectăm primii 15 susținători și 15 sportivi care vor face parte din Programul Fondator. Aceștia vor beneficia de avantaje exclusive și acces prioritar la lansare.`
    }
  ],
  sportivi: [
    {
      question: 'Cum mă pot alătura ca sportiv?',
      answer: `În această etapă, selectăm primii 15 sportivi pentru Programul Fondator. Dacă ești interesat(ă), completează formularul de mai jos (durează mai puțin de 2 minute).`,
      hasComponent: true,
      component: <JoinAsAthleteButton />
    },
    {
      question: 'Ce procent din fonduri primesc ca sportiv?',
      answer: `80% din toate contribuțiile merg direct către tine, indiferent dacă ești afiliat unui club sau independent. Acest procent este fix și transparent.`
    }
  ],
  cluburi: [
    {
      question: 'Care sunt beneficiile pentru cluburi?',
      answer: `Cluburile partenere primesc:
      • 8% din contribuțiile făcute către sportivii lor.
      • Vizibilitate crescută.`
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
          <AccordionContent className="text-left text-[18px] pb-4 whitespace-pre-line">
            {faq.answer}
            {faq.hasComponent && faq.component}
          </AccordionContent>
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
