'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { SupportOptionCard, type SupportOption } from '../components/support-option-card'
import type { Athlete } from './athletes-grid'
import { captureEvent } from '@/lib/posthog'
import { CustomAmmountSelection } from '../components/custom-ammount-selection'
import { AthleteAvatarProfile } from '../components/athlete-avatar-profile'
import { env } from '@/env'
import { CheckoutCampaignButton } from '@/components/stripe/upgrade-button/checkout-campaign-button'

export const supportOptions: SupportOption[] = [
  {
    title: 'Suporter',
    price: 10,
    priceId: env.NEXT_PUBLIC_PRICE_ID_SUPORTER,
    benefits: ['Certificat digital de suporter', 'Updates despre progresul atletului', 'Mulțumiri pe social media']
  },
  {
    title: 'Super Fan',
    price: 30,
    priceId: env.NEXT_PUBLIC_PRICE_ID_SUPER_FAN,
    benefits: ['Toate beneficiile de Suporter', 'Video personalizat de mulțumire', 'Invitație la următoarea competiție']
  },
  {
    title: 'Campion',
    price: 50,
    priceId: env.NEXT_PUBLIC_PRICE_ID_CAMPION,
    benefits: ['Toate beneficiile de Super Fan', 'Meet & Greet cu atletul', 'Tricou / echipament oficial semnat']
  }
]

type ValidationError = {
  message: string
  type: 'error' | 'warning'
}

type SupportSelectionProps = {
  athlete: Athlete
  onBack: () => void
  onContinue: (option: SupportOption | null, amount: number) => void
}

