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
import { canCreateCampaignAction, getAthleteCampaignsAction } from '../actions'
import { getCampaignWithDetails } from '@/data-access/campaigns'
import { CampaignCreationForm } from './components/campaign-creation-form'

export default async function NewCampaignPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/sign-in')
  }

  if (user.role !== 'athlete') {
    redirect('/dashboard')
  }

  // Check if user can create a campaign
  const [canCreate] = await canCreateCampaignAction()

  // Check for existing draft campaigns  
  const [campaigns] = await getAthleteCampaignsAction({ status: 'draft' })
  const draftCampaign = campaigns && campaigns.length > 0 ? campaigns[0] : null
  
  // Get complete draft data including needs if a draft exists
  const existingDraft = draftCampaign ? await getCampaignWithDetails(draftCampaign.campaignId) : null

  if (!canCreate || !canCreate.canCreate) {
    return (
      <div className="container py-10">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb Navigation */}
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/dashboard/athlete">Dashboard</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/dashboard/athlete/campaigns">Campaniile Mele</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Campanie Nouă</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          {/* Cannot create campaign message */}
          <div className="bg-orange-50 border border-red-200 rounded-md p-8 text-center">
            <h2 className="mb-5">Nu poți crea o campanie</h2>
            <p className=" mb-4">{canCreate?.reason || 'Nu poți crea o campanie'}</p>
            <Link href="/dashboard/athlete/campaigns" className="text-primaryOrange hover:underline">
              ← Înapoi la campaniile mele
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-10">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb Navigation */}
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/dashboard/athlete">Dashboard</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/dashboard/athlete/campaigns">Campaniile Mele</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Campanie Nouă</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Page Header */}  
        <div className="mb-8">
          <h2>{existingDraft ? 'Continuă campania' : 'Creează o campanie nouă'}</h2>
          <h3 className="mt-2">
            {existingDraft 
              ? 'Continuă de unde ai rămas cu campania ta'
              : 'Urmează pașii de mai jos pentru a crea o campanie de strângere de fonduri'
            }
          </h3>
        </div>

        {/* Campaign Creation Form */}
        <CampaignCreationForm initialDraft={existingDraft ? {
          campaignId: existingDraft.campaignId,
          title: existingDraft.title || '',
          objective: existingDraft.objective || '',
          startDate: new Date(existingDraft.startDate),
          endDate: new Date(existingDraft.endDate),
          needs: existingDraft.needs || []
        } : undefined} />
      </div>
    </div>
  )
}
