'use server'

import { sendProfileForApprovalUseCase, getProfileCompletionUseCase } from '@/use-cases/profile-completion'
import { revalidatePath } from 'next/cache'
import { authenticatedAction } from '@/lib/safe-action'
import { z } from 'zod'
import { rateLimitByKey } from '@/lib/limiter'
import { resendVerificationEmailUseCase } from '@/use-cases/users'

export const sendProfileForApprovalAction = authenticatedAction
  .createServerAction()
  .input(z.void())
  .handler(async ({ ctx }) => {
    // Rate limiting - only 3 approval submissions per day
    await rateLimitByKey({
      key: `send-profile-approval-${ctx.user.id}`,
      limit: 3,
      window: 24 * 60 * 60 * 1000 // 24 hours
    })
    
    await sendProfileForApprovalUseCase()
    revalidatePath('/dashboard/athlete')
  })

export const getProfileCompletionAction = authenticatedAction
  .createServerAction()
  .input(z.void())
  .handler(async ({ ctx }) => {
    const completionData = await getProfileCompletionUseCase()
    return completionData
  })

export const resendVerificationEmailAction = authenticatedAction
  .createServerAction()
  .input(z.object({}))
  .handler(async ({ ctx }) => {
    await rateLimitByKey({
      key: `resend-verification-${ctx.user.id}`,
      limit: 1,
      window: 300000 // 5 minutes
    })

    await resendVerificationEmailUseCase(ctx.user)

    return { success: true }
  })