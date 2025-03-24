import { useQuery } from '@tanstack/react-query'
import { cachedCampaignProgress } from '@/components/stripe/campaign-service/actions'

export function useCampaignProgress(
  campaignId: string,
  totalNeeded: number,
  options = {
    enabled: true,
    refetchInterval: 300000, // 5 minutes
    staleTime: 60000 // 1 minute
  }
) {
  async function fetchCampaignProgressAction(campaignId: string, totalNeeded: number) {
    try {
      return await cachedCampaignProgress(campaignId, totalNeeded)
    } catch (error) {
      console.error('Error in fetchCampaignProgressAction:', error)
      throw new Error('Failed to fetch campaign progress')
    }
  }

  return useQuery({
    queryKey: ['campaignProgress', campaignId],
    queryFn: () => fetchCampaignProgressAction(campaignId, totalNeeded),
    refetchInterval: options.refetchInterval, // 5 minutes / Fetch new data every X milliseconds regardless of staleness
    staleTime: options.staleTime, // 1 minute / "Consider this data fresh for 1 minute"
    enabled: options.enabled,
    placeholderData: (oldData) => oldData // Keep previous data while fetching
  })
}
