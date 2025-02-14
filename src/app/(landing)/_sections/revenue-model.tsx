
import { SectionWrapper } from './section-wrapper'
import { RevenueModelChart } from './revenue-model-chart'

export const RevenueModel = () => {
  return (
    <SectionWrapper
      id="revenueChart"
      title="Distribuția veniturilor Athlete Path"
      subtitle="Beneficii garantate pentru fiecare participant."
    >
      <RevenueModelChart />
    </SectionWrapper>
  )
}
