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
  athleteSport,
  athleteId,
  campaignId,
  isDisabled,
  customAmount,
  donorDisplayName,
  isAnonymous,
  supportMessage
}: {
  className?: string
  children: ReactNode
  priceId: string
  athleteName: string
  athleteSport: string
  athleteId: string
  campaignId: string
  isDisabled?: boolean
  customAmount?: string
  donorDisplayName?: string
  isAnonymous?: boolean
  supportMessage?: string
}) {
  const { execute, isPending, isError } = useServerAction(generateStripeActionForCampaign)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const numAmount = customAmount ? Number(customAmount) : 0

    const donorInfo = {
      donorDisplayName,
      isAnonymous,
      supportMessage
    }

    if (priceId && (!customAmount || customAmount === '0')) {
      // Case 1: Using a predefined package
      await execute({ priceId, athleteName, athleteSport, campaignId, athleteId, ...donorInfo })
    } else if (customAmount && numAmount > 0) {
      // Case 2: Using a custom amount
      // Check if this custom amount actually matches a predefined package
      const matchingPriceId = getPriceIdForAmount(numAmount)

      if (matchingPriceId) {
        // Case 2a: Custom amount matches a predefined package, use that price ID
        await execute({ priceId: matchingPriceId, athleteName, athleteSport, athleteId, campaignId, ...donorInfo })
      } else {
        // Case 2b: True custom amount, pass it as customAmount
        await execute({ athleteName, athleteSport, athleteId, customAmount, campaignId, ...donorInfo })
      }
    } else {
      // Fallback case - this shouldn't happen if button is properly disabled
      console.error('Invalid payment state: no valid price ID or custom amount')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {isError && (
        <p className="text-center text-sm text-red-700 font-semibold mb-2">
          Ceva nu a funcționat. Te rog încearcă din nou.
        </p>
      )}
      <LoaderButton isLoading={isPending} className={className} disabled={isDisabled || isPending}>
        {children}
      </LoaderButton>
    </form>
  )
}
