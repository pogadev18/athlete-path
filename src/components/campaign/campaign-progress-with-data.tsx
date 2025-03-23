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
  isOnHomePage?: boolean
}

export function CampaignProgressWithData({
  campaignId,
  totalNeeded,
  camapaignRunning = true,
  showNetAmount = true,
  isOnHomePage = true
}: CampaignProgressWithDataProps) {
  // Use the enhanced hook with refresh capability
  const { data, isLoading, error } = useCampaignProgress(campaignId, totalNeeded, {
    enabled: camapaignRunning,
    refetchInterval: 300000,
    staleTime: 60000
  })

  if (isLoading && !data) {
    return <CampaignProgressBarLoader />
  }

  if (!data || error) {
    return <CampaignProgress progressPercentage={0} amountRaised={0} totalNeeded={totalNeeded} />
  }

  return (
    <CampaignProgress
      progressPercentage={data.progressPercentage || 0}
      amountRaised={data.amountRaised || 0}
      totalNeeded={totalNeeded}
      netAmountForAthlete={data.netAmountForAthlete}
      supporterCount={data.supporterCount}
      showNetAmount={showNetAmount}
      isOnHomePage={isOnHomePage}
    />
  )
}
