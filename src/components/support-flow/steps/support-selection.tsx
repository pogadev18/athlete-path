'use client'

import { useState } from 'react'
import { SupportOptionCard, type SupportOption } from '../components/support-option-card'
import { CustomAmmountSelection } from '../components/custom-ammount-selection'
import { AthleteAvatarProfile } from '../components/athlete-avatar-profile'
import { env } from '@/env'
import { CheckoutCampaignButton } from '@/components/stripe/campaign-button/checkout-campaign-button'
import { getPriceIdForAmount } from '@/util/stripe/price-id-utilities'
import { AthleteInfo } from '@/app/athletes/[id]/campaigns/components/hero-campaign'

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
  campaign: AthleteInfo
  onBack: () => void
  onContinue: (option: SupportOption | null, amount: number) => void
}

export const SupportSelection = ({ campaign }: SupportSelectionProps) => {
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

    if (numValue < 5) {
      return { message: 'Suma minimă este de 5€', type: 'error' }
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

    // Empty input case - keep the card selected if any
    if (value === '') {
      setCustomAmount('')
      setValidationError(null)
      return
    }

    const numValue = Number(value)

    // Always update the custom amount first
    setCustomAmount(value)

    // Set validation error based on current value
    setValidationError(validateAmount(value))

    // Handle the package matching logic
    const matchingPackage = getPackageForAmount(numValue)

    // When typing in custom input, prioritize it over card selection
    if (matchingPackage) {
      // Only automatically select a card if exact match is found
      setSelectedOption(matchingPackage)
    } else {
      // If typing in custom input with a value that doesn't match any card,
      // deselect any currently selected card
      setSelectedOption(null)
    }
  }

  const handleOptionSelect = (option: SupportOption) => {
    // Toggle selection: If the same option is clicked again, deselect it
    if (selectedOption?.title === option.title) {
      setSelectedOption(null)
      setCustomAmount('') // Clear the amount when deselecting
      setValidationError(null)
    } else {
      setSelectedOption(option)
      setCustomAmount(option.price.toString())
      setValidationError(null) // Clear any validation errors when selecting a predefined option
    }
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

  // Determine if the button should be disabled
  const isButtonDisabled = (): boolean => {
    // If there's a validation error of type 'error', disable the button
    if (validationError && validationError.type === 'error') {
      return true
    }

    // If we have a selected package, button should be enabled
    if (selectedOption) {
      return false
    }

    // If custom amount is entered but no package is selected, check if the amount is valid
    if (customAmount) {
      const numAmount = Number(customAmount)
      return isNaN(numAmount) || numAmount < 5
    }

    // If nothing is selected and no custom amount, disable the button
    return true
  }

  // Get the price ID for checkout based on selection or custom amount
  const getCheckoutPriceId = (): string => {
    // If we have a selected option with a priceId, use that
    if (selectedOption?.priceId) {
      return selectedOption.priceId
    }

    // If we have a custom amount that matches a predefined amount, return its price ID
    const numAmount = Number(customAmount)
    if (!isNaN(numAmount) && numAmount >= 5) {
      const matchingPriceId = getPriceIdForAmount(numAmount)
      if (matchingPriceId) {
        return matchingPriceId
      }
    }

    // For true custom amounts, return empty string
    return ''
  }
  // Get the effective amount for checkout based on selection or custom input
  const getEffectiveAmount = (): number => {
    // If we have a selected option, use its price
    if (selectedOption) {
      return selectedOption.price
    }

    // Otherwise, use the custom amount if valid
    const numAmount = Number(customAmount)
    return !isNaN(numAmount) ? numAmount : 0
  }

  return (
    <div className="flex flex-col h-full">
      {/* Fixed Header */}
      <div className="sticky top-0 bg-white py-5 border-b">
        {/* Athlete Mini Profile */}
        <AthleteAvatarProfile
          imageSrc={campaign.athleteImageSrc}
          imageAlt={campaign.athleteImageAlt}
          name={campaign.athleteName}
          sport={campaign.athleteSport}
        />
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
                onSelect={handleOptionSelect}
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
      <div className="sticky bottom-0 px-6 py-5 bg-white border-t border-gray-300">
        <CheckoutCampaignButton
          athleteName={campaign.athleteName}
          athleteSport={campaign.athleteSport}
          athleteId={campaign.athleteId}
          priceId={getCheckoutPriceId()}
          campaignId={campaign.id}
          isDisabled={isButtonDisabled()}
          customAmount={getEffectiveAmount().toString()}
          className="w-full bg-primaryOrange hover:bg-orange-700 text-white disabled:bg-gray-300"
        >
          Continuă cu {getDisplayAmount()}€
        </CheckoutCampaignButton>
      </div>
    </div>
  )
}
