'use server'

import { authenticatedAction } from '@/lib/safe-action'
import { deleteUserUseCase } from '@/use-cases/users'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import { rateLimitByKey } from '@/lib/limiter'

export const deleteAccountAction = authenticatedAction
  .createServerAction()
  .input(z.void())
  .handler(async ({ input, ctx: { user } }) => {
    // Rate limiting - only 1 account deletion attempt per hour
    await rateLimitByKey({
      key: `delete-account-${user.id}`,
      limit: 1,
      window: 60 * 60 * 1000 // 1 hour
    })
    
    await deleteUserUseCase(user, user.id)
    redirect('/')
  })
