'use server'

import { rateLimitByKey } from '@/lib/limiter'
import { unauthenticatedAction } from '@/lib/safe-action'
import { redirect } from 'next/navigation'
import { z } from 'zod'

export const signInMagicLinkAction = unauthenticatedAction
  .createServerAction()
  .input(
    z.object({
      email: z.string().email()
    })
  )
  .handler(async ({ input }) => {
    // you can only do this with this email once every 30 seconds
    await rateLimitByKey({ key: input.email, limit: 1, window: 30000 })
    redirect('/sign-in/magic')
  })
