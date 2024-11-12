'use client'

import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { useState } from 'react'

import type { Athlete } from './steps/athletes-grid'
import type { SupportOption } from './components/support-option-card'

// steps
import { AthletesGrid } from './steps/athletes-grid' // step 0 (initial view)
import { SupportSelection } from './steps/support-selection' // step 1
import { PaymentMethod } from './steps/payment-method' // step 2
import { EarlyAccess } from './steps/early-access' // step 3

export type SelectedAthlete = {
  athlete: Athlete
  step: number
  selectedSupport?: {
    option: SupportOption | null
    amount: number
  }
  paymentMethod?: 'card' | 'paypal'
}

export const SupportFlowSection = () => {
  const [selectedAthlete, setSelectedAthlete] = useState<SelectedAthlete | null>(null)

  const renderContent = () => {
    if (!selectedAthlete) return null

    switch (selectedAthlete.step) {
      case 1:
        return (
          <SupportSelection
            athlete={selectedAthlete.athlete}
            onBack={() => setSelectedAthlete(null)}
            onContinue={(option, amount) =>
              setSelectedAthlete((prev) => (prev ? { ...prev, step: 2, selectedSupport: { option, amount } } : null))
            }
          />
        )
      case 2:
        return (
          <PaymentMethod
            athlete={selectedAthlete.athlete}
            supportDetails={selectedAthlete.selectedSupport!}
            onBack={() => setSelectedAthlete((prev) => (prev ? { ...prev, step: 1 } : null))}
            onContinue={(method) =>
              setSelectedAthlete((prev) => (prev ? { ...prev, step: 3, paymentMethod: method } : null))
            }
          />
        )
      case 3:
        return (
          <EarlyAccess
            athlete={selectedAthlete.athlete}
            supportDetails={selectedAthlete.selectedSupport!}
            onReset={() => setSelectedAthlete(null)}
          />
        )
    }
  }

  return (
    <>
      {/* Grid is always visible in background */}
      <AthletesGrid onAthleteSelect={(athlete) => setSelectedAthlete({ athlete, step: 1 })} />

      {/* Sheet for the flow */}
      <Sheet
        open={!!selectedAthlete}
        onOpenChange={(open) => {
          if (!open) setSelectedAthlete(null)
        }}
      >
        <SheetContent
          side="bottom"
          className="h-[90dvh] overflow-y-auto m:h-[95vh] m:max-w-3xl m:mx-auto m:rounded-t-[20px] py-0 pt-5 m:pt-10"
        >
          {renderContent()}
        </SheetContent>
      </Sheet>
    </>
  )
}
