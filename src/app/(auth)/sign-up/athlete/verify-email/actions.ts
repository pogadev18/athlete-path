'use server'

import { authenticatedAction } from '@/lib/safe-action'
import { getUser } from '@/data-access/users'
import { createVerifyEmailToken } from '@/data-access/verify-email'
import { sendEmail } from '@/lib/send-email'
import { VerifyEmail } from '@/emails/verify-email'
import { applicationName } from '@/app-config'
import { PublicError } from '@/use-cases/errors'

export const resendVerificationEmailAction = authenticatedAction.createServerAction().handler(async ({ ctx }) => {
  const user = await getUser(ctx.user.id)

  if (!user) {
    throw new PublicError('Utilizatorul nu a fost găsit')
  }

  if (user.emailVerified) {
    throw new PublicError('Email-ul a fost deja verificat')
  }

  // Create new verification token
  const token = await createVerifyEmailToken(user.id)

  // Send verification email
  const emailParameters = {
    email: user.email!,
    subject: `Verificare email pentru ${applicationName}`,
    body: VerifyEmail({ token, athleteName: user.fullName || undefined })
  }

  await sendEmail(emailParameters)

  return { success: true }
})

export const checkEmailVerifiedAction = authenticatedAction.createServerAction().handler(async ({ ctx }) => {
  const user = await getUser(ctx.user.id)

  if (!user) {
    throw new PublicError('Utilizatorul nu a fost găsit')
  }

  return { verified: !!user.emailVerified }
})
