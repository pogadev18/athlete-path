'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { captureEvent } from '@/lib/posthog'

export type SupportOption = {
  title: string
  price: number
  priceId: string
  benefits: string[]
}

type SupportOptionCardProps = {
  option: SupportOption
  isSelected: boolean
  onSelect: (option: SupportOption) => void
}

export const SupportOptionCard = ({ option, isSelected, onSelect }: SupportOptionCardProps) => {
  const handleOnClick = async () => {
    onSelect(option)

    await captureEvent('support_amount_selected', {
      actionType: 'click',
      component: 'support_option_card',
      amount: option.price,
      benefits: option.benefits,
      title: option.title,
      step: 2,
      description: 'User selected the amount to support the athlete via the predefined options / cards'
    })
  }

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={handleOnClick}
      className={`
        relative cursor-pointer rounded-xl p-4 py-10
        transition-all duration-75 ease-in-out
        ${
          isSelected
            ? 'bg-orange-50 border-2 border-orange-500 shadow-md'
            : 'bg-white border border-gray-200 hover:border-orange-200 hover:shadow-md'
        }
      `}
    >
      {/* Selected indicator */}
      {isSelected && (
        <div className="absolute top-3 right-3 w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
          <Check className="w-4 h-4 text-white" />
        </div>
      )}

      {/* Title */}
      <h3 className="text-2xl font-bold">{option.title}</h3>

      {/* Amount */}
      <div className="my-5">
        <div className="text-4xl font-bold text-orange-600">{option.price}€</div>
      </div>

      {/* Benefits */}
      <ul className="space-y-4">
        {option.benefits.map((benefit, index) => (
          <li key={index} className="flex items-start gap-2">
            <div className={`rounded-full p-1 ${isSelected ? 'bg-orange-200' : 'bg-orange-100'}`}>
              <Check className={`w-4 h-4 ${isSelected ? 'text-orange-600' : 'text-orange-500'}`} />
            </div>
            <span className="text-sm block text-left">{benefit}</span>
          </li>
        ))}
      </ul>

      {/* Bottom selected indicator/message - optional enhancement */}
      {isSelected && <div className="mt-4 text-center text-sm font-medium text-orange-600">Opțiune selectată</div>}
    </motion.div>
  )
}
