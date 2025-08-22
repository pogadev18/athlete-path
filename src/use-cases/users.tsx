import { MAX_UPLOAD_IMAGE_SIZE, MAX_UPLOAD_IMAGE_SIZE_IN_MB, applicationName } from '@/app-config'
import { createUser, deleteUser, getUser, getUserByEmail, updateUser, verifyPassword } from '@/data-access/users'
import { User } from '@/db/schema'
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
import { ensureSportExists } from '@/data-access/sports'
import { savePendingChanges, getPendingChanges, PendingChanges } from '@/data-access/pending-changes'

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

// Type for the data that can be updated
export interface PersonalInfoData {
  firstName: string
  lastName: string
  dateOfBirth: Date
  phone: string
  sport: string
  city: string
  country: string
  clubAffiliation?: string
  parentFirstName?: string
  parentLastName?: string
  parentEmail?: string
  parentPhone?: string
  instagramHandle?: string
  termsAccepted?: boolean
  communityAccepted?: boolean
  consentAccepted?: boolean
}

// Helper function to compare current values with new values and return only changes
function getChangedFields(
  currentUser: Partial<User>,
  newData: PersonalInfoData
): PendingChanges | null {
  const changes: PendingChanges = {}
  let hasChanges = false

  // Compare each field and only include if changed
  if (currentUser.firstName !== newData.firstName) {
    changes.firstName = newData.firstName
    hasChanges = true
  }
  
  if (currentUser.lastName !== newData.lastName) {
    changes.lastName = newData.lastName
    hasChanges = true
  }
  
  // For fullName, we need to compare the combined value
  const newFullName = `${newData.firstName} ${newData.lastName}`
  if (currentUser.fullName !== newFullName) {
    changes.fullName = newFullName
    hasChanges = true
  }
  
  // Compare dates (need to handle potential null/undefined and different date formats)
  const currentDate = currentUser.dateOfBirth ? new Date(currentUser.dateOfBirth).toISOString() : null
  const newDate = newData.dateOfBirth ? new Date(newData.dateOfBirth).toISOString() : null
  if (currentDate !== newDate) {
    changes.dateOfBirth = newData.dateOfBirth
    hasChanges = true
  }
  
  if (currentUser.phone !== newData.phone) {
    changes.phone = newData.phone
    hasChanges = true
  }
  
  if (currentUser.sport !== newData.sport) {
    changes.sport = newData.sport
    hasChanges = true
  }
  
  if (currentUser.city !== newData.city) {
    changes.city = newData.city
    hasChanges = true
  }
  
  if (currentUser.country !== newData.country) {
    changes.country = newData.country
    hasChanges = true
  }
  
  // Handle optional fields
  if (currentUser.clubAffiliation !== newData.clubAffiliation) {
    changes.clubAffiliation = newData.clubAffiliation
    hasChanges = true
  }
  
  if (currentUser.parentFirstName !== newData.parentFirstName) {
    changes.parentFirstName = newData.parentFirstName
    hasChanges = true
  }
  
  if (currentUser.parentLastName !== newData.parentLastName) {
    changes.parentLastName = newData.parentLastName
    hasChanges = true
  }
  
  if (currentUser.parentEmail !== newData.parentEmail) {
    changes.parentEmail = newData.parentEmail
    hasChanges = true
  }
  
  if (currentUser.parentPhone !== newData.parentPhone) {
    changes.parentPhone = newData.parentPhone
    hasChanges = true
  }
  
  // Normalize empty/null values for comparison
  const currentInstagram = currentUser.instagramHandle || null
  const newInstagram = newData.instagramHandle || null
  if (currentInstagram !== newInstagram) {
    changes.instagramHandle = newData.instagramHandle
    hasChanges = true
  }
  
  // Handle termsAccepted if provided
  if (newData.termsAccepted !== undefined && currentUser.termsAccepted !== newData.termsAccepted) {
    changes.termsAccepted = newData.termsAccepted
    hasChanges = true
  }
  
  // Handle communityAccepted if provided
  if (newData.communityAccepted !== undefined && currentUser.communityAccepted !== newData.communityAccepted) {
    changes.communityAccepted = newData.communityAccepted
    hasChanges = true
  }

  return hasChanges ? changes : null
}

