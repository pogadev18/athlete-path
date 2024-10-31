'use server'

import { authenticatedAction } from '@/lib/safe-action'
import { updateGroupInfoUseCase } from '@/use-cases/groups'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import sanitizeHtml from 'sanitize-html'

export const updateGroupInfoAction = authenticatedAction
  .createServerAction()
  .input(
    z.object({
      groupId: z.number(),
      info: z.string()
    })
  )
  // this back-end action doesn't return anything to the client - tod: maybe do this for all actions?
  .output(z.void())
  .handler(async ({ input, ctx }) => {
    await updateGroupInfoUseCase(ctx.user, {
      groupId: input.groupId,
      info: sanitizeHtml(input.info)
    })

    // revaldiate paths or clear cache in server actions, always (don't do this in use-cases)
    revalidatePath(`/dashboard/groups/${input.groupId}/info`)
  })
