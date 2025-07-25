'use server'

import { afterLoginUrl } from '@/app-config'
import { rateLimitByIp } from '@/lib/limiter'
import { unauthenticatedAction } from '@/lib/safe-action'
import { setSession } from '@/lib/session'
import { registerAthleteUseCase } from '@/use-cases/users'
import { redirect } from 'next/navigation'
import { z } from 'zod'

const athleteSignUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  fullName: z.string().min(5),
  dateOfBirth: z.string(), // ISO date string
  phone: z.string(),
  sport: z.string(),
  city: z.string(),
  country: z.string().default('Romania'),
  clubAffiliation: z.string().optional(),
  parentEmail: z.string().email().optional(),
  parentPhone: z.string().optional(),
  achievements: z
    .array(
      z.object({
        competitionName: z.string(),
        year: z.number(),
        category: z.string(),
        place: z.number(),
        additionalInfo: z.string().optional()
      })
    )
    .default([])
})

export const athleteSignUpAction = unauthenticatedAction
  .createServerAction()
  .input(athleteSignUpSchema)
  .handler(async ({ input }) => {
    await rateLimitByIp({ key: 'register', limit: 3, window: 30000 })

    const user = await registerAthleteUseCase({
      email: input.email,
      password: input.password,
      fullName: input.fullName,
      dateOfBirth: new Date(input.dateOfBirth),
      phone: input.phone,
      sport: input.sport,
      city: input.city,
      country: input.country,
      clubAffiliation: input.clubAffiliation,
      parentEmail: input.parentEmail,
      parentPhone: input.parentPhone,
      achievements: input.achievements
    })

    await setSession(user.id)

    // Clear session storage on successful registration
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('athleteRegistration')
    }

    return redirect('/dashboard/athlete')
  })
