import type { CampaignProgressData } from '@/use-cases/campaign-payments'

export type CampaignState = 'active' | 'completed' | 'expired'

export type Need = {
  title: string
  amount: number
  type?: string
}
export type Campaing = {
  createdAt: string
  endDate: string
  id: string
  title: string
  isUrgent?: boolean
  amountRaised: number
  isRunning: boolean
  objective: string
  needs: Need[]
  tournaments?: string[]
  status?: 'active' | 'completed' | 'expired'
  updatedAt?: string
  completedAt?: string
  supporterCount?: number
}

export type Athlete = {
  id: string
  name: string
  imageSrc: string
  imageAlt: string
  type?: string
  club?: string
  age: string
  sport: string
  specialty?: string
  dream: string
  buttonText: string
  campaigns: Campaing[]
}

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
export function getCampaignState(progressData: CampaignProgressData | null, daysRemaining: number): CampaignStateData {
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
      statusMessage: '',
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
    statusMessage: 'Campanie este activă.',
    statusColor: 'green-600'
  }
}

export const calculateDaysRemaining = (campaign: Campaing) => {
  // If the campaign has an end date, calculate days remaining
  if (campaign.endDate) {
    // Parse the date parts manually to ensure consistent behavior
    const [year, month, day] = campaign.endDate.split('-').map(Number)

    // Create date objects with time set to noon to avoid timezone issues
    const endDate = new Date(year, month - 1, day, 12, 0, 0)
    const today = new Date()
    today.setHours(12, 0, 0, 0)

    // Calculate difference in days
    const diffTime = endDate.getTime() - today.getTime()
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

    return Math.max(0, diffDays) // Ensure we don't return negative days
  }

  // Fallback to a default value
  return 0
}

export const calculateCampaignDateNotExpired = (campaign: Campaing) => {
  if (!campaign) return null

  const today = new Date()
  const endDate = new Date(campaign.endDate)

  // Check if the end date is in the future
  return endDate < today
}
