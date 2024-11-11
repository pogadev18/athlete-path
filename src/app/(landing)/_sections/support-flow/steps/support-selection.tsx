'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SupportOptionCard, type SupportOption } from '../components/support-option-card'
import type { Athlete } from './athletes-grid'
import { Input } from '@/components/ui/input'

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

  return (
    <div className="flex flex-col h-full">
      {/* Fixed Header */}
      <div className="sticky top-0 bg-white -mt-2 -mx-6 px-6 py-10 border-b">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="flex items-center text-gray-600">
            <ChevronLeft className="w-5 h-5" />
            <span>Înapoi</span>
          </button>
          <span className="text-sm text-gray-500">Pasul 1 din 3</span>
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

        {/* Support Options */}
        <div className="space-y-10">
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
                <label htmlFor="custom-amount" className="text-center block text-sm mb-1">
                  Vreau să susțin cu
                </label>
                <Input
                  id="custom-amount"
                  type="number"
                  value={customAmount}
                  placeholder='ex: "12"'
                  onChange={(e) => {
                    setSelectedOption(null)
                    setCustomAmount(e.target.value)
                  }}
                  min={1}
                  max={1000}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Footer */}
      <div className="sticky bottom-0 -mx-6 px-6 py-4 bg-white border-t">
        <Button
          onClick={() => {
            if (selectedOption || customAmount) {
              onContinue(selectedOption, selectedOption?.amount || Number(customAmount))
            }
          }}
          disabled={!selectedOption && !customAmount}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white"
        >
          Continuă cu {selectedOption?.amount.toLocaleString() || Number(customAmount).toLocaleString()}€
        </Button>
      </div>
    </div>
  )
}
