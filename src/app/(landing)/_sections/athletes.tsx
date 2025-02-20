import { SupportFlowSection } from './support-flow/support-flow'
import { SectionWrapper } from './section-wrapper'
import { NGOBanner } from './ong-banner'

export const AthletesSection = () => {
  return (
    <SectionWrapper
      id="athletes"
      title="Descoperă sportivii care scriu istorie"
      subtitle="Fiecare dintre ei are un vis. Tu poți face diferența."
    >
      <SupportFlowSection />
      <NGOBanner />
    </SectionWrapper>
  )
}
