import { getCurrentUser } from '@/lib/session'
import { redirect } from 'next/navigation'

export default async function DashboardPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/sign-in')
  }

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      <h1>Dashboard</h1>
    </div>
  )
}
