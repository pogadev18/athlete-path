import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface StepNavigationProps {
  currentStep: number
  totalSteps: number
  onBack: () => void
  onNext: () => void
  canGoBack: boolean
  canGoNext: boolean
  isSubmitting?: boolean
}

export default function StepNavigation({
  currentStep,
  totalSteps,
  onBack,
  onNext,
  canGoBack,
  canGoNext,
  isSubmitting
}: StepNavigationProps) {
  // Navigation is handled by each step component
  return null
}
