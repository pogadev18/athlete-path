'use server'

import { authenticatedAction } from '@/lib/safe-action'
import { getUser, updateUser } from '@/data-access/users'
import { sendEmail } from '@/lib/send-email'
import { ConsentDocumentsEmail } from '@/emails/consent-documents'
import { applicationName } from '@/app-config'
import { env } from '@/env'
import { PublicError } from '@/use-cases/errors'
import { differenceInYears } from 'date-fns'

export const getUserProfileAction = authenticatedAction
  .createServerAction()
  .handler(async ({ ctx }) => {
    const user = await getUser(ctx.user.id)
    return user
  })

export const finalizeRegistrationAction = authenticatedAction
  .createServerAction()
  .handler(async ({ ctx }) => {
    const user = await getUser(ctx.user.id)
    
    if (!user) {
      throw new PublicError('Utilizatorul nu a fost găsit')
    }

    // Check if profile is complete
    if (!user.fullName || !user.dateOfBirth || !user.phone || !user.sport || !user.city) {
      throw new PublicError('Te rog completează mai întâi profilul')
    }

    const age = differenceInYears(new Date(), new Date(user.dateOfBirth))
    const isMinor = age < 18

    // Update profile status and completion step
    await updateUser(user.id, {
      profileStatus: 'incomplete', // Will be pending_approval after achievements are added
      profileCompletionStep: 'completed'
    })

    // Send consent documents email
    try {
      const emailParameters = {
        email: user.email!,
        subject: `Documente de consimțământ - ${applicationName}`,
        body: ConsentDocumentsEmail({
          athleteName: user.fullName,
          isParentEmail: false
        }),
        attachments: [
          {
            path: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/docs/formulare/formular_consimtamant_majori.docx`,
            filename: 'formular_consimtamant_majori.docx'
          },
          ...(isMinor ? [{
            path: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/docs/formulare/formular_consimtamant_minori.docx`,
            filename: 'formular_consimtamant_minori.docx'
          }] : [])
        ]
      }

      await sendEmail(emailParameters)

      // If minor, also send email to parent
      if (isMinor && user.parentEmail) {
        const parentEmailParameters = {
          email: user.parentEmail,
          subject: `${user.fullName} s-a înregistrat pe ${applicationName}`,
          body: ConsentDocumentsEmail({
            athleteName: user.fullName,
            isParentEmail: true
          }),
          attachments: [{
            path: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/docs/formulare/formular_consimtamant_minori.docx`,
            filename: 'formular_consimtamant_minori.docx'
          }]
        }
        
        await sendEmail(parentEmailParameters)
      }
    } catch (error) {
      console.error('Failed to send consent documents:', error)
      // Don't throw error, let registration complete
    }

    return { success: true }
  })