'use server'

import { rateLimitByIp } from '@/lib/limiter'
import { unauthenticatedAction } from '@/lib/safe-action'
import { createUserWithMinimalData } from '@/use-cases/users'
import { z } from 'zod'

const createAccountSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
})

export const createAthleteAccountAction = unauthenticatedAction
  .createServerAction()
  .input(createAccountSchema)
  .handler(async ({ input }) => {
    await rateLimitByIp({ key: 'create-account', limit: 3, window: 30000 })

    await createUserWithMinimalData({
      email: input.email,
      password: input.password,
      role: 'athlete'
    })

    return { success: true }
  })