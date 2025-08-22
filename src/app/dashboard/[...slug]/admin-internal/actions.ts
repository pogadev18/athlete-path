'use server'

import { z } from 'zod'
import { publicAction, adminAction } from '@/lib/safe-action'
import { verifyAdminCredentials } from '@/lib/admin-auth'
import { createAdminSession, clearAdminSession } from '@/lib/admin-session'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'

const adminLoginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
  pin: z.string().length(4).regex(/^\d{4}$/, 'PIN must be 4 digits')
})

export const adminLoginAction = publicAction
  .createServerAction()
  .input(adminLoginSchema)
  .handler(async ({ input }) => {
    // Get IP address for rate limiting
    const headersList = headers()
    const forwardedFor = headersList.get('x-forwarded-for')
    const ipAddress = forwardedFor ? forwardedFor.split(',')[0] : undefined
    
    // Verify credentials
    const admin = await verifyAdminCredentials(
      input.username,
      input.password,
      input.pin,
      ipAddress
    )
    
    if (!admin) {
      throw new Error('Credențiale invalide')
    }
    
    // Create admin session
    await createAdminSession(admin.id, admin.username)
    
    return { success: true }
  })

export const adminLogoutAction = adminAction
  .createServerAction()
  .handler(async () => {
    await clearAdminSession()
    redirect('/')
  })