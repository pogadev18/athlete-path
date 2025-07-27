'use server'

import { rateLimitByIp } from '@/lib/limiter'
import { unauthenticatedAction } from '@/lib/safe-action'
import { createAthleteAccountUseCase } from '@/use-cases/users'
import { z } from 'zod'

const createAthleteAccountSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
})

export const createAthleteAccountAction = unauthenticatedAction
  .createServerAction()
  .input(createAthleteAccountSchema)
  .handler(async ({ input }) => {
    await rateLimitByIp({ key: 'create-account', limit: 3, window: 30000 })

    await createAthleteAccountUseCase({
      email: input.email,
      password: input.password
    })

    return { success: true }
  })