import { getCurrentUser } from '@/lib/session'
import { redirect } from 'next/navigation'
import { getProfileCompletionUseCase } from '@/use-cases/profile-completion'
import { ProfileCompletionBar } from '@/components/dashboard/profile-completion-bar'
import { DashboardSectionCard } from '@/components/dashboard/dashboard-section-card'
import { Alert, AlertDescription } from '@/components/ui/alert'

import {
  Shield,
  Image as ImageIcon,
  FileText,
  Trophy,
  Target,
  Users,
  CheckCircle,
  AlertCircle,
  UserCheck,
  NotebookText
} from 'lucide-react'
import { SendForApprovalButton } from './send-for-approval-button'
import { getActiveCampaignsUseCase } from '@/use-cases/campaigns'
import { EmailVerificationBanner } from './components/email-verification-banner'
import Link from 'next/link'
import GuidesClientPage from './guides/guides-client'

export default async function AthleteDashboardPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/sign-in')
  }

  if (user.role !== 'athlete') {
    redirect('/dashboard')
  }

  const completionData = await getProfileCompletionUseCase()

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
      value:
        completionData.achievements.count === 1
          ? `${completionData.achievements.count} realizare`
          : `${completionData.achievements.count} realizări`
    }
  }

  const getPersonalInfoStatus = () => {
    if (completionData.personalInfo.completed) return { type: 'complete' as const }
    return { type: 'incomplete' as const }
  }

  const isPendingApproval = completionData.profileStatus === 'pending_approval'
  const isApproved = completionData.profileStatus === 'approved'
  const isRejected = completionData.profileStatus === 'rejected'
  const isIncomplete = completionData.profileStatus === 'incomplete'
  const isEmailUnverified = completionData.profileStatus === 'email_unverified' || !user.emailVerified

  const showApprovalButton = isIncomplete || (isRejected && completionData.overallPercentage > 0)

  const numberOfActiveCampaigns = await getActiveCampaignsUseCase()

  const emailOrName = user.firstName ?? user.email

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="mb-3">Dashboard sportiv</h1>
        <h3>Bine ai venit, {emailOrName}! Gestionează-ți profilul și campaniile.</h3>
      </div>

      {/* Email Verification Alert */}
      {isEmailUnverified && <EmailVerificationBanner />}

      {/* Profile Status Alert */}
      {!isEmailUnverified && isPendingApproval && (
        <Alert className="mb-6 border-primaryOrange bg-orange-50">
          <AlertCircle className="h-4 w-4 text-yellow-600" />
          <AlertDescription>
            <strong>Profil în curs de verificare:</strong> Profilul tău a fost trimis pentru aprobare. Vei primi un
            email când verificarea este completă (1-2 zile lucrătoare).
          </AlertDescription>
        </Alert>
      )}

      {!isEmailUnverified && isRejected && (
        <Alert className="mb-6 border-primaryOrange bg-orange-50">
          <AlertCircle className="h-4 w-4 text-yellow-600" />
          <AlertDescription>
            <strong>Profilul neaprobat:</strong> Profilul tău nu a fost aprobat. Te rugăm să verifici adresa de e-mail
            pentru mai multe detalii și să urmezi pașii indicați pentru a remedia situația.
          </AlertDescription>
        </Alert>
      )}

      {!isEmailUnverified && isApproved && (
        <Alert className="mb-6 border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription>
            <strong>Profil aprobat!</strong> Profilul tău este acum public și poți crea campanii de strângere de
            fonduri. Vezi profilul public{' '}
            <strong>
              <Link href={`/athletes/${user.id}`}>aici</Link>.
            </strong>
          </AlertDescription>
        </Alert>
      )}

      {/* Pending Changes Alert */}
      {!isEmailUnverified && user.hasPendingChanges && (
        <Alert className="mb-6 border-yellow-200 bg-yellow-50">
          <AlertCircle className="h-4 w-4 text-yellow-600" />
          <AlertDescription className="text-yellow-800">
            <strong>Modificări în așteptare:</strong> Ai modificări care sunt în așteptarea aprobării administratorului.
            {user.lastChangeDate && (
              <span className="block text-sm mt-1">
                Ultima modificare:{' '}
                {new Date(user.lastChangeDate).toLocaleDateString('ro-RO', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            )}
          </AlertDescription>
        </Alert>
      )}

      {!isEmailUnverified && !isApproved && <GuidesClientPage />}

      {/* Profile Completion Section */}
      {!isEmailUnverified && !isApproved && (
        <div className="bg-white rounded-md shadow-sm border p-6 mb-8">
          <div className="flex flex-col m:flex-row m:items-center m:justify-between gap-4">
            <div className="flex-1">
              <ProfileCompletionBar percentage={completionData.overallPercentage} />
            </div>
            {showApprovalButton && <SendForApprovalButton isDisabled={!completionData.isReadyForApproval} />}
          </div>
          {!completionData.isReadyForApproval && (
            <p className="mt-4 text-sm font-bold">
              Completează toate secțiunile obligatorii pentru a putea trimite profilul spre aprobare.
            </p>
          )}
        </div>
      )}

      {/* Welcome Message for New Athletes */}
      {!isEmailUnverified && completionData.overallPercentage === 0 && (
        <div className="bg-orange-50 border border-primaryOrange rounded-lg p-6 mb-8">
          <h3 className="mb-2">Ne bucurăm că ești aici.</h3>
          <p className="text-lg">
            Contul tău a fost creat cu succes! Pentru a-ți activa complet profilul și pentru a începe cu dreptul, intră
            în secțiunea{' '}
            <Link href="/dashboard/athlete/guides" className="text-primaryOrange underline font-bold">
              Ghiduri
            </Link>{' '}
            și urmărește videoclipul care te va îndruma pas cu pas.
          </p>
        </div>
      )}

      {/* Information Note */}
      {!isEmailUnverified && !isApproved && (
        <div className="my-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p>
            <strong>Notă:</strong> Profilul tău va fi vizibil public doar după ce va fi aprobat de echipa noastră. Acest
            proces durează de obicei 1-2 zile lucrătoare după primirea documentelor de consimțământ.
          </p>
        </div>
      )}

      {/* Dashboard Sections Grid */}
      {!isEmailUnverified && (
        <div className="grid m:grid-cols-2 l:grid-cols-3 gap-6">
          <DashboardSectionCard
            title="Informații personale"
            description="Completează informațiile personale, sportive și de contact"
            href="/dashboard/athlete/personal-info"
            icon={UserCheck}
            status={getPersonalInfoStatus()}
            mandatory={true}
            hasPendingChanges={user.hasPendingChanges}
          />

          <DashboardSectionCard
            title="Media"
            description="Încarcă fotografii și video pentru a-ți prezenta parcursul"
            href="/dashboard/athlete/media"
            icon={ImageIcon}
            status={getMediaStatus()}
            mandatory={true}
          />

          <DashboardSectionCard
            title="Povestea mea"
            description="Spune-ți povestea sportivă și conectează-te cu susținătorii"
            href="/dashboard/athlete/story"
            icon={FileText}
            status={getStoryStatus()}
            mandatory={true}
          />

          <DashboardSectionCard
            title="Realizările mele"
            description="Afișează-ți performanțele și realizările sportive"
            href="/dashboard/athlete/achievements"
            icon={Trophy}
            status={getAchievementsStatus()}
            mandatory={true}
          />

          <DashboardSectionCard
            title="Campaniile mele"
            description="Creează și gestionează campanii de strângere de fonduri"
            href="/dashboard/athlete/campaigns"
            icon={Target}
            status={{ type: 'count', value: `${numberOfActiveCampaigns.length === 0 ? '0 active' : '1 activă'}` }}
            disabled={!isApproved}
          />

          <DashboardSectionCard
            title="Susținătorii mei"
            description="Vezi cine te susține și evoluția comunității"
            href="/dashboard/athlete/supporters"
            icon={Users}
            status={{ type: 'empty' }}
          />

          <DashboardSectionCard
            title="Ghiduri"
            description="Tot ce trebuie să știi pentru un profil complet și o prezență cât mai puternică pe Athlete Path"
            href="/dashboard/athlete/guides"
            icon={NotebookText}
            status={{ type: 'empty' }}
          />

          <DashboardSectionCard
            title="Securitate"
            description="Administrează setările tale de securitate"
            href="/dashboard/athlete/security"
            icon={Shield}
            status={{ type: 'empty' }}
            mandatory={false}
          />
        </div>
      )}
    </div>
  )
}
