import { getCurrentUser } from '@/lib/session'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { env } from '@/env'
import { database } from '@/db'
import { users, profiles } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { FileDownIcon, Info } from 'lucide-react'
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

// Import components (reuse from athlete dashboard)
import { AdminSupporterMetrics } from './components/admin-supporter-metrics'
import { CampaignSupportersList } from '@/app/dashboard/athlete/supporters/components/campaign-supporters-list'
import { RecentDonations } from '@/app/dashboard/athlete/supporters/components/recent-donations'
import { TopSupporters } from '@/app/dashboard/athlete/supporters/components/top-supporters'
import { SupporterGrowthChart } from '@/app/dashboard/athlete/supporters/components/supporter-growth-chart'

interface AthleteIdPageProps {
  athleteId: string
}

export default async function AdminSupportersOverview({ athleteId }: AthleteIdPageProps) {
  const currentUser = await getCurrentUser()

  if (!currentUser || !currentUser.isAdmin) {
    redirect('/sign-in')
  }

  const athleteIdNum = parseInt(athleteId)

  // Get athlete info
  const athlete = await database
    .select({
      id: users.id,
      email: users.email,
      displayName: profiles.displayName,
      sport: users.sport
    })
    .from(users)
    .innerJoin(profiles, eq(users.id, profiles.userId))
    .where(eq(users.id, athleteIdNum))
    .limit(1)

  if (!athlete[0]) {
    redirect(`/dashboard/${env.ADMIN_SECRET_PATH}/profiles`)
  }

  // Fetch all supporter data for the athlete
  const [metrics, campaigns, topSupporters, recentDonations] = await Promise.all([
    getAthleteSupporterMetrics(athleteIdNum),
    getAthleteCampaignsWithMetrics(athleteIdNum),
    getTopSupporters(athleteIdNum, 10),
    getRecentDonations(athleteIdNum, 20)
  ])

  // Get growth data for last 90 days
  const endDate = new Date()
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - 90)
  const growthData = await getSupporterGrowthData(athleteIdNum, { startDate, endDate })

  // Get comparison data for trends
  const currentPeriodEnd = new Date()
  const currentPeriodStart = new Date()
  currentPeriodStart.setDate(currentPeriodStart.getDate() - 30)

  const previousPeriodEnd = new Date(currentPeriodStart)
  previousPeriodEnd.setDate(previousPeriodEnd.getDate() - 1)
  const previousPeriodStart = new Date(previousPeriodEnd)
  previousPeriodStart.setDate(previousPeriodStart.getDate() - 30)

  const periodComparison = await getSupporterStatsByPeriod(
    athleteIdNum,
    { startDate: currentPeriodStart, endDate: currentPeriodEnd },
    { startDate: previousPeriodStart, endDate: previousPeriodEnd }
  )

  const hasSupporters = metrics.totalUniqueSupporters > 0

  // TODO: Implement export functionality
  const handleExportData = () => {
    console.log('Export data for athlete:', athleteIdNum)
  }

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
            <BreadcrumbLink asChild>
              <Link href={`/dashboard/${env.ADMIN_SECRET_PATH}/profiles/all`}>Profile</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Susținători - {athlete[0].displayName}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Page Header */}
      <div className="mb-8 flex justify-between items-start">
        <div>
          <h1 className="mb-2">Susținători - {athlete[0].displayName}</h1>
          <p className="text-muted-foreground">
            {athlete[0].sport} • {athlete[0].email}
          </p>
        </div>
        {/* <Button onClick={handleExportData} variant="outline" disabled>
          <FileDownIcon className="h-4 w-4 mr-2" />
          Export Date (În curând)
        </Button> */}
      </div>

      {/* Admin Notice */}
      <Alert className="mb-6">
        <Info className="h-4 w-4" />
        <AlertDescription>
          <strong>Mod Admin:</strong> Vezi toate datele despre susținătorii acestui atlet. Datele sunt actualizate în
          timp real.
        </AlertDescription>
      </Alert>

      {/* Metrics Overview */}
      <AdminSupporterMetrics
        metrics={metrics}
        // trends={hasSupporters ? periodComparison.changes : undefined}
        trends={undefined}
      />

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="mt-8">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Prezentare generală</TabsTrigger>
          <TabsTrigger value="campaigns">Campanii</TabsTrigger>
          <TabsTrigger value="supporters">Top susținători</TabsTrigger>
          <TabsTrigger value="donations">Toate donațiile</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <SupporterGrowthChart data={growthData} />
        </TabsContent>

        <TabsContent value="campaigns" className="space-y-6">
          <CampaignSupportersList campaigns={campaigns} />
        </TabsContent>

        <TabsContent value="supporters" className="space-y-6">
          <TopSupporters supporters={topSupporters} />
        </TabsContent>

        <TabsContent value="donations" className="space-y-6">
          <RecentDonations donations={recentDonations} />
        </TabsContent>
      </Tabs>

      {/* Admin Actions */}
      <div className="mt-8 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-medium mb-2">Acțiuni Admin</h3>
        <div className="flex gap-4">
          <Link
            href={`/dashboard/${env.ADMIN_SECRET_PATH}/profiles/review/${athleteIdNum}`}
            className="text-primaryOrange hover:underline"
          >
            Vezi profilul atletului →
          </Link>
          <Link href={`/athletes/${athleteIdNum}`} className="text-primaryOrange hover:underline">
            Vezi pagina publică →
          </Link>
        </div>
      </div>
    </div>
  )
}
