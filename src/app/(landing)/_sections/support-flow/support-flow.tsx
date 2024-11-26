'use client'

import { Sheet, SheetContent } from '@/components/ui/sheet'
import { usePostHog } from 'posthog-js/react'

import { useState } from 'react'

import type { Athlete } from './steps/athletes-grid'
import type { SupportOption } from './components/support-option-card'

// steps
import { AthletesGrid } from './steps/athletes-grid' // step 0 (initial view)
import { SupportSelection } from './steps/support-selection' // step 1
import { PaymentMethod } from './steps/payment-method' // step 2
import { EarlyAccess } from './steps/early-access' // step 3
import { testPostHogEvent } from '@/lib/posthog'
import { env } from '@/env'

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
  const posthog = usePostHog()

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

  const onAthleteSelect = async (athlete: Athlete) => {
    setSelectedAthlete({ athlete, step: 1 })

    const posthogEventName = 'user_support_flow_started'

    const posthogProperties = {
      actionType: 'click',
      component: 'support_flow',
      athleteName: athlete.name,
      step: 1,
      description: 'User selected an athlete to support and can now see the payment options'
    }

    if (env.NEXT_PUBLIC_APP_ENV === 'development' || env.NEXT_PUBLIC_POSTHOG_TEST_MODE) {
      const paramsForTestMode = {
        posthog,
        eventName: posthogEventName,
        properties: posthogProperties
      }

      await testPostHogEvent(paramsForTestMode)
    }

    // catch event in production
    posthog.capture(posthogEventName, posthogProperties)
  }

  return (
    <>
      {/* Grid is always visible in background */}
      <AthletesGrid onAthleteSelect={onAthleteSelect} />

      {/* Sheet for the flow */}
      <Sheet
        modal
        open={!!selectedAthlete}
        onOpenChange={(open) => {
          if (!open) setSelectedAthlete(null)
        }}
      >
        <SheetContent
          side="left"
          className="h-[100dvh] overflow-y-auto m:h-[100vh] w-[90%] m:max-w-3xl m:mx-auto py-0 pt-5 m:pt-10"
        >
          {renderContent()}
        </SheetContent>
      </Sheet>
    </>
  )
}
