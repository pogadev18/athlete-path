import 'server-only'
import { getAdminSession } from '@/lib/admin-session'
import { notFound } from 'next/navigation'

export async function assertAdmin() {
  const adminSession = await getAdminSession()
  
  if (!adminSession) {
    notFound()
  }

  return {
    id: adminSession.adminId,
    username: adminSession.username
  }
}