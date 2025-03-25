import { SectionWrapper } from './section-wrapper'
import { Testimonials } from '@/components/support-flow/components/testimonials'
import { AthletesGrid } from '@/components/support-flow/steps/athletes-grid'

export const AthletesSection = () => {
  return (
    <SectionWrapper
      id="athletes"
      title="Ajută sportivii care scriu istorie."
      subtitle="Fiecare dintre ei are un vis. Tu poți face diferența."
    >
      <AthletesGrid />
      <Testimonials />
    </SectionWrapper>
  )
}
