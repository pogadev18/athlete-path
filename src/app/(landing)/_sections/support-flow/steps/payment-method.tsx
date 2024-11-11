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
      <p className="text-sm text-gray-500">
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
    <div className="max-w-2xl mx-auto">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={onBack} className="flex items-center text-gray-600 hover:text-gray-800 transition-colors">
          <ChevronLeft className="w-5 h-5 mr-1" />
          Înapoi
        </button>
        <span className="text-sm text-gray-500">Pasul 2 din 3</span>
      </div>

      {/* Summary Box */}
      <div className="bg-orange-50 rounded-xl p-6 mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-gray-400" />
          </div>
          <div>
            <h3 className="font-medium">
              {athlete.name} | {athlete.sport}
            </h3>
            <p className="text-gray-600 text-left mt-1">
              Suma aleasă: <span className="font-medium">{supportDetails.amount.toLocaleString()}€</span>
            </p>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold">Alege metoda de plată:</h2>

        <PaymentMethodCard
          type="card"
          isSelected={selectedMethod === 'card'}
          onSelect={() => setSelectedMethod('card')}
        />

        <PaymentMethodCard
          type="paypal"
          isSelected={selectedMethod === 'paypal'}
          onSelect={() => setSelectedMethod('paypal')}
        />
      </div>

      {/* Continue Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{
          opacity: selectedMethod ? 1 : 0,
          y: selectedMethod ? 0 : 20
        }}
        className="mt-8"
      >
        <Button
          onClick={handleContinue}
          disabled={!selectedMethod}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-medium"
        >
          {selectedMethod === 'card' ? 'Continuă cu card bancar' : 'Continuă cu PayPal'}
        </Button>
      </motion.div>
    </div>
  )
}
