import { getCurrentUser } from '@/lib/session'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ChevronLeft } from 'lucide-react'

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { getAthleteCampaignsAction } from './actions'
import { CampaignsList } from './components/campaigns-list'
import { CampaignResources } from './components/campaign-resources'

export default async function CampaignsPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/sign-in')
  }

  if (user.role !== 'athlete') {
    redirect('/dashboard')
  }

  const isApproved = user.profileStatus === 'approved'
  const dashboardHref = isApproved ? '/dashboard/athlete' : '/dashboard/athlete#dashboard-sections'

  // Get user's campaigns
  const [campaigns] = isApproved ? await getAthleteCampaignsAction({}) : [[] as any[]]
  const campaignsList = campaigns || []

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      {/* Breadcrumb Navigation */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href={dashboardHref}>Dashboard</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Campaniile mele</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="mb-3">Campaniile mele</h1>
        <h3>Creează și gestionează campanii de strângere de fonduri</h3>
      </div>

      {/* Content based on approval status */}
      {!isApproved ? (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
          <h2 className="text-lg font-semibold mb-2">Profil în curs de aprobare</h2>
          <p className="text-sm text-gray-700">
            Trebuie să ai profilul aprobat pentru a putea crea campanii de strângere de fonduri.
          </p>
          <p className="text-xs text-gray-600 mt-2">
            Completează-ți profilul și trimite-l pentru aprobare din dashboard.
          </p>
        </div>
      ) : (
        <>
          <CampaignResources hasCampaigns={campaignsList.length > 0} />
          <CampaignsList initialCampaigns={campaignsList} />
        </>
      )}
      <div className="flex justify-end">
        <Button variant="outline" className="mt-5" size="lg" asChild>
          <Link href={dashboardHref} className="inline-flex items-center gap-1">
            <ChevronLeft className="w-[16px]" />
            Înapoi
          </Link>
        </Button>
      </div>
    </div>
  )
}
