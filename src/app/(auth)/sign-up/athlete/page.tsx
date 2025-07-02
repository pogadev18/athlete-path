import { Suspense } from 'react'
import AthleteRegistrationContent from './components/athlete-registration-content'

export type AthleteRegistrationData = {
  // Step 1: Personal Info
  email: string
  password: string
  passwordConfirmation: string
  fullName: string
  dateOfBirth: string
  phone: string
  sport: string
  country: string
  city: string
  clubAffiliation?: string
  parentEmail?: string
  parentPhone?: string

  // Step 2: Achievements
  achievements: Array<{
    competitionName: string
    year: number
    category: string
    place: number
    additionalInfo?: string
  }>

  // Step 3: Consent
  agreedToTerms: boolean
  agreedToPrivacy: boolean
  parentConsent?: boolean
}

export default function AthleteRegistrationPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AthleteRegistrationContent />
    </Suspense>
  )
}
