import type { CampaignProgressData } from '@/use-cases/campaign-payments'

export type CampaignState = 'active' | 'completed' | 'expired'

import type { Athlete } from '@/components/support-flow/steps/athletes-grid'

export interface CampaignStateData {
  state: CampaignState
  isActive: boolean
  isCompleted: boolean
  isExpired: boolean
  buttonDisabled: boolean
  statusMessage: string
  statusColor: string // For styling (text-[color] in Tailwind)
}

/**
 * Determine campaign state based on progress and days remaining
 */
export function getCampaignState(
  progressData: CampaignProgressData | null,
  totalNeeded: number,
  daysRemaining: number
): CampaignStateData {
  if (!progressData) {
    return {
      state: 'active',
      isActive: true,
      isCompleted: false,
      isExpired: false,
      buttonDisabled: false,
      statusMessage: 'Campanie activă',
      statusColor: 'green-600'
    }
  }

  const { progressPercentage } = progressData

  // Campaign is completed (100% funded)
  if (progressPercentage >= 100) {
    return {
      state: 'completed',
      isActive: false,
      isCompleted: true,
      isExpired: false,
      buttonDisabled: true,
      statusMessage: 'Obiectiv atins! Mulțumim tuturor susținătorilor!',
      statusColor: 'green-600'
    }
  }

  // Campaign expired (out of time)
  if (daysRemaining <= 0) {
    return {
      state: 'expired',
      isActive: false,
      isCompleted: false,
      isExpired: true,
      buttonDisabled: true,
      statusMessage: 'Campanie încheiată',
      statusColor: 'red-600'
    }
  }

  // Default: Active campaign
  return {
    state: 'active',
    isActive: true,
    isCompleted: false,
    isExpired: false,
    buttonDisabled: false,
    statusMessage: 'Campanie activă',
    statusColor: 'green-600'
  }
}

export const calculateDaysRemaining = (campaignAthlete: Athlete) => {
  const { campaing } = campaignAthlete
  // If the campaign has an end date, calculate days remaining
  if (campaing.endDate) {
    const endDate = new Date(campaing.endDate)
    const today = new Date()
    const diffTime = endDate.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return Math.max(0, diffDays) // Ensure we don't return negative days
  }

  // Fallback to a default value
  return 0
}
