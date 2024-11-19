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
      question: 'Cum sunt folosiți banii donați?',
      answer: `80% din contribuție merge direct către sportiv indiferent dacă este afiliat cu un club sau o organizație. 10% către platformă pentru dezvoltare și operare, 5% către clubul partener (dacă există), și 5% pentru inițiative dedicate comunității de susținători.`
    },
    {
      question: 'Care este suma minimă cu care pot susține un sportiv?',
      answer: `Nu există o sumă minimă. Poți susține cu orice sumă dorești.`
    },
    {
      question: 'Ce beneficii primesc ca susținător?',
      answer: `Ca membru al Programului Fondator, vei primi:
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
  sportivi: [
    {
      question: 'Cum mă pot alătura ca sportiv?',
      answer: `În această etapă, selectăm primii 15 sportivi pentru Programul Fondator. Dacă ești interesat, completează formularul de contact și te vom contacta pentru detalii.`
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
      • 5% din contribuțiile făcute către sportivii lor.
      • Vizibilitate crescută.
      • Acces la statistici și analize.
      • Suport prioritar pentru sportivi.`
    }
  ]
}

const FAQAccordion: React.FC<FAQSectionProps> = ({ title, data }) => (
  <div className="bg-white rounded-xl p-6 md:p-8">
    <div className="flex items-center gap-3 mb-6">
      <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
    </div>

    <Accordion type="single" collapsible className="w-full">
      {data.map((faq, index) => (
        <AccordionItem key={index} value={`${title}-faq-${index}`} className="border-b border-gray-200 last:border-0">
          <AccordionTrigger className="text-left py-4 text-gray-600 hover:text-orange-700 transition-colors">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="text-gray-600 text-left text-[16px] pb-4 whitespace-pre-line">
            {faq.answer}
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
        <p className="text-gray-600 mb-4">Nu ai găsit răspunsul căutat?</p>
        <Button className="inline-flex items-center justify-center bg-primary rounded-lg hover:bg-orange-700 transition-colors">
          Contactează-ne
        </Button>
      </div>
    </SectionWrapper>
  )
}


/*

[FOOTER STRUCTURE]
[Logo & Social]
Athlete Path
[Social Icons: LinkedIn, Instagram]

[Company]
- Despre Noi
- Program Fondator
- Contact

[Legal]
- Termeni și Condiții
- Politica de Confidențialitate
- Politica de Cookies

[Comunitate MVP]
- 3/15 Atleți
- 5/15 Susținători
- 3 Cluburi Partenere

[Newsletter Box]
Fii la curent cu evoluția platformei
[Email Input] [Subscribe Button]

[Bottom Bar] 
© 2024 Athlete Path. Construim viitorul sportului românesc.
*/