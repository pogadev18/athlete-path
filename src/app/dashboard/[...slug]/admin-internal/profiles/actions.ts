'use server'

import { adminAction } from '@/lib/safe-action'
import { updateUserProfileStatus } from '@/data-access/admin'
import { z } from 'zod'
import { revalidatePath } from 'next/cache'

export const approveProfileAction = adminAction
  .createServerAction()
  .input(z.object({ userId: z.number() }))
  .handler(async ({ input }) => {
    await updateUserProfileStatus(input.userId, 'approved')
    
    // Revalidate the admin paths
    revalidatePath('/dashboard')
    
    return { success: true }
  })

export const rejectProfileAction = adminAction
  .createServerAction()
  .input(z.object({ 
    userId: z.number(),
    reason: z.string().min(10, 'Reason must be at least 10 characters')
  }))
  .handler(async ({ input }) => {
    await updateUserProfileStatus(input.userId, 'rejected')
    
    // Store rejection reason (we could add this to the database later)
    // For now, just update the status
    
    // Revalidate the admin paths
    revalidatePath('/dashboard')
    
    return { success: true }
  })