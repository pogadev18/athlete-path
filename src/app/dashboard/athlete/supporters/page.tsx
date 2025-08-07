import { getCurrentUser } from '@/lib/session'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { ChevronLeft, Info } from 'lucide-react'

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'

// Import data functions
import {
  getAthleteSupporterMetrics,
  getAthleteCampaignsWithMetrics,
  getTopSupporters,
  getRecentDonations,
  getSupporterGrowthData,
  getSupporterStatsByPeriod
} from '@/lib/data/supporters'

// Import components
import { SupporterMetricsOverview } from './components/supporter-metrics-overview'
import { SupportersTabs } from './components/supporters-tabs'
// import { CampaignSupportersList } from './components/campaign-supporters-list'
// import { SupporterGrowthChart } from './components/supporter-growth-chart'
import { getCampaignWithDetails, getCampaignsByUserId } from '@/data-access/campaigns'
import { getProfileCompletionUseCase } from '@/use-cases/profile-completion'

export default async function SupportersPage({ searchParams }: { searchParams: { campaignId?: string } }) {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/sign-in')
  }

  if (user.role !== 'athlete') {
    redirect('/dashboard')
  }

  // Fetch all athlete campaigns (active, expired, or completed)
  const athleteCampaigns = await getCampaignsByUserId(user.id)

  // Filter to show only relevant campaigns (active, expired, or completed)
  const relevantCampaigns = athleteCampaigns.filter((campaign) =>
    ['active', 'expired', 'completed'].includes(campaign.status || '')
  )

  // If campaignId is provided, get detailed info for that specific campaign
  const selectedCampaignId = searchParams.campaignId || relevantCampaigns[0]?.campaignId
  const campaignDetails = selectedCampaignId ? await getCampaignWithDetails(selectedCampaignId) : null

  // Check if the selected campaign belongs to the current user
  if (campaignDetails && campaignDetails.userId !== user.id) {
    redirect('/dashboard/athlete/supporters')
  }

  // Fetch all supporter data
  const [metrics, campaigns, topSupporters, recentDonations] = await Promise.all([
    getAthleteSupporterMetrics(user.id),
    getAthleteCampaignsWithMetrics(user.id),
    getTopSupporters(user.id, 10),
    getRecentDonations(user.id, 10)
    // getSupporterNewsletterStats(user.id)
  ])

  // Get growth data for last 30 days
  // const endDate = new Date()
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - 30)
  // const growthData = await getSupporterGrowthData(user.id, { startDate, endDate })

  // Get comparison data for trends
  const currentPeriodEnd = new Date()
  const currentPeriodStart = new Date()
  currentPeriodStart.setDate(currentPeriodStart.getDate() - 30)

  const previousPeriodEnd = new Date(currentPeriodStart)
  previousPeriodEnd.setDate(previousPeriodEnd.getDate() - 1)
  const previousPeriodStart = new Date(previousPeriodEnd)
  previousPeriodStart.setDate(previousPeriodStart.getDate() - 30)

  const periodComparison = await getSupporterStatsByPeriod(
    user.id,
    { startDate: currentPeriodStart, endDate: currentPeriodEnd },
    { startDate: previousPeriodStart, endDate: previousPeriodEnd }
  )

  const hasSupporters = metrics.totalUniqueSupporters > 0

  // Check if profile is approved
  const completionData = await getProfileCompletionUseCase()
  const isApproved = completionData.profileStatus === 'approved'
  const dashboardHref = isApproved ? '/dashboard/athlete' : '/dashboard/athlete#dashboard-sections'

  return (
    <div className="container py-10 sm:max-w-[1000px] m-auto">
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
            <BreadcrumbPage>Susținătorii Mei</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="mb-3">Susținătorii mei</h1>
        <h3>Vezi cine te susține și urmărește evoluția comunității tale</h3>
      </div>

      {/* Metrics Overview */}
      <SupporterMetricsOverview metrics={metrics} trends={hasSupporters ? periodComparison.changes : undefined} />

      {/* Newsletter Stats Alert */}
      {/* {newsletterStats.newsletterSubscribers > 0 && (
        <Alert className="mt-6">
          <Info className="h-4 w-4" />
          <AlertDescription>
            {newsletterStats.newsletterSubscribers} din {newsletterStats.totalSupportersWithEmail} susținători (
            {newsletterStats.subscriptionRate}%) s-au abonat la newsletter-ul tău.
          </AlertDescription>
        </Alert>
      )} */}

      {/* Main Content Tabs */}
      <SupportersTabs
        relevantCampaigns={relevantCampaigns}
        selectedCampaignId={selectedCampaignId}
        campaignDetails={campaignDetails}
        recentDonations={recentDonations}
        topSupporters={topSupporters}
      />

      {/* Future Features Info */}
      <Alert className="mt-8">
        <Info className="h-4 w-4" />
        <div>
          <p>Îndată ce fanii vor putea crea conturi, vei avea acces la:</p>
          <ul className="mt-2 ml-4 list-disc">
            <li>Profiluri complete ale susținătorilor (cu acordul lor)</li>
            <li>Notificări când primești o nouă susținere</li>
            <li>Posibilitatea de a trimite actualizări către susținători</li>
          </ul>
        </div>
      </Alert>
      <div className="flex justify-end">
        <Button variant="outline" className="mt-5" size="lg" asChild>
          <Link href={searchParams.campaignId ? '/dashboard/athlete/campaigns' : dashboardHref} className="inline-flex items-center gap-1">
            <ChevronLeft className="w-[16px]" />
            Înapoi
          </Link>
        </Button>
      </div>
    </div>
  )
}
