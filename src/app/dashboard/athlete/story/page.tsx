import { getCurrentUser } from '@/lib/session'
import { redirect } from 'next/navigation'
import { getStoryAnswersByUserId, getStoryCompletionStats } from '@/data-access/story'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import { StoryBuilder } from './components/story-builder'
import { getProfileCompletionUseCase } from '@/use-cases/profile-completion'

export default async function StoryPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/sign-in')
  }

  if (user.role !== 'athlete') {
    redirect('/dashboard')
  }

  // Get existing answers and completion stats
  const [existingAnswers, completionStats] = await Promise.all([
    getStoryAnswersByUserId(user.id),
    getStoryCompletionStats(user.id)
  ])

  // Check if profile is approved
  const completionData = await getProfileCompletionUseCase()
  const isApproved = completionData.profileStatus === 'approved'
  const dashboardHref = isApproved ? '/dashboard/athlete' : '/dashboard/athlete#dashboard-sections'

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
            <BreadcrumbPage>Povestea mea</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="mb-3">Povestea mea</h1>
        <h3>Construiește-ți narațiunea sportivă și conectează-te cu susținătorii prin răspunsuri autentice</h3>
      </div>

      {/* Story Builder Component */}
      <StoryBuilder initialAnswers={existingAnswers} completionStats={completionStats} />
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
