import { notFound } from 'next/navigation'
import { env } from '@/env'
import { getAdminSession } from '@/lib/admin-session'
import AdminLayout from './admin-internal/layout'
import AdminOverview from './admin-internal/overview'
import ProfilesList from './admin-internal/profiles/profiles-list'
import ProfileReview from './admin-internal/profiles/profile-review'
import CampaignsList from './admin-internal/campaigns/campaigns-list'
import AllCampaignsList from './admin-internal/campaigns/all-campaigns-list'
import SupportersOverview from './admin-internal/supporters/supporters-overview'
import AdminLogin from './admin-internal/login'

export default async function DynamicAdminPage({ params }: { params: { slug: string[] } }) {
  // Check if this is the admin path
  if (params.slug[0] !== env.ADMIN_SECRET_PATH) {
    notFound()
  }

  // Check for admin session
  const adminSession = await getAdminSession()
  
  // If no admin session, show login form
  if (!adminSession) {
    return <AdminLogin />
  }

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

  if (adminPath === 'campaigns/all') {
    return (
      <AdminLayout>
        <AllCampaignsList />
      </AdminLayout>
    )
  }

  // Handle supporters route: supporters/[athleteId]
  const supportersMatch = adminPath.match(/^supporters\/(\d+)$/)
  if (supportersMatch) {
    const athleteId = supportersMatch[1]
    return (
      <AdminLayout>
        <SupportersOverview athleteId={athleteId} />
      </AdminLayout>
    )
  }

  // Handle other admin routes
  notFound()
}
