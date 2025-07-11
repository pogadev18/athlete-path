import { notFound } from 'next/navigation'
import { env } from '@/env'
import { assertAdmin } from '@/lib/admin'
import AdminLayout from './admin-internal/layout'
import AdminOverview from './admin-internal/overview'

export default async function DynamicAdminPage({ params }: { params: { slug: string[] } }) {
  console.log('params', params.slug[0])
  // Check if this is the admin path
  if (params.slug[0] !== env.ADMIN_SECRET_PATH) {
    console.log('env.admin secret', env.ADMIN_SECRET_PATH)
    notFound()
  }

  // Verify admin access
  await assertAdmin()

  // Route to appropriate admin page
  const adminPath = params.slug.slice(1).join('/')

  if (!adminPath || adminPath === '') {
    return (
      <AdminLayout>
        <AdminOverview />
      </AdminLayout>
    )
  }

  // Handle other admin routes
  notFound()
}
