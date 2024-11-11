'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SupportOptionCard, type SupportOption } from '../components/support-option-card'
import type { Athlete } from './athletes-grid'

const supportOptions: SupportOption[] = [
  {
    title: 'Suporter',
    amount: 10,
    benefits: ['Certificat digital de suporter', 'Updates despre progresul atletului', 'Mulțumiri pe social media']
  },
  {
    title: 'Super Fan',
    amount: 30,
    benefits: ['Toate beneficiile de Suporter', 'Video personalizat de mulțumire', 'Invitație la următoarea competiție']
  },
  {
    title: 'Campion',
    amount: 50,
    benefits: ['Toate beneficiile de Super Fan', 'Meet & Greet cu atletul', 'Tricou / echipament oficial semnat']
  }
]

type SupportSelectionProps = {
  athlete: Athlete
  onBack: () => void
  onContinue: (option: SupportOption | null, amount: number) => void
}

export const SupportSelection = ({ athlete, onBack, onContinue }: SupportSelectionProps) => {
  const [selectedOption, setSelectedOption] = useState<SupportOption | null>(null)
  const [customAmount, setCustomAmount] = useState<string>('')

  const handleContinue = () => {
    if (selectedOption) {
      onContinue(selectedOption, selectedOption.amount)
    } else if (customAmount && !isNaN(Number(customAmount))) {
      onContinue(null, Number(customAmount))
    }
  }

  const isValidAmount = (amount: string) => {
    const num = Number(amount)
    return !isNaN(num) && num > 0 && num <= 10000 // adjust the max amount as needed
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={onBack} className="flex items-center text-gray-600 hover:text-gray-800 transition-colors">
          <ChevronLeft className="w-5 h-5 mr-1" />
          Înapoi
        </button>
        <span className="text-sm text-gray-500">Pasul 1 din 3</span>
      </div>

      {/* Athlete Mini Profile */}
      <div className="bg-white rounded-lg p-4 mb-6 flex items-center">
        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mr-4">
          <User className="w-6 h-6 text-gray-400" />
        </div>
        <div>
          <h3 className="font-medium">
            {athlete.name} | {athlete.sport}
          </h3>
          <p className="text-sm text-gray-600 italic">"{athlete.dream}"</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm mb-1">
          <span>Progres</span>
          <span className="text-orange-700">
            {athlete.progress}% din {athlete.needs.reduce((acc, need) => acc + need.amount, 0).toLocaleString()}€
            strânși
          </span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full">
          <div
            className="h-full bg-orange-700 rounded-full transition-all duration-500"
            style={{ width: `${athlete.progress}%` }}
          />
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-semibold mb-6">Alege suma de sprijin:</h2>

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
        <div className="text-center">
          <p className="text-gray-500 mb-4 font-bold">SAU INTRODU SUMA DORITĂ</p>
          <div className="max-w-xs mx-auto">
            <div className="relative">
              <label htmlFor="custom-amount" className="text-left block text-sm mb-1">
                Vreau să susțin cu
              </label>
              <input
                id="custom-amount"
                type="number"
                value={customAmount}
                placeholder='ex: "12"'
                onChange={(e) => {
                  setSelectedOption(null)
                  setCustomAmount(e.target.value)
                }}
                min="1"
                max="1000"
                className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: selectedOption || (customAmount && isValidAmount(customAmount)) ? 1 : 0,
            y: selectedOption || (customAmount && isValidAmount(customAmount)) ? 0 : 20
          }}
          className="mt-8"
        >
          <Button
            onClick={handleContinue}
            disabled={!selectedOption && !isValidAmount(customAmount)}
            className="w-full max-w-xs mx-auto bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-medium"
          >
            Continuă cu {selectedOption?.amount.toLocaleString() || Number(customAmount).toLocaleString()}€
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
