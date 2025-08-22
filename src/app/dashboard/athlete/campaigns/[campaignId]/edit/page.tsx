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
import { getCampaignForEditAction } from '../../actions'
import { CampaignEditForm } from './components/campaign-edit-form'

interface EditCampaignPageProps {
  params: {
    campaignId: string
  }
}

export default async function EditCampaignPage({ params }: EditCampaignPageProps) {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/sign-in')
  }

  if (user.role !== 'athlete') {
    redirect('/dashboard')
  }

  // Get campaign data
  const [campaign, error] = await getCampaignForEditAction({ campaignId: params.campaignId })

  if (error || !campaign) {
    return (
      <div className="container py-10">
        <div className="max-w-4xl mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
            <h2 className="text-lg font-semibold mb-2">Eroare</h2>
            <p className="text-sm text-red-700 mb-4">{error?.message || 'Campania nu a fost găsită'}</p>
            <Link href="/dashboard/athlete/campaigns" className="text-blue-600 hover:underline">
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
              <BreadcrumbPage>Editează Campanie</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Page Header */}
        <div className="mb-8">
          <h2>Editează campania</h2>
          <h3 className="mt-2">Modifică detaliile campaniei tale înainte de a o trimite pentru aprobare</h3>
        </div>

        {/* Campaign Edit Form */}
        <CampaignEditForm campaign={campaign} />
      </div>
    </div>
  )
}
