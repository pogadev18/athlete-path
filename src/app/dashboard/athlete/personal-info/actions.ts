'use server'

import { authenticatedAction } from '@/lib/safe-action'
import { updatePersonalInfoUseCase } from '@/use-cases/users'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'

const updatePersonalInfoSchema = z.object({
  fullName: z.string().min(5),
  dateOfBirth: z.string(), // ISO date string
  phone: z.string(),
  sport: z.string(),
  city: z.string(),
  country: z.string().default('Romania'),
  clubAffiliation: z.string().optional(),
  parentEmail: z.string().email().optional(),
  parentPhone: z.string().optional()
})

export const updatePersonalInfoAction = authenticatedAction
  .createServerAction()
  .input(updatePersonalInfoSchema)
  .handler(async ({ input, ctx }) => {
    await updatePersonalInfoUseCase(ctx.user, {
      fullName: input.fullName,
      dateOfBirth: new Date(input.dateOfBirth),
      phone: input.phone,
      sport: input.sport,
      city: input.city,
      country: input.country,
      clubAffiliation: input.clubAffiliation,
      parentEmail: input.parentEmail,
      parentPhone: input.parentPhone
    })

    revalidatePath('/dashboard/athlete')
    revalidatePath('/dashboard/athlete/personal-info')

    return { success: true }
  })