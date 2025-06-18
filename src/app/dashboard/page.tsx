import { assertAuthenticated } from '@/lib/session'

export default async function DashboardPage() {
  // const user = await assertAuthenticated()

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      <h1>Dashboard</h1>
    </div>
  )
}
