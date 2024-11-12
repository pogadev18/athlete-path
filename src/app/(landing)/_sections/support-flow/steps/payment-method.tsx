import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, CreditCard, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Athlete } from './athletes-grid'
import type { SupportOption } from '../components/support-option-card'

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

const PaymentMethodCard = ({
  type,
  isSelected,
  onSelect
}: {
  type: PaymentType
  isSelected: boolean
  onSelect: () => void
}) => (
  <motion.div
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onSelect}
    className={`
      cursor-pointer rounded-xl p-4
      transition-all duration-200 ease-in-out
      flex items-center gap-4
      ${
        isSelected
          ? 'bg-orange-50 border-2 border-orange-500'
          : 'bg-white border border-gray-200 hover:border-orange-200'
      }
    `}
  >
    {type === 'card' ? (
      <CreditCard className="w-6 h-6 text-gray-600" />
    ) : (
      <CreditCard className="w-6 h-6 text-[#00457C]" />
    )}
    <div className="flex-1">
      <h3 className="font-medium">{type === 'card' ? 'Card Bancar' : 'PayPal'}</h3>
      <p className="text-sm text-gray-600">
        {type === 'card' ? 'Plată sigură prin Stripe' : 'Conectare cu contul PayPal'}
      </p>
    </div>
    <div
      className={`
      w-5 h-5 rounded-full border-2
      transition-all duration-200
      ${isSelected ? 'border-orange-500 bg-orange-500' : 'border-gray-300'}
    `}
    >
      {isSelected && <div className="w-full h-full rounded-full bg-white scale-[0.4]" />}
    </div>
  </motion.div>
)

export const PaymentMethod = ({ athlete, supportDetails, onBack, onContinue }: PaymentMethodProps) => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentType | null>(null)

  const handleContinue = () => {
    if (selectedMethod) {
      onContinue(selectedMethod)
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Fixed Header */}
      <div className="sticky top-0 bg-white py-5 border-b">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="flex items-center text-gray-600">
            <ChevronLeft className="w-5 h-5" />
            <span>Înapoi</span>
          </button>
          <span className="text-sm text-gray-600">Pasul 2 din 3</span>
        </div>

        {/* Athlete Mini Profile */}
        <div className="mt-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-gray-400" />
          </div>
          <div>
            <h3 className="font-medium">{athlete.name}</h3>
            <p className="text-sm text-gray-600">{athlete.sport}</p>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto py-6">
        <h2 className="text-xl font-semibold mb-6">Alege metoda de plată:</h2>

        {/* Payment Options */}
        <div className="space-y-4">
          {/* Card Payment Option */}
          <button
            onClick={() => setSelectedMethod('card')}
            className={`
              w-full p-4 rounded-xl border-2 flex items-center gap-4
              transition-all duration-200
              ${
                selectedMethod === 'card' ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-orange-200'
              }
            `}
          >
            <CreditCard className="w-6 h-6 text-gray-600" />
            <div className="flex-1 text-left">
              <p className="font-medium">Card Bancar</p>
              <p className="text-sm text-gray-600">Plată sigură prin Stripe</p>
            </div>
            <div
              className={`
              w-5 h-5 rounded-full border-2
              transition-all duration-200
              ${selectedMethod === 'card' ? 'border-orange-500 bg-orange-500' : 'border-gray-300'}
            `}
            >
              {selectedMethod === 'card' && <div className="w-full h-full rounded-full bg-white scale-[0.4]" />}
            </div>
          </button>

          {/* PayPal Option */}
          <button
            onClick={() => setSelectedMethod('paypal')}
            className={`
              w-full p-4 rounded-xl border-2 flex items-center gap-4
              transition-all duration-200
              ${
                selectedMethod === 'paypal'
                  ? 'border-orange-500 bg-orange-50'
                  : 'border-gray-200 hover:border-orange-200'
              }
            `}
          >
            <div className="w-6 h-6 flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-[#00457C]" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium">PayPal</p>
              <p className="text-sm text-gray-600">Conectare cu contul PayPal</p>
            </div>
            <div
              className={`
              w-5 h-5 rounded-full border-2
              transition-all duration-200
              ${selectedMethod === 'paypal' ? 'border-orange-500 bg-orange-500' : 'border-gray-300'}
            `}
            >
              {selectedMethod === 'paypal' && <div className="w-full h-full rounded-full bg-white scale-[0.4]" />}
            </div>
          </button>
        </div>

        <p className="text-gray-600 mt-5 text-2xl font-medium">
          Suma aleasă: <span className="text-orange-700">{supportDetails.amount.toLocaleString()}€</span>
        </p>
      </div>

      {/* Fixed Footer */}
      <div className="sticky bottom-0 px-6 py-5 bg-white border-t border-gray-300">
        <Button
          onClick={() => selectedMethod && onContinue(selectedMethod)}
          disabled={!selectedMethod}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white"
        >
          {selectedMethod === 'card' ? 'Continuă cu Card Bancar' : 'Continuă cu PayPal'}
        </Button>
      </div>
    </div>
  )
}
