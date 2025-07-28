import { getCampaignsPendingApproval } from '@/data-access/campaigns'
import { CampaignApprovalList } from './campaign-approval-list'
import { AdminBreadcrumb } from '@/components/admin-breadcrumb'

export default async function CampaignsList() {
  // Get campaigns pending approval - direct data access like profiles
  const pendingCampaigns = await getCampaignsPendingApproval()

  return (
    <div>
      <AdminBreadcrumb 
        currentPath="campaigns"
        customBreadcrumbs={[
          {
            label: 'Aprobare Campanii',
            isCurrentPage: true
          }
        ]}
      />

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
