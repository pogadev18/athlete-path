'use server'

import { adminAction } from '@/lib/safe-action'
import { updateUserProfileStatus, logProfileReviewAction } from '@/data-access/admin'
import { getUser } from '@/data-access/users'
import { sendEmail } from '@/lib/send-email'
import { ProfileApproved } from '@/emails/profile-approved'
import { ProfileApprovedParent } from '@/emails/profile-approved-parent'
import { ProfileRejected } from '@/emails/profile-rejected'
import { z } from 'zod'
import { revalidatePath } from 'next/cache'
import { approvePendingChanges, rejectPendingChanges } from '@/data-access/pending-changes'
import { differenceInYears } from 'date-fns'

export const approveProfileAction = adminAction
  .createServerAction()
  .input(z.object({ userId: z.number() }))
  .handler(async ({ input, ctx }) => {
    // Get the user details
    const user = await getUser(input.userId)
    if (!user) {
      throw new Error('User not found')
    }

    // Update profile status
    await updateUserProfileStatus(input.userId, 'approved')

    // Log the review action
    await logProfileReviewAction(input.userId, 'approved', ctx.user.id)

    // Send approval email
    try {
      await sendEmail({
        email: user.email!,
        subject: 'Profilul tău a fost aprobat pe AthletePath!',
        body: ProfileApproved({ athleteName: user.fullName || 'Sportiv' })
      })
    } catch (error) {
      console.error('Failed to send approval email:', error)
    }

    // Send email to parent if athlete is a minor
    if (user.dateOfBirth && user.parentEmail) {
      const age = differenceInYears(new Date(), new Date(user.dateOfBirth))
      if (age < 18) {
        try {
          await sendEmail({
            email: user.parentEmail,
            subject: `Profilul sportivului ${user.fullName || user.firstName || 'dvs.'} a fost aprobat pe AthletePath`,
            body: ProfileApprovedParent({
              athleteName: user.fullName || `${user.firstName} ${user.lastName}` || 'Sportiv',
              athleteId: user.id
            })
          })
        } catch (error) {
          console.error('Failed to send parent approval email:', error)
        }
      }
    }

    // Revalidate the admin paths
    revalidatePath('/dashboard')

    return { success: true }
  })

export const rejectProfileAction = adminAction
  .createServerAction()
  .input(
    z.object({
      userId: z.number(),
      reason: z.string().min(10, 'Reason must be at least 10 characters')
    })
  )
  .handler(async ({ input, ctx }) => {
    // Get the user details
    const user = await getUser(input.userId)

    if (!user) {
      throw new Error('User not found')
    }

    // Update profile status
    await updateUserProfileStatus(input.userId, 'rejected')

    // Log the review action with reason
    await logProfileReviewAction(input.userId, 'rejected', ctx.user.id, input.reason)

    // Send rejection email
    try {
      await sendEmail({
        email: user.email!,
        subject: 'Profilul tău necesită ajustări pe AthletePath',
        body: ProfileRejected({ athleteName: user.fullName || 'Sportiv', reason: input.reason })
      })
    } catch (error) {
      console.error('Failed to send rejection email:', error)
    }

    // Revalidate the admin paths
    revalidatePath('/dashboard')

    return { success: true }
  })

export const approvePendingChangesAction = adminAction
  .createServerAction()
  .input(z.object({ userId: z.number() }))
  .handler(async ({ input, ctx }) => {
    // Get the user details
    const user = await getUser(input.userId)
    if (!user) {
      throw new Error('User not found')
    }

    // Approve pending changes
    await approvePendingChanges(input.userId)

    // Log the review action
    await logProfileReviewAction(input.userId, 'approved_changes', ctx.user.id)

    // Send approval email for changes
    try {
      await sendEmail({
        email: user.email!,
        subject: 'Modificările tale au fost aprobate pe AthletePath!',
        body: ProfileApproved({
          athleteName: user.fullName || 'Sportiv',
          isPendingChanges: true
        })
      })
    } catch (error) {
      console.error('Failed to send changes approval email:', error)
    }

    // Send email to parent if athlete is a minor
    if (user.dateOfBirth && user.parentEmail) {
      const age = differenceInYears(new Date(), new Date(user.dateOfBirth))
      if (age < 18) {
        try {
          await sendEmail({
            email: user.parentEmail,
            subject: `Modificările profilului pentru ${user.fullName || user.firstName || 'sportivul dvs.'} au fost aprobate`,
            body: ProfileApprovedParent({
              athleteName: user.fullName || `${user.firstName} ${user.lastName}` || 'Sportiv',
              isPendingChanges: true,
              athleteId: user.id
            })
          })
        } catch (error) {
          console.error('Failed to send parent changes approval email:', error)
        }
      }
    }

    // Revalidate the admin paths
    revalidatePath('/dashboard')
    revalidatePath(`/dashboard/${process.env.ADMIN_SECRET_PATH}/profiles/${input.userId}`)

    return { success: true }
  })

export const rejectPendingChangesAction = adminAction
  .createServerAction()
  .input(
    z.object({
      userId: z.number(),
      reason: z.string().min(10, 'Reason must be at least 10 characters')
    })
  )
  .handler(async ({ input, ctx }) => {
    // Get the user details
    const user = await getUser(input.userId)
    if (!user) {
      throw new Error('User not found')
    }

    // Reject pending changes
    await rejectPendingChanges(input.userId)

    // Log the review action with reason
    await logProfileReviewAction(input.userId, 'rejected_changes', ctx.user.id, input.reason)

    // Send rejection email for changes
    try {
      await sendEmail({
        email: user.email!,
        subject: 'Modificările tale necesită ajustări pe AthletePath',
        body: ProfileRejected({
          athleteName: user.fullName || 'Sportiv',
          reason: input.reason,
          isPendingChanges: true
        })
      })
    } catch (error) {
      console.error('Failed to send changes rejection email:', error)
    }

    // Revalidate the admin paths
    revalidatePath('/dashboard')
    revalidatePath(`/dashboard/${process.env.ADMIN_SECRET_PATH}/profiles/${input.userId}`)

    return { success: true }
  })
