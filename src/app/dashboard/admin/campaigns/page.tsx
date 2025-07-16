import { getCurrentUser } from '@/lib/session'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { getCampaignsPendingApprovalAction } from './actions'
import { CampaignApprovalList } from './components/campaign-approval-list'

export default async function AdminCampaignsPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/sign-in')
  }

  if (!user.isAdmin) {
    redirect('/dashboard')
  }

  // Get campaigns pending approval
  const pendingCampaigns = await getCampaignsPendingApprovalAction()

  return (
    <div className="container py-10">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb Navigation */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/dashboard/admin">Admin Dashboard</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Aprobare Campaniile</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Aprobare Campaniile</h1>
          <p className="text-muted-foreground mt-2">
            Revizuiește și aprobă campaniile trimise de atleți
          </p>
        </div>

        {/* Campaign Approval List */}
        <CampaignApprovalList initialCampaigns={pendingCampaigns} />
      </div>
    </div>
  )
}