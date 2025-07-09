'use server'

import { authenticatedAction } from '@/lib/safe-action'
import { updateProfileBioUseCase, updateProfileNameUseCase } from '@/use-cases/users'
import { z } from 'zod'
import { updateProfileImageUseCase } from '@/use-cases/users'
import { revalidatePath } from 'next/cache'
import { rateLimitByKey } from '@/lib/limiter'
import sanitizeHtml from 'sanitize-html'

export const updateProfileImageAction = authenticatedAction
  .createServerAction()
  .input(
    z.object({
      fileWrapper: z.instanceof(FormData)
    })
  )
  .handler(async ({ input, ctx }) => {
    await rateLimitByKey({
      key: `update-profile-image-${ctx.user.id}`,
      limit: 3,
      window: 60000
    })
    const file = input.fileWrapper.get('file') as File
    await updateProfileImageUseCase(file, ctx.user.id)
    revalidatePath(`/dashboard/settings/profile`)
    revalidatePath(`/dashboard/athlete/profile`)
    revalidatePath(`/dashboard/athlete`)
  })

export const updateProfileNameAction = authenticatedAction
  .createServerAction()
  .input(
    z.object({
      profileName: z.string()
    })
  )
  .handler(async ({ input, ctx }) => {
    // Rate limiting - 10 profile name updates per hour
    await rateLimitByKey({
      key: `update-profile-name-${ctx.user.id}`,
      limit: 10,
      window: 60 * 60 * 1000 // 1 hour
    })
    
    await updateProfileNameUseCase(ctx.user.id, input.profileName)
    revalidatePath(`/dashboard/settings/profile`)
  })

export const updateProfileBioAction = authenticatedAction
  .createServerAction()
  .input(
    z.object({
      bio: z.string()
    })
  )
  .handler(async ({ input, ctx }) => {
    // Rate limiting - 20 bio updates per hour
    await rateLimitByKey({
      key: `update-profile-bio-${ctx.user.id}`,
      limit: 20,
      window: 60 * 60 * 1000 // 1 hour
    })
    
    await updateProfileBioUseCase(ctx.user.id, sanitizeHtml(input.bio))
    revalidatePath(`/dashboard/settings/profile`)
  })
