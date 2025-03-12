'use client'

import { generateStripeActionForCampaign } from './actions'
import { ReactNode } from 'react'
import { useServerAction } from 'zsa-react'
import { LoaderButton } from '@/components/loader-button'

export function CheckoutCampaignButton({
  className,
  children,
  priceId,
  athleteName
}: {
  className?: string
  children: ReactNode
  priceId: string
  athleteName: string
}) {
  const { execute, isPending } = useServerAction(generateStripeActionForCampaign)

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        execute({ priceId, athleteName })
      }}
    >
      <LoaderButton isLoading={isPending} className={className}>
        {children}
      </LoaderButton>
    </form>
  )
}