export async function updatePersonalInfoUseCase(
  user: { id: number; email: string | null; role: string | null; profileStatus: string | null },
  data: PersonalInfoData
) {
  // Only athletes can update personal info
  if (user.role !== 'athlete') {
    throw new PublicError('Doar sportivii pot actualiza informațiile personale.')
  }

  // Ensure sport exists in the database (creates it if it doesn't exist)
  await ensureSportExists(data.sport)

  // Check if the profile is approved - if so, save as pending changes
  if (user.profileStatus === 'approved') {
    // Get current user data to compare
    const currentUser = await getUser(user.id)
    if (!currentUser) {
      throw new PublicError('Utilizatorul nu a fost găsit.')
    }

    // Get existing pending changes if any
    const existingPendingChanges = await getPendingChanges(user.id)
    
    // Get only the fields that have actually changed from the current profile
    const changedFields = getChangedFields(currentUser, data)
    
    // If no changes, return early
    if (!changedFields) {
      return { success: true, pendingApproval: false, message: 'Nu s-au detectat modificări.' }
    }

    // Merge new changes with existing pending changes
    const mergedChanges = existingPendingChanges 
      ? { ...existingPendingChanges, ...changedFields }
      : changedFields

    // Save the merged changes as pending for admin approval
    await savePendingChanges(user.id, mergedChanges)
    
    return { success: true, pendingApproval: true }
  }

  // For non-approved profiles, update directly
  await updateUser(user.id, {
    firstName: data.firstName,
    lastName: data.lastName,
    fullName: `${data.firstName} ${data.lastName}`, // Keep fullName for backward compatibility
    dateOfBirth: data.dateOfBirth,
    phone: data.phone,
    sport: data.sport,
    city: data.city,
    country: data.country,
    clubAffiliation: data.clubAffiliation,
    parentFirstName: data.parentFirstName,
    parentLastName: data.parentLastName,
    parentEmail: data.parentEmail,
    parentPhone: data.parentPhone,
    instagramHandle: data.instagramHandle && data.instagramHandle.trim() !== '' ? data.instagramHandle : null,
    ...(data.termsAccepted !== undefined && {
      termsAccepted: data.termsAccepted,
      termsAcceptedAt: data.termsAccepted ? new Date() : undefined,
      termsVersion: data.termsAccepted ? 'v1.0' : undefined
    }),
    ...(data.communityAccepted !== undefined && {
      communityAccepted: data.communityAccepted,
      communityAcceptedAt: data.communityAccepted ? new Date() : undefined
    }),
    ...(data.consentAccepted !== undefined && {
      consentAccepted: data.consentAccepted,
      consentAcceptedAt: data.consentAccepted ? new Date() : undefined,
      consentSignedBy: data.consentAccepted ? (
        // Determine who signed based on age - if minor, use parent name, otherwise athlete name
        differenceInYears(new Date(), data.dateOfBirth) < 18 && data.parentFirstName && data.parentLastName 
          ? `${data.parentFirstName} ${data.parentLastName}` 
          : `${data.firstName} ${data.lastName}`
      ) : undefined
    })
  })

  // Email sending functionality removed - athletes can now download consent documents directly from the form

  return { success: true, pendingApproval: false }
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
  termsAccepted: boolean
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

  // Ensure sport exists in the database (creates it if it doesn't exist)
  await ensureSportExists(data.sport)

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
    profileStatus: 'incomplete',
    termsAccepted: data.termsAccepted,
    termsAcceptedAt: data.termsAccepted ? new Date() : undefined,
    termsVersion: data.termsAccepted ? 'v1.0' : undefined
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

export async function getUserWithPendingChangesUseCase(userId: UserId) {
  const user = await getUser(userId)
  
  if (!user) {
    throw new PublicError('Utilizatorul nu a fost găsit.')
  }

  // Get pending changes if any
  const pendingChanges = user.hasPendingChanges ? await getPendingChanges(userId) : null

  return {
    ...user,
    pendingChanges
  }
}
