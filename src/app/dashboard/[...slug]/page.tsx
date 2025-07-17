import { notFound } from 'next/navigation'
import { env } from '@/env'
import { assertAdmin } from '@/lib/admin'
import AdminLayout from './admin-internal/layout'
import AdminOverview from './admin-internal/overview'
import ProfilesList from './admin-internal/profiles/profiles-list'
import ProfileReview from './admin-internal/profiles/profile-review'
import CampaignsList from './admin-internal/campaigns/campaigns-list'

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

  // Handle profiles routes
  if (adminPath === 'profiles') {
    return (
      <AdminLayout>
        <ProfilesList status="pending_approval" />
      </AdminLayout>
    )
  }

  if (adminPath === 'profiles/all') {
    return (
      <AdminLayout>
        <ProfilesList status="all" />
      </AdminLayout>
    )
  }

  // Handle profile review route: profiles/review/[userId]
  const profileReviewMatch = adminPath.match(/^profiles\/review\/(\d+)$/)
  if (profileReviewMatch) {
    const userId = parseInt(profileReviewMatch[1])
    return (
      <AdminLayout>
        <ProfileReview userId={userId} />
      </AdminLayout>
    )
  }

  // Handle campaigns routes
  if (adminPath === 'campaigns') {
    return (
      <AdminLayout>
        <CampaignsList />
      </AdminLayout>
    )
  }

  // Handle other admin routes
  notFound()
}
