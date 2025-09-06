import type { CampaignProgressData } from '@/use-cases/campaign-payments'
import { env } from '@/env'

/**
 * Get current date in Romania timezone for consistent date comparisons
 * This ensures the frontend uses the same timezone as the backend cron jobs
 * @deprecated Use getRomaniaTime from @/lib/timezone instead
 */
export function getCurrentDateInRomania(): Date {
  // This function is now deprecated in favor of the centralized timezone utility
  // Import the new function to maintain compatibility
  if (typeof window !== 'undefined') {
    // For client-side, we'll use a simplified approach
    const now = new Date()
    const romaniaTimeString = now.toLocaleString('en-US', {
      timeZone: 'Europe/Bucharest'
    })
    return new Date(romaniaTimeString)
  }
  
  // For server-side, return current time (the new utility should be used instead)
  return new Date()
}

export type CampaignState = 'active' | 'completed' | 'expired' | 'upcoming'

export type Need = {
  title: string
  amount: number
  type?: string
}
export type Campaing = {
  createdAt: string
  startDate?: string
  endDate: string
  id: string
  title: string
  isUrgent?: boolean
  amountRaised: number
  isRunning: boolean
  objective: string
  needs: Need[]
  tournaments?: string[]
  status?: 'active' | 'approved' | 'completed' | 'expired'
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
    // For client-side compatibility, use the new timezone utility approach
    if (typeof window !== 'undefined') {
      // Parse the date parts manually to ensure consistent behavior
      const [year, month, day] = campaign.endDate.split('-').map(Number)
      const endDate = new Date(year, month - 1, day, 23, 59, 59) // End of day
      
      const now = new Date()
      const romaniaTimeString = now.toLocaleString('en-US', {
        timeZone: 'Europe/Bucharest'
      })
      const todayInRomania = new Date(romaniaTimeString)
      todayInRomania.setHours(0, 0, 0, 0) // Start of day

      // Calculate difference in days
      const diffTime = endDate.getTime() - todayInRomania.getTime()
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

      return Math.max(0, diffDays) // Ensure we don't return negative days
    } else {
      // Server-side: use the deprecated function for now (should migrate to new utility)
      const [year, month, day] = campaign.endDate.split('-').map(Number)
      const endDate = new Date(year, month - 1, day, 12, 0, 0)
      const today = getCurrentDateInRomania()
      today.setHours(12, 0, 0, 0)

      const diffTime = endDate.getTime() - today.getTime()
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

      return Math.max(0, diffDays)
    }
  }

  return 0
}

export const calculateCampaignDateNotExpired = (campaign: Campaing) => {
  if (!campaign) return null

  const today = getCurrentDateInRomania()
  const endDate = new Date(campaign.endDate)

  // Check if the end date is in the future
  return endDate < today
}

/**
 * Calculate days and hours until campaign starts
 */
export function calculateDaysAndHoursUntilStart(startDate: string | Date) {
  const now = getCurrentDateInRomania()
  const start = new Date(startDate)
  const diffMs = start.getTime() - now.getTime()
  
  if (diffMs <= 0) return null // Campaign already started
  
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  
  return { days, hours, totalHours: Math.floor(diffMs / (1000 * 60 * 60)) }
}

/**
 * Get upcoming campaign threshold days from environment or default
 */
export function getUpcomingCampaignThreshold() {
  if (typeof window !== 'undefined') {
    return parseInt(env.NEXT_PUBLIC_UPCOMING_CAMPAIGN_THRESHOLD_DAYS || '30', 10)
  }
  return 7
}

/**
 * Calculate time until campaign starts with unified logic
 */
export function calculateTimeUntilStart(targetDate: Date | string): {
  days: number
  hours: number
  totalHours: number
} {
  // Use consistent timezone handling
  const now = new Date()
  const target = new Date(targetDate)
  
  if (typeof window !== 'undefined') {
    // Client-side: use proper timezone conversion
    const nowInRomaniaString = now.toLocaleString('en-US', {
      timeZone: 'Europe/Bucharest'
    })
    const nowInRomania = new Date(nowInRomaniaString)
    nowInRomania.setHours(12, 0, 0, 0)
    target.setHours(12, 0, 0, 0)
    
    const diffMs = target.getTime() - nowInRomania.getTime()
    
    if (diffMs <= 0) {
      return { days: 0, hours: 0, totalHours: 0 }
    }
    
    const totalHours = Math.floor(diffMs / (1000 * 60 * 60))
    const days = Math.floor(totalHours / 24)
    const hours = totalHours % 24
    
    return { days, hours, totalHours }
  } else {
    // Server-side: use the deprecated function temporarily
    const nowInRomania = getCurrentDateInRomania()
    nowInRomania.setHours(12, 0, 0, 0)
    target.setHours(12, 0, 0, 0)
    
    const diffMs = target.getTime() - nowInRomania.getTime()
    
    if (diffMs <= 0) {
      return { days: 0, hours: 0, totalHours: 0 }
    }
    
    const totalHours = Math.floor(diffMs / (1000 * 60 * 60))
    const days = Math.floor(totalHours / 24)
    const hours = totalHours % 24
    
    return { days, hours, totalHours }
  }
}

/**
 * Calculate time remaining until campaign ends with unified logic
 */
export function calculateTimeRemaining(targetDate: Date | string): {
  days: number
  hours: number
  totalHours: number
} {
  // Use Romania timezone for consistent calculations with backend
  const now = getCurrentDateInRomania()
  const target = new Date(targetDate)
  
  // Set both dates to noon to avoid timezone issues
  now.setHours(12, 0, 0, 0)
  target.setHours(12, 0, 0, 0)
  
  const diffMs = target.getTime() - now.getTime()
  
  if (diffMs <= 0) {
    return { days: 0, hours: 0, totalHours: 0 }
  }
  
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60))
  const days = Math.floor(totalHours / 24)
  const hours = totalHours % 24
  
  return { days, hours, totalHours }
}

/**
 * Format campaign time message with standardized Romanian grammar
 */
export function formatCampaignTimeMessage(
  targetDate: Date | string,
  type: 'start' | 'end'
): {
  days: number
  hours: number
  totalHours: number
  formattedMessage: string
} {
  const timeData = type === 'start' 
    ? calculateTimeUntilStart(targetDate)
    : calculateTimeRemaining(targetDate)
    
  const { days, hours, totalHours } = timeData
  
  if (totalHours <= 0) {
    return {
      ...timeData,
      formattedMessage: type === 'start' 
        ? 'Campania a început' 
        : 'Campania s-a încheiat'
    }
  }
  
  let message = ''
  
  if (type === 'start') {
    if (days > 1) {
      message = `Campania începe în ${days} zile`
    } else if (days === 1) {
      message = 'Campania începe în 1 zi'
    } else if (hours > 1) {
      message = `Campania începe în ${hours} ore`
    } else if (hours === 1) {
      message = 'Campania începe în 1 oră'
    } else {
      message = 'Campania începe în curând'
    }
  } else {
    if (days > 1) {
      message = `Mai sunt ${days} zile din campanie`
    } else if (days === 1) {
      message = 'Mai este 1 zi din campanie'
    } else if (hours > 1) {
      message = `Mai sunt ${hours} ore din campanie`
    } else if (hours === 1) {
      message = 'Mai este 1 oră din campanie'
    } else {
      message = 'Campania se încheie în curând'
    }
  }
  
  return {
    ...timeData,
    formattedMessage: message
  }
}
