import { getCurrentUser } from '@/lib/session'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Shield, AlertTriangle, ChevronLeft } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { getProfile } from '@/data-access/profiles'
import { PasswordChangeForm } from './password-change-form'
import { DeleteAccountDialog } from './delete-account-dialog'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { getProfileCompletionUseCase } from '@/use-cases/profile-completion'

export default async function ProfilePage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/sign-in')
  }

  if (user.role !== 'athlete') {
    redirect('/dashboard')
  }

  const profile = await getProfile(user.id)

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
            <BreadcrumbPage>Securitate</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="mb-3">Securitate</h1>
        <h3>Gestionează setările tale de securitate</h3>
      </div>

      {/* Security Settings Section */}
      <Card className="mb-6">
        <CardHeader>
          <h3 className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Setări de securitate
          </h3>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-medium mb-3">Schimbă parola</h3>
            <p className="mb-4">
              Actualizează-ți parola pentru a-ți proteja contul. Vei fi deconectat de pe toate dispozitivele.
            </p>
            <PasswordChangeForm />
          </div>

          <div className="pt-6 border-t">
            <p className="font-bold mb-3 text-red-600 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Zona periculoasă
            </p>
            <p className="mb-4">
              Ștergerea contului este definitivă și ireversibilă. Toate datele vor fi eliminate permanent.
            </p>
            <DeleteAccountDialog />
          </div>
        </CardContent>
      </Card>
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
