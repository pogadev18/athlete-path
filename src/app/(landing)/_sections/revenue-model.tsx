import { SectionWrapper } from './section-wrapper'
import { RevenueModelChart } from './revenue-model-chart'

export const RevenueModel = () => {
  return (
    <SectionWrapper
      id="revenueChart"
      title="Distribuția veniturilor din campaniile sportivilor"
      subtitle="Beneficii garantate pentru fiecare participant."
    >
      <RevenueModelChart />
    </SectionWrapper>
  )
}
