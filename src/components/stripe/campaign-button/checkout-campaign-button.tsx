'use client'

import { generateStripeActionForCampaign } from '../campaign-button/actions'
import { ReactNode } from 'react'
import { useServerAction } from 'zsa-react'
import { LoaderButton } from '@/components/loader-button'
import { getPriceIdForAmount } from '@/util/stripe/price-id-utilities'

export function CheckoutCampaignButton({
  className,
  children,
  priceId,
  athleteName,
  campaignId,
  isDisabled,
  customAmount
}: {
  className?: string
  children: ReactNode
  priceId: string
  athleteName: string
  campaignId: string
  isDisabled?: boolean
  customAmount?: string
}) {
  const { execute, isPending } = useServerAction(generateStripeActionForCampaign)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const numAmount = customAmount ? Number(customAmount) : 0

    if (priceId && (!customAmount || customAmount === '0')) {
      // Case 1: Using a predefined package
      await execute({ priceId, athleteName, campaignId })
    } else if (customAmount && numAmount > 0) {
      // Case 2: Using a custom amount
      // Check if this custom amount actually matches a predefined package
      const matchingPriceId = getPriceIdForAmount(numAmount)

      if (matchingPriceId) {
        // Case 2a: Custom amount matches a predefined package, use that price ID
        await execute({ priceId: matchingPriceId, athleteName, campaignId })
      } else {
        // Case 2b: True custom amount, pass it as customAmount
        await execute({ athleteName, customAmount, campaignId })
      }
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
