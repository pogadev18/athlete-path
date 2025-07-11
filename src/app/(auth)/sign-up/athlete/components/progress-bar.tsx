import { Check } from 'lucide-react'

interface ProgressBarProps {
  currentStep: number
  totalSteps: number
}

export default function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  const progress = (currentStep / totalSteps) * 100

  return (
    <div className="w-full">
      <div className="flex items-center justify-center gap-8 mb-4">
        {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
          <div
            key={step}
            className={`
              w-[50px] h-[50px] rounded-full flex items-center justify-center font-semibold
              ${
                step < currentStep
                  ? 'bg-primaryOrange text-white'
                  : step === currentStep
                    ? 'bg-primaryOrange text-white animate-pulse'
                    : 'bg-muted text-muted-foreground'
              }
            `}
          >
            {step < currentStep ? <Check className="w-5 h-5" /> : step}
          </div>
        ))}
      </div>

      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
        <div className="bg-primary h-full transition-all duration-300 ease-out" style={{ width: `${progress}%` }} />
      </div>

      <div className="text-center mt-2">
        <p className="text-muted-foreground">
          Pas {currentStep} din {totalSteps} - {Math.round(progress)}% completat
        </p>
      </div>
    </div>
  )
}
