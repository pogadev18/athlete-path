import { CampaignProgress } from './campaing-progress'
import type { CampaignProgressData } from '@/use-cases/campaign-payments'

type CampaignProgressWithDataProps = {
  totalNeeded: number
  daysRemaining?: number
  showNetAmount?: boolean
  isOnHomePage?: boolean
  campaignProgressData: CampaignProgressData | null
}

export function CampaignProgressWithData({
  totalNeeded,
  showNetAmount = true,
  isOnHomePage = true,
  campaignProgressData
}: CampaignProgressWithDataProps) {
  if (!campaignProgressData)
    return (
      <CampaignProgress
        progressPercentage={0}
        amountRaised={0}
        totalNeeded={totalNeeded}
        averageAmountCents={0}
        netAmountForAthlete={0}
        supporterCount={0}
        showNetAmount={showNetAmount}
        isOnHomePage={isOnHomePage}
      />
    )

  return (
    <CampaignProgress
      progressPercentage={campaignProgressData.progressPercentage || 0}
      amountRaised={campaignProgressData.amountRaised || 0}
      totalNeeded={totalNeeded}
      averageAmountCents={campaignProgressData.averageAmountCents}
      netAmountForAthlete={campaignProgressData.netAmountForAthlete}
      supporterCount={campaignProgressData.supporterCount}
      showNetAmount={showNetAmount}
      isOnHomePage={isOnHomePage}
    />
  )
}
