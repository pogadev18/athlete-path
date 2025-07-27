import { MAX_UPLOAD_IMAGE_SIZE, MAX_UPLOAD_IMAGE_SIZE_IN_MB, applicationName } from '@/app-config'
import { createUser, deleteUser, getUser, getUserByEmail, updateUser, verifyPassword } from '@/data-access/users'
import { UserId, UserSession } from '@/use-cases/types'
import { createUUID } from '@/util/uuid'
import { getFileUrl, uploadFileToBucket } from '@/lib/files'
import { env } from '@/env'
import { createAccount, createAccountViaGoogle, updatePassword } from '@/data-access/accounts'
import { uniqueNamesGenerator, Config, colors, animals } from 'unique-names-generator'
import { createProfile, getProfile, updateProfile } from '@/data-access/profiles'
import { GoogleUser } from '@/app/api/login/google/callback/route'
import { sendEmail } from '@/lib/send-email'
import { createPasswordResetToken, deletePasswordResetToken, getPasswordResetToken } from '@/data-access/reset-tokens'
import { ResetPasswordEmail } from '@/emails/reset-password'
import { createVerifyEmailToken, deleteVerifyEmailToken, deleteVerifyEmailTokenByUserId, getVerifyEmailToken } from '@/data-access/verify-email'
import { VerifyEmail } from '@/emails/verify-email'
import { getNotificationsForUser, getTop3UnreadNotificationsForUser } from '@/data-access/notifications'
import { createTransaction } from '@/data-access/utils'
import { LoginError, PublicError } from './errors'
import { deleteSessionForUser } from '@/data-access/sessions'
import { createAthleteAchievements } from '@/data-access/achievements'
import { differenceInYears } from 'date-fns'

export async function deleteUserUseCase(authenticatedUser: UserSession, userToDeleteId: UserId): Promise<void> {
  if (authenticatedUser.id !== userToDeleteId) {
    throw new PublicError('You can only delete your own account')
  }

  await deleteUser(userToDeleteId)
}

export async function getUserProfileUseCase(userId: UserId) {
  const profile = await getProfile(userId)

  if (!profile) {
    throw new PublicError('User not found')
  }

  return profile
}

export async function registerUserUseCase(email: string, password: string) {
  const existingUser = await getUserByEmail(email)

  if (existingUser) {
    throw new PublicError('Invalid credentials.')
  }

  const user = await createUser(email)
  await createAccount(user.id, password)

  const displayName = uniqueNamesGenerator({
    dictionaries: [colors, animals],
    separator: ' ',
    style: 'capital'
  })

  await createProfile(user.id, displayName)

  try {
    const token = await createVerifyEmailToken(user.id)
    const emailParameters = {
      email,
      subject: `Verificare email pentru ${applicationName}`,
      body: <VerifyEmail token={token} />,
      attachments: [
        {
          path: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/docs/formulare/formular_consimtamant_majori.docx`,
          filename: 'formular_consimtamant_majori.docx'
        },
        {
          path: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/docs/formulare/formular_consimtamant_minori.docx`,
          filename: 'formular_consimtamant_minori.docx'
        }
      ]
    }

    await sendEmail(emailParameters)
  } catch (error) {
    console.error('Verification email would not be sent, did you setup the resend API key?', error)
  }

  return { id: user.id }
}

export async function createAthleteAccountUseCase(data: {
  email: string
  password: string
}) {
  const existingUser = await getUserByEmail(data.email)

  if (existingUser) {
    throw new PublicError('Acest email este deja înregistrat.')
  }

  const user = await createUser(data.email, { role: 'athlete' })
  await createAccount(user.id, data.password)

  // Set profile status to email_unverified
  await updateUser(user.id, {
    profileStatus: 'email_unverified'
  })

  const displayName = uniqueNamesGenerator({
    dictionaries: [colors, animals],
    separator: ' ',
    style: 'capital'
  })

  await createProfile(user.id, displayName)

  // Send simple verification email (without consent documents)
  try {
    const token = await createVerifyEmailToken(user.id)
    const emailParameters = {
      email: data.email,
      subject: `Verificare email pentru ${applicationName}`,
      body: <VerifyEmail token={token} />
    }

    await sendEmail(emailParameters)
  } catch (error) {
    console.error('Verification email could not be sent:', error)
  }

  return { id: user.id }
}

