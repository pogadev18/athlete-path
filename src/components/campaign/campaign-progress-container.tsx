'use client'

import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { CampaignProgress } from './campaing-progress'
import { CampaignProgressBarLoader } from './campaign-progress-bar-loader'
import { getCampaignProgress } from '../stripe/campaign-service'

type CampaignProgressContainerProps = {
  campaignId: string
  camapaignRunning: boolean
  totalNeeded: number
  daysRemaining?: number
  showNetAmount?: boolean
  refetchInterval?: number // in milliseconds, for auto-refresh
}

export function CampaignProgressContainer({
  campaignId,
  totalNeeded,
  daysRemaining,
  camapaignRunning,
  showNetAmount = true,
  refetchInterval = 300000
}: CampaignProgressContainerProps) {
  async function fetchCampaignProgressAction(campaignId: string, totalNeeded: number) {
    try {
      return await getCampaignProgress(campaignId, totalNeeded)
    } catch (error) {
      console.error('Error in fetchCampaignProgressAction:', error)
      throw new Error('Failed to fetch campaign progress')
    }
  }

  const { data, isLoading, error } = useQuery({
    enabled: camapaignRunning,
    queryKey: ['campaignProgress', campaignId],
    queryFn: () => fetchCampaignProgressAction(campaignId, totalNeeded),
    refetchInterval: refetchInterval,
    placeholderData: keepPreviousData,
    staleTime: 60000 // 1 minute
  })

  if (isLoading && !data) {
    return <CampaignProgressBarLoader />
  }

  if (!data) {
    return (
      <CampaignProgress
        progressPercentage={0}
        amountRaised={0}
        totalNeeded={totalNeeded}
        daysRemaining={daysRemaining}
      />
    )
  }

  // Show error state
  if (error) {
    console.error('Error loading campaign progress:', error)
    // Fallback to showing zeros rather than an error message
    return (
      <CampaignProgress
        progressPercentage={0}
        amountRaised={0}
        totalNeeded={totalNeeded}
        daysRemaining={daysRemaining}
      />
    )
  }

  // If we have data, render the progress component

  /*
  TODO: 
  - check why data returns an array
  - check Claude AI implemention for the Stripe webhook and revalidateTag (the last conversation in the Athlete Path Technical / Architecture project)
  - use the container instead of the campaing progress
*/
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
