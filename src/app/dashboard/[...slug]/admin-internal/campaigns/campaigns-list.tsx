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
import { CampaignApprovalList } from './campaign-approval-list'
import { env } from '@/env'

export default async function CampaignsList() {
  // Get campaigns pending approval
  const pendingCampaigns = await getCampaignsPendingApprovalAction()

  // why is this pendingCampigns returing such a weird data strucutre
  console.log('pendingCampaignszzzz', pendingCampaigns)

  return (
    <div>
      {/* Breadcrumb Navigation */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href={`/dashboard/${env.ADMIN_SECRET_PATH}`}>Admin Dashboard</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Aprobare Campanii</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Aprobare Campanii</h1>
        <p className="text-muted-foreground mt-2">Revizuiește și aprobă campaniile trimise de atleți</p>
      </div>

      {/* Campaign Approval List */}
      <CampaignApprovalList initialCampaigns={pendingCampaigns} />
    </div>
  )
}