export async function resendVerificationEmailUseCase(user: { id: number; email: string | null; emailVerified: Date | null }) {
  // Only allow resending if email is not verified
  if (user.emailVerified) {
    throw new PublicError('Email-ul este deja verificat.')
  }

  // Delete existing token and create a new one
  try {
    await deleteVerifyEmailTokenByUserId(user.id)
  } catch {
    // Ignore error if token doesn't exist
  }

  const token = await createVerifyEmailToken(user.id)
  
  if (!user.email) {
    throw new PublicError('Adresa de email nu este disponibilă.')
  }

  try {
    const emailParameters = {
      email: user.email,
      subject: `Verificare email pentru ${applicationName}`,
      body: <VerifyEmail token={token} />
    }

    await sendEmail(emailParameters)
  } catch (error) {
    console.error('Verification email could not be sent:', error)
    throw new PublicError('Nu am putut trimite email-ul de verificare. Încearcă din nou.')
  }

  return { success: true }
}

export async function updatePersonalInfoUseCase(
  user: { id: number; email: string | null; role: string | null },
  data: {
    fullName: string
    dateOfBirth: Date
    phone: string
    sport: string
    city: string
    country: string
    clubAffiliation?: string
    parentEmail?: string
    parentPhone?: string
  }
) {
  // Only athletes can update personal info
  if (user.role !== 'athlete') {
    throw new PublicError('Doar sportivii pot actualiza informațiile personale.')
  }

  // Update user data
  await updateUser(user.id, {
    fullName: data.fullName,
    dateOfBirth: data.dateOfBirth,
    phone: data.phone,
    sport: data.sport,
    city: data.city,
    country: data.country,
    clubAffiliation: data.clubAffiliation,
    parentEmail: data.parentEmail,
    parentPhone: data.parentPhone
  })

  // Check if this completes the personal info and send consent email if needed
  const age = differenceInYears(new Date(), data.dateOfBirth)
  
  if (!user.email) {
    console.error('User email is null, cannot send consent documents')
    return { success: true }
  }
  
  try {
    // Send consent documents email after personal info completion
    const emailParameters = {
      email: user.email,
      subject: `Documente de consimțământ - ${applicationName}`,
      body: <VerifyEmail token="" athleteName={data.fullName} />,
      attachments: [
        {
          path: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/docs/formulare/formular_consimtamant_majori.docx`,
          filename: 'formular_consimtamant_majori.docx'
        },
        {
          path: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/docs/formulare/formular_consimtamant_minori.docx`,
          filename: 'formular_consimtamant_minori.docx'
        }
      ]
    }

    await sendEmail(emailParameters)

    // If minor, also send email to parent
    if (age < 18 && data.parentEmail) {
      const parentEmailParameters = {
        email: data.parentEmail,
        subject: `${data.fullName} - Documente de consimțământ - ${applicationName}`,
        body: <VerifyEmail token="" athleteName={data.fullName} isParentEmail={true} />,
        attachments: [
          {
            path: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/docs/formulare/formular_consimtamant_minori.docx`,
            filename: 'formular_consimtamant_minori.docx'
          }
        ]
      }
      await sendEmail(parentEmailParameters)
    }
  } catch (error) {
    console.error('Consent documents email could not be sent:', error)
  }

  return { success: true }
}

export async function registerAthleteUseCase(data: {
  email: string
  password: string
  fullName: string
  dateOfBirth: Date
  phone: string
  sport: string
  city: string
  country: string
  clubAffiliation?: string
  parentEmail?: string
  parentPhone?: string
  achievements: Array<{
    competitionName: string
    year: number
    category: string
    place: number
    additionalInfo?: string
  }>
}) {
  const existingUser = await getUserByEmail(data.email)

  if (existingUser) {
    throw new PublicError('Un utilizator cu acest email există deja.')
  }

  // Check if minor and validate parent email
  const age = differenceInYears(new Date(), data.dateOfBirth)
  if (age < 18 && !data.parentEmail) {
    throw new PublicError('Email-ul părintelui este obligatoriu pentru sportivii minori.')
  }

  // Create user with athlete role and additional fields
  const user = await createUser(data.email)

  // Update user with athlete-specific fields
  await updateUser(user.id, {
    role: 'athlete',
    fullName: data.fullName,
    dateOfBirth: data.dateOfBirth,
    phone: data.phone,
    sport: data.sport,
    city: data.city,
    country: data.country,
    clubAffiliation: data.clubAffiliation,
    parentEmail: data.parentEmail,
    parentPhone: data.parentPhone,
    profileStatus: 'incomplete'
  })

  // Create account with password
  await createAccount(user.id, data.password)

  // Create profile with full name instead of random name
  await createProfile(user.id, data.fullName)

  // Create achievements
  if (data.achievements.length > 0) {
    await createAthleteAchievements(user.id, data.achievements)
  }

  try {
    const token = await createVerifyEmailToken(user.id)
    const emailParameters = {
      email: data.email,
      subject: `Bine ai venit pe ${applicationName}, ${data.fullName}!`,
      body: <VerifyEmail token={token} athleteName={data.fullName} />,
      attachments: [
        {
          path: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/docs/formulare/formular_consimtamant_majori.docx`,
          filename: 'formular_consimtamant_majori.docx'
        },
        {
          path: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/docs/formulare/formular_consimtamant_minori.docx`,
          filename: 'formular_consimtamant_minori.docx'
        }
      ]
    }

    await sendEmail(emailParameters)

    // If minor, also send email to parent
    if (age < 18 && data.parentEmail) {
      const parentEmailParameters = {
        email: data.parentEmail,
        subject: `${data.fullName} s-a înregistrat pe ${applicationName}`,
        body: <VerifyEmail token={token} athleteName={data.fullName} isParentEmail={true} />,
        attachments: [
          {
            path: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/docs/formulare/formular_consimtamant_minori.docx`,
            filename: 'formular_consimtamant_minori.docx'
          }
        ]
      }
      await sendEmail(parentEmailParameters)
    }
  } catch (error) {
    console.error('Verification email could not be sent:', error)
  }

  return { id: user.id }
}

