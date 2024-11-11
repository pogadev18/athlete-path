'use client'

import { AnimatePresence, motion } from 'framer-motion'

import { useState } from 'react'

import type { Athlete } from './steps/athletes-grid'
import type { SupportOption } from './components/support-option-card'

// steps
import { AthletesGrid } from './steps/athletes-grid' // step 0
import { SupportSelection } from './steps/support-selection' // step 1
import { PaymentMethod } from './steps/payment-method' // step 2

export type SelectedAthlete = {
  athlete: Athlete
  step: number
  selectedSupport?: {
    option: SupportOption | null
    amount: number
  }
}

// Animation variants for smoother transitions
const pageVariants = {
  initial: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 100 : -100
  }),
  animate: {
    opacity: 1,
    x: 0
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -100 : 100
  })
}

const pageTransition = {
  duration: 0.3
}

export const SupportFlowSection = () => {
  const [selectedAthlete, setSelectedAthlete] = useState<SelectedAthlete | null>(null)
  const [direction, setDirection] = useState(0)

  const handleAthleteSelect = (athlete: Athlete) => {
    setDirection(1) // Moving forward
    setSelectedAthlete({ athlete, step: 1 })
  }

  const handleSupportSelect = (option: SupportOption | null, amount: number) => {
    setDirection(1)
    setSelectedAthlete((prev) => (prev ? { ...prev, step: 2, selectedSupport: { option, amount } } : null))
  }

  const handleBack = () => {
    setDirection(-1)
    if (selectedAthlete?.step === 2) {
      setSelectedAthlete((prev) => (prev ? { ...prev, step: 1 } : null))
    } else {
      setSelectedAthlete(null)
    }
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait" custom={direction}>
        {!selectedAthlete ? (
          <motion.div
            key="athletes-grid"
            custom={direction}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            <AthletesGrid onAthleteSelect={handleAthleteSelect} />
          </motion.div>
        ) : selectedAthlete.step === 1 ? (
          <motion.div
            key="support-selection"
            custom={direction}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            <SupportSelection athlete={selectedAthlete.athlete} onBack={handleBack} onContinue={handleSupportSelect} />
          </motion.div>
        ) : (
          <motion.div
            key="payment-method"
            custom={direction}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            <PaymentMethod
              athlete={selectedAthlete.athlete}
              supportDetails={selectedAthlete.selectedSupport!}
              onBack={handleBack}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
