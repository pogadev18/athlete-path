'use server'

import { invalidateUserSessions } from '@/auth'
import { authenticatedAction } from '@/lib/safe-action'
import { deleteSessionTokenCookie } from '@/lib/session'
import { redirect } from 'next/navigation'
import { rateLimitByKey } from '@/lib/limiter'

export const invalidateUserSessionsAction = authenticatedAction.createServerAction().handler(async ({ input, ctx }) => {
  // Rate limiting - only 3 session invalidations per hour
  await rateLimitByKey({
    key: `invalidate-sessions-${ctx.user.id}`,
    limit: 3,
    window: 60 * 60 * 1000 // 1 hour
  })
  
  await invalidateUserSessions(ctx.user.id)
  deleteSessionTokenCookie()
  redirect('/sign-in')
})
