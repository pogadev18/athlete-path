'use client'

import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { CampaignProgress } from './campaing-progress'
import { getCampaignProgress } from '../stripe/campaign-service/actions'

type CampaignProgressContainerProps = {
  campaignId: string
  totalNeeded: number
  daysRemaining?: number
  showNetAmount?: boolean
  refetchInterval?: number // in milliseconds, for auto-refresh
}

export function CampaignProgressContainer({
  campaignId,
  totalNeeded,
  daysRemaining,
  showNetAmount = true,
  refetchInterval = 300000 // 5 minutes by default
}: CampaignProgressContainerProps) {
  async function fetchCampaignProgressAction(campaignId: string, totalNeeded: number) {
    try {
      return await getCampaignProgress({ campaignId, totalNeeded })
    } catch (error) {
      console.error('Error in fetchCampaignProgressAction:', error)
      throw new Error('Failed to fetch campaign progress')
    }
  }

  const { data, isLoading, error, isPlaceholderData } = useQuery({
    queryKey: ['campaignProgress', campaignId],
    queryFn: () => fetchCampaignProgressAction(campaignId, totalNeeded),
    refetchInterval: refetchInterval,
    placeholderData: keepPreviousData,
    staleTime: 60000 // 1 minute
  })

  if (isLoading && !data) {
    return (
      <div className="bg-orange-50/50 rounded-lg p-3 sm:p-4 text-sm mb-6 animate-pulse">
        <div className="h-16"></div>
      </div>
    )
  }

  const finalData = data && data[0]

  if (!finalData) {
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
  - check why data retursn an array
  - check Claude AI implemention for the Stripe webhook and revalidateTag (the last conversation in the Athlete Path Technical / Architecture project)
  - use the container instead of the campaing progress
*/
  return (
    <CampaignProgress
      progressPercentage={finalData.progressPercentage || 0}
      amountRaised={finalData.amountRaised || 0}
      totalNeeded={totalNeeded}
      netAmountForAthlete={finalData.netAmountForAthlete}
      supporterCount={finalData.supporterCount}
      daysRemaining={daysRemaining}
      showNetAmount={showNetAmount}
    />
  )
}
