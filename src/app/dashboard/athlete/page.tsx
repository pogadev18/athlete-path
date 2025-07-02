import { getCurrentUser } from '@/lib/session'
import { redirect } from 'next/navigation'
import { getProfileCompletionUseCase } from '@/use-cases/profile-completion'
import { ProfileCompletionBar } from '@/components/dashboard/profile-completion-bar'
import { DashboardSectionCard } from '@/components/dashboard/dashboard-section-card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { User, Image as ImageIcon, FileText, Trophy, Target, Users, CheckCircle, AlertCircle } from 'lucide-react'
import { sendProfileForApprovalAction } from './actions'

export default async function AthleteDashboardPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/sign-in')
  }

  if (user.role !== 'athlete') {
    redirect('/dashboard')
  }

  const completionData = await getProfileCompletionUseCase()

  const getProfileStatus = () => {
    if (completionData.profilePhoto.completed) return { type: 'complete' as const }
    return { type: 'incomplete' as const }
  }

  const getMediaStatus = () => {
    if (completionData.media.completed) return { type: 'complete' as const }
    return { type: 'count' as const, value: `${completionData.media.count} fișiere` }
  }

  const getStoryStatus = () => {
    if (completionData.story.completed) return { type: 'complete' as const }
    return { type: 'in-progress' as const, value: `${completionData.story.percentage}% completat` }
  }

  const getAchievementsStatus = () => {
    if (completionData.achievements.completed) return { type: 'complete' as const }
    return {
      type: completionData.achievements.count > 0 ? ('in-progress' as const) : ('incomplete' as const),
      value: `${completionData.achievements.count} realizări`
    }
  }

  const showApprovalButton = completionData.profileStatus === 'incomplete' && completionData.overallPercentage > 0
  const isPendingApproval = completionData.profileStatus === 'pending_approval'
  const isApproved = completionData.profileStatus === 'approved'

  return (
    <div className="container py-10">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <h2 className="mb-2">Dashboard Sportiv</h2>
          <p>Bine ai venit, {user.fullName}! Gestionează-ți profilul și campaniile.</p>
        </div>

        {/* Profile Status Alert */}
        {isPendingApproval && (
          <Alert className="mb-6 border-yellow-200 bg-yellow-50">
            <AlertCircle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800">
              <strong>Profil în curs de verificare:</strong> Profilul tău a fost trimis pentru aprobare. Vei primi un
              email când verificarea este completă (1-2 zile lucrătoare).
            </AlertDescription>
          </Alert>
        )}

        {isApproved && (
          <Alert className="mb-6 border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              <strong>Profil aprobat!</strong> Profilul tău este acum public și poți crea campanii de strângere de
              fonduri.
            </AlertDescription>
          </Alert>
        )}

        {/* Profile Completion Section */}
        {!isApproved && (
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <ProfileCompletionBar percentage={completionData.overallPercentage} />
              </div>
              {showApprovalButton && (
                <form action={sendProfileForApprovalAction}>
                  <Button type="submit" disabled={!completionData.isReadyForApproval} className="whitespace-nowrap">
                    Trimite pentru aprobare
                  </Button>
                </form>
              )}
            </div>
            {!completionData.isReadyForApproval && (
              <p className="text-sm text-muted-foreground mt-4">
                Completează toate secțiunile obligatorii pentru a putea trimite profilul spre aprobare.
              </p>
            )}
          </div>
        )}

        {/* Welcome Message for New Athletes */}
        {completionData.overallPercentage === 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
            <h2 className="text-lg font-semibold mb-2">Bine ai venit!</h2>
            <p className="text-sm">
              Contul tău a fost creat cu succes. Pentru a-ți activa profilul complet, te rugăm să:
            </p>
            <ol className="list-decimal list-inside mt-3 space-y-2 text-sm">
              <li>Verifică-ți email-ul și confirmă adresa</li>
              <li>Descarcă și completează formularele de consimțământ din email</li>
              <li>Trimite formularele semnate la contact@athletepath.pro</li>
              <li>Completează-ți profilul cu informații suplimentare</li>
            </ol>
          </div>
        )}

        {/* Dashboard Sections Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <DashboardSectionCard
            title="Profilul Meu"
            description="Administrează informațiile personale și fotografia de profil"
            href="/dashboard/athlete/profile"
            icon={User}
            status={getProfileStatus()}
          />

          <DashboardSectionCard
            title="Media"
            description="Încarcă fotografii și video pentru a-ți prezenta parcursul"
            href="/dashboard/athlete/media"
            icon={ImageIcon}
            status={getMediaStatus()}
          />

          <DashboardSectionCard
            title="Povestea Mea"
            description="Spune-ți povestea sportivă și conectează-te cu susținătorii"
            href="/dashboard/athlete/story"
            icon={FileText}
            status={getStoryStatus()}
          />

          <DashboardSectionCard
            title="Realizările Mele"
            description="Afișează-ți performanțele și realizările sportive"
            href="/dashboard/athlete/achievements"
            icon={Trophy}
            status={getAchievementsStatus()}
          />

          <DashboardSectionCard
            title="Campaniile Mele"
            description="Creează și gestionează campanii de strângere de fonduri"
            href="/dashboard/athlete/campaigns"
            icon={Target}
            status={{ type: 'count', value: '0 active' }}
            disabled={!isApproved}
          />

          <DashboardSectionCard
            title="Susținătorii Mei"
            description="Vezi cine te susține și comunică cu ei"
            href="/dashboard/athlete/supporters"
            icon={Users}
            status={{ type: 'count', value: '0 susținători' }}
          />
        </div>

        {/* Information Note */}
        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm">
            <strong>Notă:</strong> Profilul tău va fi vizibil public doar după ce va fi aprobat de echipa noastră. Acest
            proces durează de obicei 1-2 zile lucrătoare după primirea documentelor de consimțământ.
          </p>
        </div>
      </div>
    </div>
  )
}
