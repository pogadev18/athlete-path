'use server'

import { authenticatedAction } from '@/lib/safe-action'
import { z } from 'zod'
import { verifyPassword } from '@/data-access/users'
import { updatePassword } from '@/data-access/accounts'
import { database } from '@/db'
import { sessions } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { sendEmail } from '@/lib/send-email'
import { PasswordChangedEmail } from '@/emails/password-changed'
import { getCurrentUser } from '@/lib/session'
import { deleteSessionTokenCookie } from '@/lib/session'
import { AuthenticationError } from '@/app/util'
import { rateLimitByKey } from '@/lib/limiter'
import { hasActiveCampaign } from '@/data-access/campaigns'
import { PublicError } from '@/use-cases/errors'

const changePasswordSchema = z
  .object({
    currentPassword: z.string(),
    newPassword: z.string().min(8),
    confirmPassword: z.string()
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Parolele nu se potrivesc',
    path: ['confirmPassword']
  })

export const changePasswordAction = authenticatedAction
  .createServerAction()
  .input(changePasswordSchema)
  .handler(async ({ input, ctx }) => {
    const user = ctx.user

    // Rate limiting - only 3 password change attempts per hour
    await rateLimitByKey({
      key: `change-password-${user.id}`,
      limit: 3,
      window: 60 * 60 * 1000 // 1 hour
    })

    // Verify current password
    const isPasswordCorrect = await verifyPassword(user.email!, input.currentPassword)

    if (!isPasswordCorrect) {
      throw new Error('Parola curentă este incorectă')
    }

    // Update password
    await updatePassword(user.id, input.newPassword)

    // Delete all user sessions (force re-login)
    await database.delete(sessions).where(eq(sessions.userId, user.id))

    // Send email notification
    if (user.email) {
      await sendEmail({
        email: user.email,
        subject: 'Parola ta a fost schimbată',
        body: PasswordChangedEmail({
          userName: user.fullName || user.email,
          changedAt: new Date().toLocaleString('ro-RO')
        })
      })
    }

    // Clear session cookie
    deleteSessionTokenCookie()

    return { success: true }
  })

const deleteAccountSchema = z.object({
  password: z.string().min(1, 'Parola este obligatorie pentru ștergerea contului')
})

export const deleteAccountAction = authenticatedAction
  .createServerAction()
  .input(deleteAccountSchema)
  .handler(async ({ input, ctx }) => {
    const user = await getCurrentUser()

    if (!user) {
      throw new AuthenticationError()
    }

    // Rate limiting - only 1 account deletion attempt per hour
    await rateLimitByKey({
      key: `delete-account-athlete-${user.id}`,
      limit: 1,
      window: 60 * 60 * 1000 // 1 hour
    })

    // Verify password
    const isPasswordCorrect = await verifyPassword(user.email!, input.password)

    if (!isPasswordCorrect) {
      throw new Error('Parola este incorectă')
    }

    // Check if athlete has active campaign
    if (user.role === 'athlete') {
      const hasActive = await hasActiveCampaign(user.id)
      if (hasActive) {
        throw new PublicError(
          'Nu poți șterge contul în timp ce ai o campanie activă. Te rugăm să aștepți să fie finalizată campania.'
        )
      }
    }

    // Import the delete function and email template
    const { deleteUser } = await import('@/data-access/users')
    const { AccountDeletedEmail } = await import('@/emails/account-deleted')
    const { format } = await import('date-fns')
    const { ro } = await import('date-fns/locale')

    // Send deletion confirmation email BEFORE deleting the account
    if (user.email) {
      const deletedAt = new Date()

      await sendEmail({
        email: user.email,
        subject: 'Contul tău AthletePath a fost șters',
        body: AccountDeletedEmail({
          userName: user.fullName || user.email,
          deletedAt: format(deletedAt, 'd MMMM yyyy, HH:mm', { locale: ro })
        })
      })
    }

    // Delete all user sessions first
    await database.delete(sessions).where(eq(sessions.userId, user.id))

    // Clear session cookie
    deleteSessionTokenCookie()

    // Perform hard delete - this will cascade delete all related data
    await deleteUser(user.id)

    return { success: true }
  })

export const checkActiveAthleteCampaignAction = authenticatedAction.createServerAction().handler(async ({ ctx }) => {
  const user = ctx.user

  if (user.role !== 'athlete') {
    return { hasActiveCampaign: false }
  }

  const hasActive = await hasActiveCampaign(user.id)
  return { hasActiveCampaign: hasActive }
})
