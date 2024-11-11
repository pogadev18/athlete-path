import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export type SupportOption = {
  title: string
  amount: number
  benefits: string[]
}

type SupportOptionCardProps = {
  option: SupportOption
  isSelected: boolean
  onSelect: (option: SupportOption) => void
}

export const SupportOptionCard = ({ option, isSelected, onSelect }: SupportOptionCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(option)}
      className={`
        cursor-pointer rounded-xl p-4
        transition-all duration-75 ease-in-out
        ${
          isSelected
            ? 'bg-orange-50 border-2 border-orange-500'
            : 'bg-white border border-gray-200 hover:border-orange-200 hover:shadow-md'
        }
      `}
    >
      {/* Title */}
      <h3 className="text-2xl font-bold mb-2">{option.title}</h3>

      {/* Amount */}
      <div className="mb-2">
        <span className="text-4xl font-bold text-orange-600">{option.amount}€</span>
      </div>

      {/* Benefit preview */}
      <p className="text-sm font-medium text-gray-500 mb-8">{option.benefits[0]}</p>

      {/* Benefits */}
      <ul className="space-y-4">
        {option.benefits.map((benefit, index) => (
          <li key={index} className="flex items-center gap-2">
            <div className="rounded-full bg-orange-100 p-1">
              <Check className="w-4 h-4 text-orange-600" />
            </div>
            <span className="text-sm block text-left">{benefit}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
