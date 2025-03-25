'use client'

import React, { type KeyboardEvent, useEffect, useRef } from 'react'
import { Input } from '@/components/ui/input'
import { motion } from 'framer-motion'
import { AlertCircle } from 'lucide-react'
import clsx from 'clsx'

type CustomAmmountSelectionProps = {
  customAmount: string
  handleCustomAmountChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  validationError: { message: string } | null
  isOnMobile?: boolean
}

export const CustomAmmountSelection = ({
  customAmount,
  handleCustomAmountChange,
  validationError,
  isOnMobile
}: CustomAmmountSelectionProps) => {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.blur()
    }
  }, [])

  return (
    <div>
      <p
        className={clsx('mb-4 font-bold', {
          'text-center': !isOnMobile,
          'text-left': isOnMobile
        })}
      >
        {isOnMobile ? ' Introdu suma dorită' : 'Sau introdu suma dorită'}
      </p>
      <div className="">
        <div className="relative">
          <label
            htmlFor="custom-amount"
            className={clsx('block text-sm mb-1', {
              'text-left': isOnMobile,
              'text-center': !isOnMobile
            })}
          >
            Vreau să susțin cu
          </label>
          <Input
            ref={inputRef}
            autoFocus={false}
            id="custom-amount"
            type="number"
            value={customAmount}
            placeholder='ex: "12€"'
            onChange={handleCustomAmountChange}
            onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
              // Prevent minus sign
              if (e.key === '-' || e.key === 'e') {
                e.preventDefault()
              }
            }}
            min="5"
            max="10000"
            className="w-[90%] ml-1 m:ml-0 m:w-[300px] m:mx-auto"
          />

          {/* Validation Message */}
          {validationError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full m:w-[330px] m:mx-auto relative pl-8 mt-4 text-sm bg-slate-500 leading-5 text-white rounded-md py-[6px]"
            >
              <AlertCircle className="w-4 h-4 absolute left-2 top-2" />
              <span>{validationError.message}</span>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
