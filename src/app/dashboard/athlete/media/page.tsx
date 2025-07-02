import { getCurrentUser } from '@/lib/session'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default async function MediaPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/sign-in')
  }

  if (user.role !== 'athlete') {
    redirect('/dashboard')
  }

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
          <h1 className="text-3xl font-bold">Media</h1>
          <p className="text-muted-foreground mt-2">
            Încarcă fotografii și video pentru a-ți prezenta parcursul sportiv
          </p>
        </div>

        {/* Coming Soon Notice */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
          <h2 className="text-lg font-semibold mb-2">În curând disponibil</h2>
          <p className="text-sm text-gray-700">
            Funcționalitatea de încărcare media va fi disponibilă în următoarea actualizare.
          </p>
          <p className="text-xs text-gray-600 mt-2">
            Vei putea încărca până la 3 fotografii și 1 video de maximum 60 de secunde.
          </p>
        </div>
      </div>
    </div>
  )
}