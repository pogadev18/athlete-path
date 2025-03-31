'use client'

import { useState, useEffect } from 'react'
import { CustomSupportButton } from './stripe/custom-support-button/custom-support-button'
import { Euro } from 'lucide-react'
import { Button } from './ui/button'

export const CustomSupport = () => {
  const [amount, setAmount] = useState<string>('5')
  const [isValid, setIsValid] = useState<boolean>(true)
  const [errorMessage, setErrorMessage] = useState<string>('')
  const [isFocused, setIsFocused] = useState<boolean>(false)

  // Validate amount whenever it changes
  useEffect(() => {
    validateAmount(amount)
  }, [amount])

  const validateAmount = (value: string) => {
    // Allow empty input during typing
    if (!value) {
      setIsValid(false)
      setErrorMessage('Vă rugăm introduceți o sumă')
      return
    }

    // Check if it's a valid number
    const numValue = parseFloat(value)
    if (isNaN(numValue)) {
      setIsValid(false)
      setErrorMessage('Vă rugăm introduceți o sumă validă')
      return
    }

    // Check minimum amount
    if (numValue < 5) {
      setIsValid(false)
      setErrorMessage('Suma minimă este de 5 EUR')
      return
    }

    // Check maximum amount (optional, set a reasonable limit)
    if (numValue > 10000) {
      setIsValid(false)
      setErrorMessage('Suma maximă este de 10.000 EUR')
      return
    }

    // Valid amount
    setIsValid(true)
    setErrorMessage('')
  }

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value

    // Allow only numbers and a single decimal point
    if (value === '' || /^\d*\.?\d{0,2}$/.test(value)) {
      setAmount(value)
    }
  }

  const formatButtonText = () => {
    const displayAmount = amount && parseFloat(amount) > 0 ? parseFloat(amount).toFixed(2) : '0'
    return `Susține-ne cu ${displayAmount} EUR`
  }

  return (
    <div className="bg-white rounded-md p-6 shadow-md">
      <div className="mb-8">
        <h3 className="mb-6">Alege sau introdu suma cu care dorești să contribui</h3>

        {/* Amount Input Field */}
        <div className="relative">
          <div
            className={`
            flex items-center border-2 rounded-md overflow-hidden transition-all 
            ${isFocused ? 'border-orange-700 ring-2 ring-orange-400' : 'border-primaryOrange'} 
            ${!isValid ? 'border-red-500 ' : ''}
          `}
          >
            {/* Currency Symbol */}
            <div className="flex items-center justify-center h-full px-4 py-3">
              <Euro className="h-6 w-6 text-gray-500 dark:text-gray-300" />
            </div>

            {/* Input Field */}
            <input
              type="text"
              value={amount}
              onChange={handleAmountChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="5.00"
              className="flex-grow py-3 text-3xl font-medium focus:outline-none bg-transparent"
              aria-label="Suma de susținut în EUR"
            />
          </div>

          {/* Error Message */}
          {!isValid && <p className="text-red-500 dark:text-red-400 text-sm mt-2">{errorMessage}</p>}

          {/* Minimum Information */}
          <p className="text-sm mt-2">Suma minimă: 5 EUR</p>
        </div>
      </div>

      {/* Quick Amount Selectors */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {[10, 30, 50].map((quickAmount) => (
          <Button
            key={quickAmount}
            type="button"
            onClick={() => setAmount(quickAmount.toString())}
            className={`
              px-4 py-2 rounded-md border transition-all hover:bg-transparent hover:text-primaryOrange
              ${parseInt(amount) === quickAmount ? 'bg-green-600 text-white hover:bg-green-600 hover:text-white' : 'border-orange-600 bg-white text-black'}
            `}
          >
            {quickAmount} EUR
          </Button>
        ))}
      </div>

      {/* Support Button */}
      <div className="mt-6">
        <CustomSupportButton
          className="w-full py-4 text-lg bg-primaryOrange hover:bg-orange-700 text-white transition-colors"
          isDisabled={!isValid}
          customAmount={amount}
        >
          {formatButtonText()}
        </CustomSupportButton>
      </div>
    </div>
  )
}
