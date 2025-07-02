import { getCurrentUser } from '@/lib/session'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ChevronLeft, User, Calendar, Phone, Mail, MapPin, Trophy, Shield, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getProfile } from '@/data-access/profiles'
import { ProfileImageForm } from '@/app/dashboard/settings/profile/profile-image-form'
import { getProfileImageFullUrl } from '@/app/dashboard/settings/profile/profile-image'
import Image from 'next/image'
import { format } from 'date-fns'
import { ro } from 'date-fns/locale'
import { PasswordChangeForm } from './password-change-form'
import { DeleteAccountDialog } from './delete-account-dialog'

function calculateAge(dateOfBirth: Date): number {
  const today = new Date()
  const birthDate = new Date(dateOfBirth)
  let age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--
  }
  
  return age
}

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
    <div className="container py-10">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link href="/dashboard/athlete">
            <Button variant="ghost" size="sm" className="mb-4">
              <ChevronLeft className="h-4 w-4 mr-2" />
              Înapoi la Dashboard
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Profilul Meu</h1>
          <p className="text-muted-foreground mt-2">
            Gestionează informațiile și fotografia ta de profil
          </p>
        </div>

        {/* Profile Photo Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Fotografie de Profil
            </CardTitle>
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
                <p className="text-sm text-muted-foreground mb-4">
                  Încarcă o fotografie de profil pentru a-ți completa profilul. 
                  Formatul acceptat: JPG, PNG (max. 5MB)
                </p>
                <ProfileImageForm />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Informații Personale</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Nume complet</p>
                <p className="font-medium">{user.fullName || 'Nu a fost specificat'}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Sport</p>
                <p className="font-medium flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-primaryOrange" />
                  {user.sport || 'Nu a fost specificat'}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Data nașterii</p>
                <p className="font-medium flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {user.dateOfBirth ? (
                    <>
                      {format(new Date(user.dateOfBirth), 'd MMMM yyyy', { locale: ro })}
                      <span className="text-muted-foreground text-sm">
                        ({calculateAge(user.dateOfBirth)} ani)
                      </span>
                    </>
                  ) : (
                    'Nu a fost specificată'
                  )}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Oraș</p>
                <p className="font-medium flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {user.city || 'Nu a fost specificat'}, {user.country || 'România'}
                </p>
              </div>
              {user.clubAffiliation && (
                <div className="md:col-span-2">
                  <p className="text-sm text-muted-foreground">Club sportiv</p>
                  <p className="font-medium">{user.clubAffiliation}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Contact Information Section */}
        <Card>
          <CardHeader>
            <CardTitle>Informații de Contact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  {user.email}
                  {user.emailVerified && (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                      Verificat
                    </span>
                  )}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Telefon</p>
                <p className="font-medium flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  {user.phone || 'Nu a fost specificat'}
                </p>
              </div>
            </div>
            
            {/* Parent/Guardian Info for Minors */}
            {user.dateOfBirth && calculateAge(user.dateOfBirth) < 18 && (user.parentEmail || user.parentPhone) && (
              <div className="mt-6 pt-6 border-t">
                <h4 className="font-medium mb-3">Informații Părinte/Tutore</h4>
                <div className="space-y-3">
                  {user.parentEmail && (
                    <div>
                      <p className="text-sm text-muted-foreground">Email părinte</p>
                      <p className="font-medium flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        {user.parentEmail}
                      </p>
                    </div>
                  )}
                  {user.parentPhone && (
                    <div>
                      <p className="text-sm text-muted-foreground">Telefon părinte</p>
                      <p className="font-medium flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        {user.parentPhone}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Security Settings Section */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Setări de Securitate
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="font-medium mb-3">Schimbă parola</h4>
              <p className="text-sm text-muted-foreground mb-4">
                Actualizează-ți parola pentru a-ți proteja contul. Vei fi deconectat de pe toate dispozitivele.
              </p>
              <PasswordChangeForm />
            </div>
            
            <div className="pt-6 border-t">
              <h4 className="font-medium mb-3 text-red-600 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" />
                Zona periculoasă
              </h4>
              <p className="text-sm text-muted-foreground mb-4">
                Ștergerea contului este definitivă și ireversibilă. Toate datele vor fi eliminate permanent.
              </p>
              <DeleteAccountDialog />
            </div>
          </CardContent>
        </Card>

        {/* Info Note */}
        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm">
            <strong>Notă:</strong> Informațiile afișate aici provin din procesul de înregistrare. 
            În curând vei putea actualiza unele dintre aceste informații.
          </p>
        </div>
      </div>
    </div>
  )
}