import { getMembership, getMembershipsByUserId, removeMembership, updateMembership } from '@/data-access/membership'
import { Role, UserId, UserSession } from '@/use-cases/types'
import { PublicError } from './errors'

export async function getUserMembershipsUseCase(userId: UserId) {
  return getMembershipsByUserId(userId)
}

export async function getMembershipListUseCase(userId: UserId) {
  const memberships = await getMembershipsByUserId(userId)

  return [
    ...memberships.map((membership) => ({
      role: membership.role as Role
    }))
  ]
}

export async function kickMemberUseCase(
  authenticatedUser: UserSession,
  { userId, groupId }: { userId: UserId; groupId: number }
) {
  const membership = await getMembership(userId)
  if (!membership) {
    throw new PublicError('User is not a member of this group')
  }
  await removeMembership(userId)
}

export async function switchMemberRoleUseCase(
  authenticatedUser: UserSession,
  { userId, groupId, role }: { userId: UserId; groupId: number; role: 'admin' | 'member' }
) {
  const membership = await getMembership(userId)
  if (!membership) {
    throw new PublicError('User is not a member of this group')
  }
  await updateMembership(membership.id, {
    role
  })
}
