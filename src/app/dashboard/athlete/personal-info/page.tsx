import { getCurrentUser } from '@/lib/session'
import Link from 'next/link'
import Image from 'next/image'

import { redirect } from 'next/navigation'
import { PersonalInfoForm } from './components/personal-info-form'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { getAllActiveSports } from '@/data-access/sports'
import { getUserWithPendingChangesUseCase } from '@/use-cases/users'
import { getProfileCompletionUseCase } from '@/use-cases/profile-completion'

export default async function PersonalInfoPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/sign-in')
  }

  if (user.role !== 'athlete') {
    redirect('/dashboard')
  }

  // Fetch user with pending changes
  const userWithPendingChanges = await getUserWithPendingChangesUseCase(user.id)

  // Fetch all active sports from database
  const sports = await getAllActiveSports()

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
            <BreadcrumbPage>Informații personale</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="mb-8">
        <h1 className="mb-3">Informații personale</h1>
        <h3>Completează informațiile personale, sportive și de contact.</h3>
      </div>

      {/* Profile Avatar Section */}
      <Card className="mb-6">
        <CardHeader>
          <h3>Avatar profil</h3>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col 2s:flex-row s:items-center gap-6">
            <div className="relative">
              <Image
                src={`${process.env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/misc/avatar_placeholder.svg`}
                width={150}
                height={150}
                className="rounded-full object-cover border-4 border-gray-100"
                alt="Profile avatar"
              />
            </div>
            <div className="flex-1">
              <p className="mb-2">
                Aceasta este imaginea ta de profil. Momentan folosim un avatar standard pentru toți sportivii.
              </p>
              <p>În curând, vei avea posibilitatea să încarci o fotografie de profil personalizată.</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <PersonalInfoForm
        user={userWithPendingChanges}
        sports={sports}
        pendingChanges={userWithPendingChanges.pendingChanges}
        dashboardHref={dashboardHref}
      />
    </div>
  )
}
