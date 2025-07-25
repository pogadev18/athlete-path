'use server'

import { authenticatedAction } from '@/lib/safe-action'
import { getUser, updateUser } from '@/data-access/users'
import { z } from 'zod'

export const getUserProfileAction = authenticatedAction
  .createServerAction()
  .handler(async ({ ctx }) => {
    const user = await getUser(ctx.user.id)
    return user
  })

const updateProfileSchema = z.object({
  fullName: z.string().optional(),
  dateOfBirth: z.string().optional(),
  phone: z.string().optional(),
  sport: z.string().optional(),
  city: z.string().optional(),
  clubAffiliation: z.string().optional(),
  parentEmail: z.string().optional(),
  parentPhone: z.string().optional()
})

export const updateProfileAction = authenticatedAction
  .createServerAction()
  .input(updateProfileSchema)
  .handler(async ({ ctx, input }) => {
    const updates: any = {}
    
    if (input.fullName) updates.fullName = input.fullName
    if (input.dateOfBirth) updates.dateOfBirth = new Date(input.dateOfBirth)
    if (input.phone) updates.phone = input.phone
    if (input.sport) updates.sport = input.sport
    if (input.city) updates.city = input.city
    if (input.clubAffiliation !== undefined) updates.clubAffiliation = input.clubAffiliation
    if (input.parentEmail !== undefined) updates.parentEmail = input.parentEmail
    if (input.parentPhone !== undefined) updates.parentPhone = input.parentPhone

    await updateUser(ctx.user.id, updates)

    return { success: true }
  })