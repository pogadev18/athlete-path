import { SupportFlowSection } from './support-flow/support-flow'
import { SectionWrapper } from './section-wrapper'

export const AthletesSection = () => {
  return (
    <SectionWrapper
      fullHeightOnDesktop
      id="athletes"
      title="Descoperă sportivii care scriu istorie"
      subtitle="Fiecare dintre ei are un vis. Tu poți face diferența."
    >
      <SupportFlowSection />
    </SectionWrapper>
  )
}
