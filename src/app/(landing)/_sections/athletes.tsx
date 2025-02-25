import { SupportFlowSection } from './support-flow/support-flow'
import { SectionWrapper } from './section-wrapper'
import { NGOBanner } from './ong-banner'
import { Testimonials } from './support-flow/components/testimonials'

export const AthletesSection = () => {
  return (
    <SectionWrapper
      id="athletes"
      title="Ajută sportivii care scriu istorie."
      subtitle="Fiecare dintre ei are un vis. Tu poți face diferența."
    >
      <SupportFlowSection />
      <NGOBanner />
      <Testimonials />
    </SectionWrapper>
  )
}
