'use server'

import { authenticatedAction } from '@/lib/safe-action'
import { updatePersonalInfoUseCase } from '@/use-cases/users'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'

const updatePersonalInfoSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  dateOfBirth: z.string(), // ISO date string
  phone: z.string(),
  sport: z.string(),
  customSport: z.string().optional(), // For handling custom sports
  city: z.string(),
  country: z.string().default('Romania'),
  clubAffiliation: z.string().optional(),
  parentFirstName: z.string().optional(),
  parentLastName: z.string().optional(),
  parentEmail: z.string().email().optional(),
  parentPhone: z.string().optional(),
  instagramHandle: z.string().optional(),
  termsAccepted: z.boolean().optional(),
  communityAccepted: z.boolean().optional(),
  consentAccepted: z.boolean().optional()
})

export const updatePersonalInfoAction = authenticatedAction
  .createServerAction()
  .input(updatePersonalInfoSchema)
  .handler(async ({ input, ctx }) => {
    const result = await updatePersonalInfoUseCase(ctx.user, {
      firstName: input.firstName,
      lastName: input.lastName,
      dateOfBirth: new Date(input.dateOfBirth),
      phone: input.phone,
      sport: input.sport === 'Altul' ? (input.customSport || input.sport) : input.sport,
      city: input.city,
      country: input.country,
      clubAffiliation: input.clubAffiliation,
      parentFirstName: input.parentFirstName,
      parentLastName: input.parentLastName,
      parentEmail: input.parentEmail,
      parentPhone: input.parentPhone,
      instagramHandle: input.instagramHandle && input.instagramHandle.trim() !== '' ? input.instagramHandle : undefined,
      termsAccepted: input.termsAccepted,
      communityAccepted: input.communityAccepted,
      consentAccepted: input.consentAccepted
    })

    revalidatePath('/dashboard/athlete')
    revalidatePath('/dashboard/athlete/personal-info')

    return { success: true, pendingApproval: result.pendingApproval }
  })