'use client'
import Image from 'next/image'

import { useState } from 'react'
import { ChevronLeft, CreditCard, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Athlete } from './athletes-grid'
import type { SupportOption } from '../components/support-option-card'
import { cn } from '@/lib/utils'
import { captureEvent } from '@/lib/posthog'

type PaymentMethodProps = {
  athlete: Athlete
  supportDetails: {
    option: SupportOption | null
    amount: number
  }
  onBack: () => void
  onContinue: (method: 'card' | 'paypal') => void
}

type PaymentType = 'card' | 'paypal'

export const PaymentMethod = ({ athlete, supportDetails, onBack, onContinue }: PaymentMethodProps) => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentType | null>(null)

  const handleContinue = async () => {
    if (selectedMethod) {
      onContinue(selectedMethod)

      await captureEvent('support_ready_to_pay', {
        actionType: 'click',
        component: 'payment_method',
        method: selectedMethod,
        finalAmount: supportDetails.amount,
        step: 3,
        description:
          'User selected the payment method to support the athlete. The user is now ready to proceed to final payment step.'
      })
    }
  }

  const handleCardSelect = async () => {
    setSelectedMethod('card')

    await captureEvent('support_select_payment_method', {
      actionType: 'click',
      component: 'payment_method',
      method: 'card',
      step: 2,
      description: 'User selected card payment method to support the athlete.'
    })
  }

  const handlePaypalSelect = async () => {
    setSelectedMethod('paypal')

    await captureEvent('support_select_payment_method', {
      actionType: 'click',
      component: 'payment_method',
      method: 'paypal',
      step: 2,
      description: 'User selected PayPal payment method to support the athlete.'
    })
  }

  return (
    <div className="flex flex-col h-full">
      {/* Fixed Header */}
      <div className="sticky top-0 bg-white py-5 border-b">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="flex items-center text-sm">
            <ChevronLeft className="w-5 h-5" />
            <span>Înapoi</span>
          </button>
          <span className="text-sm">Pasul 2 din 3</span>
        </div>

        {/* Athlete Mini Profile */}
        <div className="mt-6 flex items-center gap-3">
          <div className="w-[80px] h-[80px] bg-gray-100 rounded-full flex items-center justify-center">
            <Image width={120} height={120} className="rounded-full" src={athlete.imageSrc} alt={athlete.imageAlt} />
          </div>
          <div>
            <p className="font-medium">{athlete.name}</p>
            <p className="text-sm">{athlete.sport}</p>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto py-6">
        <p className="font-bold mb-6">Alege metoda de plată:</p>

        {/* Payment Options */}
        <div className="space-y-4">
          {/* Card Payment Option */}
          <button
            onClick={handleCardSelect}
            className={`
              w-full p-4 rounded-xl border-2 flex items-center gap-4
              transition-all duration-200
              ${
                selectedMethod === 'card' ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-orange-200'
              }
            `}
          >
            <CreditCard className="w-6 h-6 ''" />
            <div className="flex-1 text-left">
              <p className="font-bold">Card Bancar</p>
              <p className="text-sm">Plată sigură prin Stripe</p>
            </div>
            <div
              className={cn('w-5 h-5 rounded-full border-2 transition-all duration-200 border-gray-300', {
                'border-orange-500 bg-orange-500': selectedMethod === 'card'
              })}
            >
              {selectedMethod === 'card' && <div className="w-full h-full rounded-full bg-white scale-[0.4]" />}
            </div>
          </button>

          {/* PayPal Option */}
          <button
            onClick={handlePaypalSelect}
            className={cn(
              'w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all duration-200 border-gray-200 hover:border-orange-200',
              {
                'border-orange-500 bg-orange-50': selectedMethod === 'paypal'
              }
            )}
          >
            <div className="w-6 h-6 flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-[#00457C]" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-bold">PayPal</p>
              <p className="text-sm">Conectare cu contul PayPal</p>
            </div>
            <div
              className={cn('w-5 h-5 rounded-full border-2 transition-all duration-200', {
                'border-orange-500 bg-orange-500': selectedMethod === 'paypal'
              })}
            >
              {selectedMethod === 'paypal' && <div className="w-full h-full rounded-full bg-white scale-[0.4]" />}
            </div>
          </button>
        </div>

        <p className="text-2xl mt-6 font-bold">
          Suma aleasă: <span className="text-orange-700">{supportDetails.amount.toLocaleString()}€</span>
        </p>
      </div>

      {/* Fixed Footer */}
      <div className="sticky bottom-0 px-6 py-5 bg-white border-t border-gray-300">
        <Button
          onClick={handleContinue}
          disabled={!selectedMethod}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white"
        >
          {selectedMethod === 'card' ? 'Continuă cu Card Bancar' : 'Continuă cu PayPal'}
        </Button>
      </div>
    </div>
  )
}
