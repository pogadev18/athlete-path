import { getCurrentUser } from '@/lib/session'
import { redirect } from 'next/navigation'
import { getStoryAnswersByUserId, getStoryCompletionStats } from '@/data-access/story'
import { 
  Breadcrumb, 
  BreadcrumbItem, 
  BreadcrumbLink, 
  BreadcrumbList, 
  BreadcrumbPage, 
  BreadcrumbSeparator 
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { StoryBuilder } from './components/story-builder'

export default async function StoryPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/sign-in')
  }

  if (user.role !== 'athlete') {
    redirect('/dashboard')
  }

  // Get existing answers and completion stats
  const [existingAnswers, completionStats] = await Promise.all([
    getStoryAnswersByUserId(user.id),
    getStoryCompletionStats(user.id)
  ])

  return (
    <div className="container py-6">
      <div className="max-w-4xl mx-auto">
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
              <BreadcrumbPage>Povestea Mea</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Back Button */}
        <div className="mb-6">
          <Button variant="ghost" asChild>
            <Link href="/dashboard/athlete">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Înapoi la Dashboard
            </Link>
          </Button>
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Povestea ta</h1>
          <p className="text-muted-foreground">
            Construiește-ți narațiunea sportivă și conectează-te cu susținătorii prin răspunsuri autentice
          </p>
        </div>

        {/* Story Builder Component */}
        <StoryBuilder 
          initialAnswers={existingAnswers} 
          completionStats={completionStats} 
        />
      </div>
    </div>
  )
}
