'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { createCampaignAction } from '../../actions'
import { useServerAction } from 'zsa-react'
import { CampaignObjectiveStep } from './campaign-objective-step'
import { CampaignBudgetStep } from './campaign-budget-step'
import { CampaignReviewStep } from './campaign-review-step'
import { toast } from 'sonner'

export interface CampaignFormData {
  objective: string
  startDate: Date
  endDate: Date
  needs: Array<{
    title: string
    amountCents: number
  }>
}

const STEPS = [
  { id: 1, title: 'Obiectiv', description: 'Definește obiectivul campaniei' },
  { id: 2, title: 'Buget', description: 'Adaugă elementele de buget' },
  { id: 3, title: 'Revizuire', description: 'Verifică și trimite campania' }
]

export function CampaignCreationForm() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<CampaignFormData>({
    objective: '',
    startDate: new Date(),
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    needs: []
  })

  const { execute: createCampaign, isPending: isCreating } = useServerAction(createCampaignAction, {
    onSuccess: ({ data }) => {
      toast.success('Campania a fost creată cu succes!')
      router.push('/dashboard/athlete/campaigns')
    },
    onError: ({ err }) => {
      toast.error(err.message || 'A apărut o eroare')
    }
  })

  const updateFormData = (updates: Partial<CampaignFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }))
  }

  const handleNext = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    try {
      await createCampaign(formData)
    } catch (error) {
      // Error handling is managed by the server action
    }
  }

  const progress = (currentStep / STEPS.length) * 100

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <h3>
              Pasul {currentStep} din {STEPS.length}
            </h3>
            <p>{Math.round(progress)}% completat</p>
          </div>
          <Progress value={progress} className="w-full" />
        </CardHeader>
        <CardContent>
          <div className="flex justify-between">
            {STEPS.map((step) => (
              <div key={step.id} className="flex-1 text-center">
                <div
                  className={`w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center text-sm font-medium ${
                    step.id === currentStep
                      ? 'bg-primaryOrange text-white'
                      : step.id < currentStep
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {step.id}
                </div>
                <p className="text-sm font-medium">{step.title}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      {currentStep === 1 && <CampaignObjectiveStep data={formData} updateData={updateFormData} onNext={handleNext} />}

      {currentStep === 2 && (
        <CampaignBudgetStep data={formData} updateData={updateFormData} onNext={handleNext} onBack={handleBack} />
      )}

      {currentStep === 3 && (
        <CampaignReviewStep data={formData} onBack={handleBack} onSubmit={handleSubmit} isSubmitting={isCreating} />
      )}
    </div>
  )
}
