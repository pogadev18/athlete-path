'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import PersonalInfoStep from './steps/personal-info'
import AchievementsStep from './steps/achievements'
import ConsentStep from './steps/consent'
import ProgressBar from './components/progress-bar'
import StepNavigation from './components/step-navigation'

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

const STEPS = [
  { id: 1, name: 'Informații Personale', component: PersonalInfoStep },
  { id: 2, name: 'Realizări Sportive', component: AchievementsStep },
  { id: 3, name: 'Consimțământ Legal', component: ConsentStep }
]

export default function AthleteRegistrationPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentStep = parseInt(searchParams.get('step') || '1')
  
  const [formData, setFormData] = useState<Partial<AthleteRegistrationData>>(() => {
    // Try to load saved data from sessionStorage
    if (typeof window !== 'undefined') {
      const saved = sessionStorage.getItem('athleteRegistration')
      return saved ? JSON.parse(saved) : {}
    }
    return {}
  })

  const updateFormData = (data: Partial<AthleteRegistrationData>) => {
    const newData = { ...formData, ...data }
    setFormData(newData)
    
    // Save to sessionStorage
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('athleteRegistration', JSON.stringify(newData))
    }
  }

  const goToStep = (step: number) => {
    router.push(`/sign-up/athlete?step=${step}`)
  }

  const CurrentStepComponent = STEPS[currentStep - 1].component

  return (
    <div className="container py-10 max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-center mb-2">Înregistrare Sportiv</h1>
        <p className="text-center text-muted-foreground">
          Completează informațiile pentru a-ți crea profilul de sportiv
        </p>
      </div>

      <ProgressBar currentStep={currentStep} totalSteps={STEPS.length} />

      <div className="mt-8">
        <CurrentStepComponent
          data={formData}
          updateData={updateFormData}
          onNext={() => {
            if (currentStep < STEPS.length) {
              goToStep(currentStep + 1)
            }
          }}
          onBack={() => {
            if (currentStep > 1) {
              goToStep(currentStep - 1)
            }
          }}
        />
      </div>

      <StepNavigation
        currentStep={currentStep}
        totalSteps={STEPS.length}
        onBack={() => goToStep(currentStep - 1)}
        onNext={() => goToStep(currentStep + 1)}
        canGoBack={currentStep > 1}
        canGoNext={false} // This will be controlled by each step
      />
    </div>
  )
}