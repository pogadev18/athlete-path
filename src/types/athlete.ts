import type { AthleteAchievement, AthleteMedia, AthleteStoryAnswer } from '@/db/schema'

export interface AthleteProfile {
  id: number
  fullName: string | null
  email: string | null
  sport: string | null
  city: string | null
  country: string | null
  clubAffiliation: string | null
  dateOfBirth: Date | null
  profileImageUrl?: string
  createdAt?: Date
}

export interface AthleteWithDetails extends AthleteProfile {
  achievements: AthleteAchievement[]
  media: AthleteMedia[]
  story: AthleteStoryAnswer[]
}

export interface AthleteBasicInfo {
  id: number
  fullName: string | null
  sport: string | null
  city: string | null
  profileImageId: string | null
  profileImageExtension?: string
  userId?: number
}

export interface AthleteListItem extends AthleteBasicInfo {
  profileImageUrl?: string
}