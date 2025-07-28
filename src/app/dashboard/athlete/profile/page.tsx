import { getCurrentUser } from '@/lib/session'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Shield, AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { getProfile } from '@/data-access/profiles'
import { ProfileImageForm } from '@/app/dashboard/settings/profile/profile-image-form'
import { getProfileImageFullUrl } from '@/app/dashboard/settings/profile/profile-image'
import Image from 'next/image'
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

export default async function ProfilePage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/sign-in')
  }

  if (user.role !== 'athlete') {
    redirect('/dashboard')
  }

  const profile = await getProfile(user.id)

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
            <BreadcrumbPage>Profilul Meu</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="mb-3">Profilul meu</h1>
        <h3>Gestionează informațiile și fotografia ta de profil</h3>
      </div>

      {/* Profile Photo Section */}
      <Card className="mb-6">
        <CardHeader>
          <h3>Fotografie de profil</h3>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row sm:items-center gap-6">
            <div className="relative">
              <Image
                src={profile ? getProfileImageFullUrl(profile) : '/profile.png'}
                width={150}
                height={150}
                className="rounded-full object-cover border-4 border-gray-100"
                alt="Profile image"
              />
            </div>
            <div className="flex-1">
              <p className="mb-2">
                Încarcă o fotografie de profil pentru a-ți completa profilul. Formatul acceptat: JPG, PNG (max. 5MB)
              </p>
              <ProfileImageForm />
            </div>
          </div>
        </CardContent>
      </Card>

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
    </div>
  )
}
