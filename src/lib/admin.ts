import 'server-only'
import { getCurrentUser } from '@/lib/session'
import { getUser } from '@/data-access/users'
import { notFound } from 'next/navigation'

export async function assertAdmin() {
  const currentUser = await getCurrentUser()
  if (!currentUser) {
    notFound()
  }

  const user = await getUser(currentUser.id)
  if (!user?.isAdmin) {
    notFound()
  }

  return user
}