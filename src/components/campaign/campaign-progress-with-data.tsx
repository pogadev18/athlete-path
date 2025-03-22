'use client'

import { CampaignProgress } from './campaing-progress'
import { CampaignProgressBarLoader } from './campaign-progress-bar-loader'
import { useCampaignProgress } from '@/hooks/use-campaign-progress'

type CampaignProgressWithDataProps = {
  campaignId: string
  totalNeeded: number
  camapaignRunning?: boolean
  daysRemaining?: number
  showNetAmount?: boolean
}

export function CampaignProgressWithData({
  campaignId,
  totalNeeded,
  camapaignRunning = true,
  daysRemaining,
  showNetAmount = true
}: CampaignProgressWithDataProps) {
  const { data, isLoading, error } = useCampaignProgress(campaignId, totalNeeded, {
    enabled: camapaignRunning,
    refetchInterval: 300000,
    staleTime: 60000
  })

  if (isLoading && !data) {
    return <CampaignProgressBarLoader />
  }

  if (!data || error) {
    return (
      <CampaignProgress
        progressPercentage={0}
        amountRaised={0}
        totalNeeded={totalNeeded}
        daysRemaining={daysRemaining}
      />
    )
  }

  return (
    <CampaignProgress
      progressPercentage={data.progressPercentage || 0}
      amountRaised={data.amountRaised || 0}
      totalNeeded={totalNeeded}
      netAmountForAthlete={data.netAmountForAthlete}
      supporterCount={data.supporterCount}
      daysRemaining={daysRemaining}
      showNetAmount={showNetAmount}
    />
  )
}
