'use client'

import { generateStripeActionForCustomSupport } from '../custom-support-button/actions'
import { ReactNode } from 'react'
import { useServerAction } from 'zsa-react'
import { LoaderButton } from '@/components/loader-button'

export function CustomSupportButton({
  className,
  children,
  isDisabled,
  customAmount
}: {
  className?: string
  children: ReactNode
  isDisabled?: boolean
  customAmount?: string
}) {
  const { execute, isPending } = useServerAction(generateStripeActionForCustomSupport)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const numAmount = customAmount ? Number(customAmount) : 0

    if (customAmount && numAmount > 0) {
      await execute({ customAmount })
    } else {
      // Fallback case - this shouldn't happen if button is properly disabled
      console.error('Invalid payment state: no valid price ID or custom amount')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <LoaderButton isLoading={isPending} className={className} disabled={isDisabled || isPending}>
        {children}
      </LoaderButton>
    </form>
  )
}
