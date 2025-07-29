import { getAllCampaignsAdmin } from '@/data-access/campaigns'
import { AllCampaignsView } from './all-campaigns-view'
import { AdminBreadcrumb } from '@/components/admin-breadcrumb'

export default async function AllCampaignsList() {
  // Get all campaigns
  const allCampaigns = await getAllCampaignsAdmin()

  return (
    <div>
      <AdminBreadcrumb 
        currentPath="campaigns/all"
        customBreadcrumbs={[
          {
            label: 'Campanii',
            href: 'campaigns'
          },
          {
            label: 'Toate Campaniile',
            isCurrentPage: true
          }
        ]}
      />

      {/* Page Header */}
      <div className="mb-8">
        <h2>Toate Campaniile</h2>
        <p className="mt-2">Vezi toate campaniile create pe platformă</p>
      </div>

      {/* All Campaigns List */}
      <AllCampaignsView initialCampaigns={allCampaigns} />
    </div>
  )
}