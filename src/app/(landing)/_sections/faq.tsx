import { SectionWrapper } from './section-wrapper'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { FC } from 'react'
interface FAQ {
  question: string
  answer: string
  isHTML?: boolean
  component?: React.ReactNode
}

interface FAQSectionProps {
  title: string
  data: FAQ[]
}

const FAQAccordion: React.FC<FAQSectionProps> = ({ title, data }) => (
  <div className="bg-white rounded-xl p-6 md:p-8">
    <div className="flex items-center gap-3 mb-2">
      <h3 className="text-2xl text-primary">{title}</h3>
    </div>

    <Accordion type="single" collapsible className="w-full">
      {data?.map((faq, index) => (
        <AccordionItem key={index} value={`${title}-faq-${index}`} className="border-b border-gray-200 last:border-0">
          <AccordionTrigger className="text-left py-4 hover:text-orange-700 transition-colors">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="text-left text-[18px] pb-4 whitespace-pre-line">
            {faq.isHTML ? <div dangerouslySetInnerHTML={{ __html: faq.answer }} /> : faq.answer}
            {faq.component && <div className="mt-4">{faq.component}</div>}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </div>
)

type FaqSectionProps = {
  sections: {
    title: string
    data: FAQ[]
  }[]
}

export const FaqSection: FC<FaqSectionProps> = ({ sections }) => {
  return (
    <SectionWrapper id="faq" title="Întrebări frecvente">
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
