import { database } from '@/db'
import { users } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { UserId } from '@/use-cases/types'

export interface PendingChanges {
  firstName?: string
  lastName?: string
  fullName?: string
  dateOfBirth?: Date | string
  phone?: string
  sport?: string
  city?: string
  country?: string
  clubAffiliation?: string
  parentFirstName?: string
  parentLastName?: string
  parentEmail?: string
  parentPhone?: string
  instagramHandle?: string
  termsAccepted?: boolean
  communityAccepted?: boolean
}

/**
 * Save pending changes for an approved athlete profile
 */
export async function savePendingChanges(userId: UserId, changes: PendingChanges) {
  await database
    .update(users)
    .set({
      pendingChanges: changes as any, // The column is jsonb, it will automatically stringify
      hasPendingChanges: true,
      lastChangeDate: new Date()
    })
    .where(eq(users.id, userId))
}

/**
 * Get pending changes for a user
 */
export async function getPendingChanges(userId: UserId): Promise<PendingChanges | null> {
  const user = await database.query.users.findFirst({
    where: eq(users.id, userId),
    columns: {
      pendingChanges: true,
      hasPendingChanges: true
    }
  })

  if (!user || !user.hasPendingChanges || !user.pendingChanges) {
    return null
  }

  // pendingChanges is already parsed from jsonb
  return user.pendingChanges as PendingChanges
}

/**
 * Approve pending changes and merge them with the main profile
 */
export async function approvePendingChanges(userId: UserId) {
  const user = await database.query.users.findFirst({
    where: eq(users.id, userId),
    columns: {
      pendingChanges: true,
      hasPendingChanges: true
    }
  })

  if (!user || !user.hasPendingChanges || !user.pendingChanges) {
    throw new Error('No pending changes found')
  }

  // pendingChanges is already parsed from jsonb
  const changes = user.pendingChanges as PendingChanges

  // Convert date string back to Date object if needed
  if (changes.dateOfBirth && typeof changes.dateOfBirth === 'string') {
    changes.dateOfBirth = new Date(changes.dateOfBirth)
  }

  // Prepare the update data with proper types
  const updateData: any = {
    pendingChanges: null,
    hasPendingChanges: false,
    lastChangeDate: null
  }

  // Only update fields that have values in the pending changes
  if (changes.firstName !== undefined) updateData.firstName = changes.firstName
  if (changes.lastName !== undefined) updateData.lastName = changes.lastName
  if (changes.fullName !== undefined) updateData.fullName = changes.fullName
  if (changes.dateOfBirth !== undefined) updateData.dateOfBirth = changes.dateOfBirth
  if (changes.phone !== undefined) updateData.phone = changes.phone
  if (changes.sport !== undefined) updateData.sport = changes.sport
  if (changes.city !== undefined) updateData.city = changes.city
  if (changes.country !== undefined) updateData.country = changes.country
  if (changes.clubAffiliation !== undefined) updateData.clubAffiliation = changes.clubAffiliation
  if (changes.parentFirstName !== undefined) updateData.parentFirstName = changes.parentFirstName
  if (changes.parentLastName !== undefined) updateData.parentLastName = changes.parentLastName
  if (changes.parentEmail !== undefined) updateData.parentEmail = changes.parentEmail
  if (changes.parentPhone !== undefined) updateData.parentPhone = changes.parentPhone
  if (changes.instagramHandle !== undefined) {
    // Convert empty strings to null for proper deletion
    updateData.instagramHandle = changes.instagramHandle && changes.instagramHandle.trim() !== '' ? changes.instagramHandle : null
  }
  if (changes.termsAccepted !== undefined) {
    updateData.termsAccepted = changes.termsAccepted
    updateData.termsAcceptedAt = changes.termsAccepted ? new Date() : null
    updateData.termsVersion = changes.termsAccepted ? 'v1.0' : null
  }

  // Merge pending changes with the main profile
  await database
    .update(users)
    .set(updateData)
    .where(eq(users.id, userId))
}

/**
 * Reject pending changes and clear them
 */
export async function rejectPendingChanges(userId: UserId) {
  await database
    .update(users)
    .set({
      pendingChanges: null,
      hasPendingChanges: false,
      lastChangeDate: null
    })
    .where(eq(users.id, userId))
}

/**
 * Check if a user has pending changes
 */
export async function hasPendingChanges(userId: UserId): Promise<boolean> {
  const user = await database.query.users.findFirst({
    where: eq(users.id, userId),
    columns: {
      hasPendingChanges: true
    }
  })

  return user?.hasPendingChanges ?? false
}