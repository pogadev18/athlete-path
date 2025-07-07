import { getCurrentUser } from '@/lib/session'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MediaUploadContainer } from './media-upload-container'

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

        {/* Media Upload and Management */}
        <MediaUploadContainer />
      </div>
    </div>
  )
}
