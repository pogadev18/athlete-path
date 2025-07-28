import { getCurrentUser } from '@/lib/session'
import Link from 'next/link'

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
import { getAllActiveSports } from '@/data-access/sports'
import { getUserWithPendingChangesUseCase } from '@/use-cases/users'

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

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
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
            <BreadcrumbPage>Informații personale</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="mb-8">
        <h1 className="mb-3">Informații Personale</h1>
        <h3>
          Completează informațiile personale, sportive și de contact. Aceste informații vor fi folosite pentru profilul
          tău public.
        </h3>
      </div>

      <PersonalInfoForm user={userWithPendingChanges} sports={sports} pendingChanges={userWithPendingChanges.pendingChanges} />
    </div>
  )
}