export async function signInUseCase(email: string, password: string) {
  const user = await getUserByEmail(email)

  if (!user) {
    throw new LoginError()
  }

  const isPasswordCorrect = await verifyPassword(email, password)

  if (!isPasswordCorrect) {
    throw new LoginError()
  }

  return { id: user.id }
}

export function getProfileImageKey(userId: UserId, imageId: string) {
  return `users/${userId}/images/${imageId}`
}

export async function updateProfileImageUseCase(file: File, userId: UserId) {
  if (!file.type.startsWith('image/')) {
    throw new PublicError('File should be an image.')
  }

  if (file.size > MAX_UPLOAD_IMAGE_SIZE) {
    throw new PublicError(`File size should be less than ${MAX_UPLOAD_IMAGE_SIZE_IN_MB}MB.`)
  }

  const imageId = createUUID()

  await uploadFileToBucket(file, getProfileImageKey(userId, imageId))
  await updateProfile(userId, { imageId })
}

export function getProfileImageUrl(userId: UserId, imageId: string) {
  return `${env.HOST_NAME}/api/users/${userId}/images/${imageId ?? 'default'}`
}

export function getDefaultImage(userId: UserId) {
  return `${env.HOST_NAME}/api/users/${userId}/images/default`
}

export async function getProfileImageUrlUseCase({ userId, imageId }: { userId: UserId; imageId: string }) {
  const url = await getFileUrl({
    key: getProfileImageKey(userId, imageId)
  })

  return url
}

export async function updateProfileBioUseCase(userId: UserId, bio: string) {
  await updateProfile(userId, { bio })
}

export async function updateProfileNameUseCase(userId: UserId, displayName: string) {
  await updateProfile(userId, { displayName })
}

export async function createGoogleUserUseCase(googleUser: GoogleUser) {
  let existingUser = await getUserByEmail(googleUser.email)

  if (!existingUser) {
    existingUser = await createUser(googleUser.email)
  }

  await createAccountViaGoogle(existingUser.id, googleUser.sub)

  await createProfile(existingUser.id, googleUser.name, googleUser.picture)

  return existingUser.id
}

export async function resetPasswordUseCase(email: string) {
  const user = await getUserByEmail(email)

  if (!user) {
    return null
  }

  const token = await createPasswordResetToken(user.id)

  const emailParameters = {
    email,
    subject: `Resetare parolă pentru ${applicationName}`,
    body: <ResetPasswordEmail token={token} />
  }

  await sendEmail(emailParameters)
}

export async function changePasswordUseCase(token: string, password: string) {
  const tokenEntry = await getPasswordResetToken(token)

  if (!tokenEntry) {
    throw new PublicError('Invalid token')
  }

  const userId = tokenEntry.userId

  await createTransaction(async (trx) => {
    await deletePasswordResetToken(token, trx)
    await updatePassword(userId, password, trx)
    await deleteSessionForUser(userId, trx)
  })
}

export async function verifyEmailUseCase(token: string) {
  const tokenEntry = await getVerifyEmailToken(token)

  if (!tokenEntry) {
    throw new PublicError('Invalid token')
  }

  const userId = tokenEntry.userId

  // Get current user to check profile status
  const user = await getUser(userId)
  
  // Update email verification and potentially profile status
  const updateData: any = { emailVerified: new Date() }
  
  // If user had email_unverified status, set it to incomplete after verification
  if (user?.profileStatus === 'email_unverified') {
    updateData.profileStatus = 'incomplete'
  }

  await updateUser(userId, updateData)
  await deleteVerifyEmailToken(token)
  return userId
}

export async function getUnreadNotificationsForUserUseCase(userId: UserId) {
  return await getTop3UnreadNotificationsForUser(userId)
}

export async function getNotificationsForUserUseCase(userId: UserId) {
  const notifications = await getNotificationsForUser(userId)
  notifications.sort((a, b) => b.createdOn.getTime() - a.createdOn.getTime())
  return notifications
}
