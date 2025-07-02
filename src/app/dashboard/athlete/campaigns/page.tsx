import { getCurrentUser } from '@/lib/session'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default async function CampaignsPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/sign-in')
  }

  if (user.role !== 'athlete') {
    redirect('/dashboard')
  }

  const isApproved = user.profileStatus === 'approved'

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
          <h1 className="text-3xl font-bold">Campaniile Mele</h1>
          <p className="text-muted-foreground mt-2">
            Creează și gestionează campanii de strângere de fonduri
          </p>
        </div>

        {/* Content based on approval status */}
        {!isApproved ? (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
            <h2 className="text-lg font-semibold mb-2">Profil în curs de aprobare</h2>
            <p className="text-sm text-gray-700">
              Trebuie să ai profilul aprobat pentru a putea crea campanii de strângere de fonduri.
            </p>
            <p className="text-xs text-gray-600 mt-2">
              Completează-ți profilul și trimite-l pentru aprobare din dashboard.
            </p>
          </div>
        ) : (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
            <h2 className="text-lg font-semibold mb-2">În curând disponibil</h2>
            <p className="text-sm text-gray-700">
              Funcționalitatea de creare a campaniilor va fi disponibilă în următoarea actualizare.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}