'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import PersonalInfoStep from './steps/personal-info'
import SportsInfoStep from './steps/sports-info'
import ParentInfoStep from './steps/parent-info'
import ProgressBar from '../../components/progress-bar'
import { useServerAction } from 'zsa-react'
import { getUserProfileAction } from '../actions'
import { differenceInYears } from 'date-fns'

export type ProfileCompletionData = {
  // Personal Info
  fullName: string
  dateOfBirth: string
  phone: string
  
  // Sports Info
  sport: string
  city: string
  clubAffiliation?: string
  
  // Parent Info (for minors)
  parentEmail?: string
  parentPhone?: string
}

export default function CompleteProfileContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentStep = parseInt(searchParams.get('step') || '1')
  const [isLoading, setIsLoading] = useState(true)
  const [formData, setFormData] = useState<Partial<ProfileCompletionData>>({})
  const [isMinor, setIsMinor] = useState(false)

  const { execute: getUserProfile } = useServerAction(getUserProfileAction, {
    onSuccess(data) {
      const user = data.data
      if (user) {
        setFormData({
          fullName: user.fullName || '',
          dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth).toISOString() : '',
          phone: user.phone || '',
          sport: user.sport || '',
          city: user.city || '',
          clubAffiliation: user.clubAffiliation || '',
          parentEmail: user.parentEmail || '',
          parentPhone: user.parentPhone || ''
        })
        
        // Check if already completed
        if (user.fullName && user.dateOfBirth && user.phone && user.sport && user.city) {
          router.push('/sign-up/athlete/consent')
        }
      }
      setIsLoading(false)
    },
    onError() {
      setIsLoading(false)
    }
  })

  useEffect(() => {
    getUserProfile()
  }, [])

  useEffect(() => {
    if (formData.dateOfBirth) {
      const age = differenceInYears(new Date(), new Date(formData.dateOfBirth))
      setIsMinor(age < 18)
    }
  }, [formData.dateOfBirth])

  const updateFormData = (data: Partial<ProfileCompletionData>) => {
    setFormData(prev => ({ ...prev, ...data }))
  }

  const goToStep = (step: number) => {
    router.push(`/sign-up/athlete/complete-profile?step=${step}`)
  }

  if (isLoading) {
    return (
      <div className="container py-10 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primaryOrange mx-auto mb-4"></div>
          <p>Se încarcă...</p>
        </div>
      </div>
    )
  }

  // Dynamic steps based on whether user is minor
  const STEPS = [
    { id: 1, name: 'Informații Personale', component: PersonalInfoStep },
    { id: 2, name: 'Informații Sportive', component: SportsInfoStep },
    ...(isMinor ? [{ id: 3, name: 'Informații Părinte/Tutore', component: ParentInfoStep }] : [])
  ]

  const CurrentStepComponent = STEPS.find(s => s.id === currentStep)?.component || PersonalInfoStep

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      <div className="mb-8">
        <h1 className="text-center mb-3">Completează profilul</h1>
        <h3 className="text-center">Finalizează înregistrarea completând informațiile de mai jos</h3>
      </div>

      <ProgressBar currentStep={currentStep} totalSteps={STEPS.length} />

      <div className="mt-8">
        <CurrentStepComponent
          data={formData}
          updateData={updateFormData}
          onNext={() => {
            if (currentStep < STEPS.length) {
              goToStep(currentStep + 1)
            } else {
              router.push('/sign-up/athlete/consent')
            }
          }}
          onBack={() => {
            if (currentStep > 1) {
              goToStep(currentStep - 1)
            }
          }}
          isMinor={isMinor}
        />
      </div>
    </div>
  )
}