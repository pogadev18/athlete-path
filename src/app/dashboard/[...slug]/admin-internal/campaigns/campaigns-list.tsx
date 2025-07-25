import Link from 'next/link'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { getCampaignsPendingApproval } from '@/data-access/campaigns'
import { CampaignApprovalList } from './campaign-approval-list'
import { env } from '@/env'

export default async function CampaignsList() {
  // Get campaigns pending approval - direct data access like profiles
  const pendingCampaigns = await getCampaignsPendingApproval()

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
        <h2>Aprobare campanii</h2>
        <p className="mt-2">Revizuiește și aprobă campaniile trimise de atleți</p>
      </div>

      {/* Campaign Approval List */}
      <CampaignApprovalList initialCampaigns={pendingCampaigns} />
    </div>
  )
}
