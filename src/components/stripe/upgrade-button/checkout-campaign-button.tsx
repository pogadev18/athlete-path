'use client'

import { generateStripeActionForCampaign } from './actions'
import { ReactNode } from 'react'
import { useServerAction } from 'zsa-react'
import { LoaderButton } from '@/components/loader-button'

export function CheckoutCampaignButton({
  className,
  children,
  priceId,
  athleteName,
  isDisabled,
  customAmount
}: {
  className?: string
  children: ReactNode
  priceId: string
  athleteName: string
  isDisabled?: boolean
  customAmount?: string
}) {
  const { execute, isPending } = useServerAction(generateStripeActionForCampaign)

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        execute({ priceId, athleteName })
      }}
    >
      <LoaderButton isLoading={isPending} className={className} disabled={isDisabled || isPending}>
        {children}
      </LoaderButton>
    </form>
  )
}
