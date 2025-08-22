import { z } from 'zod'
import { AuthenticationError } from '@/app/util'
import { getProfileCompletionData } from '@/data-access/profile-completion'
import { updateUser } from '@/data-access/users'
import { assertAuthenticated } from '@/lib/session'

export async function getProfileCompletionUseCase() {
  const user = await assertAuthenticated()

  if (user.role !== 'athlete') {
    throw new Error('Only athletes can access profile completion data')
  }

  const completionData = await getProfileCompletionData(user.id)

  return {
    ...completionData,
    userId: user.id,
    profileStatus: user.profileStatus
  }
}

export async function sendProfileForApprovalUseCase() {
  const user = await assertAuthenticated()

  console.log('user!!', user)

  if (user.role !== 'athlete') {
    throw new Error('Only athletes can send profiles for approval')
  }

  // Check if profile is complete
  const completionData = await getProfileCompletionData(user.id)

  if (!completionData.isReadyForApproval) {
    throw new Error('Profile must be 100% complete before sending for approval')
  }

  // Check current status
  if (user.profileStatus !== 'incomplete' && user.profileStatus !== 'rejected') {
    throw new Error(`Profile is already ${user.profileStatus}`)
  }

  // Update profile status to pending_approval
  await updateUser(user.id, {
    profileStatus: 'pending_approval'
  })

  return {
    success: true,
    message: 'Profile sent for approval successfully'
  }
}