export const SupportSelection = ({ athlete, onBack, onContinue }: SupportSelectionProps) => {
  const [selectedOption, setSelectedOption] = useState<SupportOption | null>(null)
  const [customAmount, setCustomAmount] = useState<string>('')
  const [validationError, setValidationError] = useState<ValidationError | null>(null)

  const getPackageForAmount = (amount: number): SupportOption | null => {
    return supportOptions.find((option) => option.price === amount) || null
  }

  const validateAmount = (value: string): ValidationError | null => {
    if (!value) return null

    const numValue = Number(value)

    if (isNaN(numValue)) {
      return { message: 'Te rugăm să introduci un număr valid', type: 'error' }
    }

    if (numValue <= 0) {
      return { message: 'Suma trebuie să fie mai mare decât 0', type: 'error' }
    }

    if (numValue > 10000) {
      return {
        message: 'În prezent, acceptăm donații de maxim 10,000€',
        type: 'error'
      }
    }

    if (numValue < 10) {
      return {
        message: 'Îți sugerăm să alegi una dintre opțiunile predefinite pentru beneficii extra',
        type: 'warning'
      }
    }

    return null
  }

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value

    // Prevent negative numbers and leading zeros
    if (value.startsWith('-') || value.startsWith('0')) {
      return
    }

    const numValue = Number(value)

    // Check if amount matches a package
    const matchingPackage = getPackageForAmount(numValue)

    if (matchingPackage) {
      setSelectedOption(matchingPackage)
      setCustomAmount(matchingPackage.price.toString())
    } else {
      setSelectedOption(null)
      setCustomAmount(value)
    }

    setValidationError(validateAmount(value))
  }

  const isValid = (): boolean => {
    if (selectedOption) return true
    if (!customAmount) return false

    const validation = validateAmount(customAmount)
    return validation === null || validation.type === 'warning'
  }

  const getDisplayAmount = (): string => {
    if (selectedOption) {
      return selectedOption.price.toLocaleString()
    }
    if (customAmount && !isNaN(Number(customAmount))) {
      return Number(customAmount).toLocaleString()
    }
    return '0'
  }

  const calculateProgressInfo = () => {
    const totalNeeded = athlete.needs.reduce((acc, need) => acc + need.amount, 0)
    const contributionAmount = selectedOption?.price || Number(customAmount) || 0
    const newAmount = athlete.amountRaised + contributionAmount
    const currentProgressPercent = Math.round((athlete.amountRaised / totalNeeded) * 100)
    const newProgressPercent = Math.round((newAmount / totalNeeded) * 100)
    const difference = newProgressPercent - currentProgressPercent
    const overflowAmount = newAmount - totalNeeded

    return {
      newProgressPercent,
      currentProgressPercent,
      difference,
      overflowAmount: overflowAmount > 0 ? Math.round(overflowAmount) : 0,
      isOverflow: newAmount > totalNeeded
    }
  }

  const handleContinue = async () => {
    if (isValid()) {
      onContinue(selectedOption, selectedOption?.price || Number(customAmount))

      if (customAmount) {
        await captureEvent('support_amount_selected', {
          actionType: 'click',
          component: 'support_selection',
          customAmount,
          step: 2,
          description: 'User selected a custom amount from the input'
        })
      }
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Fixed Header */}
      <div className="sticky top-0 bg-white py-5 border-b">
        <div className="w-full text-right">
          <span className="text-sm">Pasul 1 din 3</span>
        </div>

        {/* Athlete Mini Profile */}
        <AthleteAvatarProfile
          imageSrc={athlete.imageSrc}
          imageAlt={athlete.imageAlt}
          name={athlete.name}
          sport={athlete.sport}
        />

        {/* Progress Bar */}
        <div className="mt-8">
          <div className="flex justify-between mb-1">
            <p>Progres</p>
            <span className="text-orange-700">
              {(() => {
                const { isOverflow, newProgressPercent } = calculateProgressInfo()
                if (isOverflow) {
                  return 'Mai mult de 100%'
                }
                return `${newProgressPercent}%`
              })()}{' '}
            </span>
          </div>

          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            {/* Original progress */}
            <div
              className="h-full bg-orange-700 transition-all duration-500"
              style={{
                width: `${Math.round((athlete.amountRaised / athlete.needs.reduce((acc, need) => acc + need.amount, 0)) * 100)}%`
              }}
            />
            {/* Preview progress */}
            {calculateProgressInfo().difference > 0 && validationError?.type !== 'error' && (
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${calculateProgressInfo().difference}%` }}
                transition={{ duration: 0.5 }}
                className="h-full bg-orange-400 -mt-2"
                style={{
                  marginLeft: `${Math.round((athlete.amountRaised / athlete.needs.reduce((acc, need) => acc + need.amount, 0)) * 100)}%`
                }}
              />
            )}
          </div>

          {/* Amount details */}
          <p className="flex justify-between mt-2">
            <span>{athlete.amountRaised.toLocaleString()}€ strânși</span>
            <span className="whitespace-nowrap">
              din {athlete.needs.reduce((acc, need) => acc + need.amount, 0).toLocaleString()}€
            </span>
          </p>

          {/* Progress preview message */}
          {calculateProgressInfo().difference > 0 && validationError?.type !== 'error' && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-orange-700 mt-2">
              {(() => {
                const { isOverflow, overflowAmount, difference } = calculateProgressInfo()
                if (isOverflow) {
                  return `Cu susținerea ta se atinge target-ul + încă ${overflowAmount.toLocaleString()}€ peste.`
                }
                return `+${difference}% cu susținerea ta.`
              })()}
            </motion.p>
          )}
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto py-6">
        {/* Support Options */}
        <div className="space-y-5">
          {/* Custom Amount Section */}
          <div className="block m:hidden">
            <CustomAmmountSelection
              isOnMobile
              customAmount={customAmount}
              handleCustomAmountChange={handleCustomAmountChange}
              validationError={validationError}
            />
          </div>

          <p className="font-bold block m:hidden">Sau alege din pachetele de mai jos:</p>
          <p className="font-bold hidden m:block">Alege suma de sprijin:</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {supportOptions.map((option) => (
              <SupportOptionCard
                key={option.title}
                option={option}
                isSelected={selectedOption?.title === option.title}
                onSelect={setSelectedOption}
              />
            ))}
          </div>

          {/* Custom Amount Section */}
          <div className="hidden m:block">
            <CustomAmmountSelection
              customAmount={customAmount}
              handleCustomAmountChange={handleCustomAmountChange}
              validationError={validationError}
            />
          </div>
        </div>
      </div>

      {/* Fixed Footer */}
      {/* TODO: calculate stripe commisions and the platform comissions when showing the progress of the campaign!!! */}
      <div className="sticky bottom-0 px-6 py-5 bg-white border-t border-gray-300">
        <CheckoutCampaignButton
          athleteName={athlete.name}
          priceId={selectedOption?.priceId!}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white disabled:bg-gray-300"
        >
          Continuă cu {getDisplayAmount()}€
        </CheckoutCampaignButton>
      </div>
    </div>
  )
}
