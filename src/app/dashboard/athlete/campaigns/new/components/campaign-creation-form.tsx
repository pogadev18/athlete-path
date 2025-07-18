'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { createCampaignAction } from '../../actions'
import { useServerAction } from 'zsa-react'
import { CampaignObjectiveStep } from './campaign-objective-step'
import { CampaignBudgetStep } from './campaign-budget-step'
import { CampaignReviewStep } from './campaign-review-step'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

export interface CampaignFormData {
  title: string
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

const STORAGE_KEY = 'campaignCreationForm'

export function CampaignCreationForm() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [showAutoSaveNotice, setShowAutoSaveNotice] = useState(false)
  
  // Initialize form data from localStorage
  const [formData, setFormData] = useState<CampaignFormData>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        try {
          const parsedData = JSON.parse(saved)
          // Convert date strings back to Date objects
          return {
            ...parsedData,
            startDate: new Date(parsedData.startDate),
            endDate: new Date(parsedData.endDate)
          }
        } catch (error) {
          console.error('Error parsing saved form data:', error)
        }
      }
    }
    
    return {
      title: '',
      objective: '',
      startDate: new Date(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      needs: []
    }
  })

  // Save to localStorage whenever formData changes (with debounce)
  useEffect(() => {
    const saveTimer = setTimeout(() => {
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(formData))
        
        // Show auto-save notice briefly
        setShowAutoSaveNotice(true)
        const hideTimer = setTimeout(() => setShowAutoSaveNotice(false), 2000)
        
        return () => clearTimeout(hideTimer)
      }
    }, 500) // Debounce for 500ms
    
    return () => clearTimeout(saveTimer)
  }, [formData])

  const { execute: createCampaign, isPending: isCreating } = useServerAction(createCampaignAction, {
    onSuccess: ({ data }) => {
      // Clear localStorage after successful creation
      if (typeof window !== 'undefined') {
        localStorage.removeItem(STORAGE_KEY)
      }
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
    <div className="space-y-6 relative">
      {/* Auto-save notice */}
      {showAutoSaveNotice && (
        <div className="fixed top-20 right-4 z-50 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-2 rounded-lg shadow-md text-sm">
            ✓ Salvat automat
          </div>
        </div>
      )}

      {/* Info message about auto-save */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start justify-between">
          <p className="text-sm text-blue-800 flex-1">
            <strong>💡 Notă:</strong> Informațiile tale sunt salvate automat local în browser. 
            Poți închide această pagină și reveni mai târziu pentru a continua de unde ai rămas.
          </p>
          {(formData.title || formData.objective || formData.needs.length > 0) && (
            <button
              onClick={() => {
                if (window.confirm('Ești sigur că vrei să ștergi toate informațiile salvate și să începi de la zero?')) {
                  localStorage.removeItem(STORAGE_KEY)
                  setFormData({
                    title: '',
                    objective: '',
                    startDate: new Date(),
                    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
                    needs: []
                  })
                  setCurrentStep(1)
                  toast.info('Formular resetat')
                }
              }}
              className="ml-4 text-xs text-blue-600 hover:text-blue-800 underline whitespace-nowrap"
            >
              Șterge datele salvate
            </button>
          )}
        </div>
      </div>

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
