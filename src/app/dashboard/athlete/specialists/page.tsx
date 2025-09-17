import { getCurrentUser } from '@/lib/session'
import { redirect } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getActivePartners } from '@/lib/specialists'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { getProfileCompletionUseCase } from '@/use-cases/profile-completion'

export default async function AthleteSpecialistsPage() {
  const user = await getCurrentUser()
  if (!user) redirect('/sign-in')
  if (user.role !== 'athlete') redirect('/dashboard')

  const partners = getActivePartners()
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
            <BreadcrumbPage>Specialiști</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-8">
        <h1 className="mb-3">Specialiști parteneri</h1>
        <h3>
          Specialiștii de mai jos sunt disponibili pentru campaniile tale. Îi poți adăuga direct în procesul de creare a
          campaniei, unde costurile aferente ședințelor vor fi incluse automat în buget.
        </h3>
      </div>

      <div className="grid gap-6 m:grid-cols-2">
        {partners.map((p) => {
          const priceEUR = (p.amountCents / 100).toFixed(0)
          return (
            <Card key={p.id} className="overflow-hidden">
              <CardHeader className="items-center text-center space-y-2">
                <div className="relative h-24 w-24 rounded-full overflow-hidden">
                  <Image src={p.imageUrl} alt={p.name} fill className="object-cover" />
                </div>
                <CardTitle className="text-lg">{p.displayName}</CardTitle>
                {p.label && (
                  <div>
                    <Badge variant="outline" className="text-[10px] border-primaryOrange text-primaryOrange">
                      {p.label}
                    </Badge>
                  </div>
                )}
                <div>
                  <Badge variant="outline" className="font-bold text-primaryOrange border-primaryOrange">
                    {priceEUR} EUR / ședință
                  </Badge>
                </div>
                <div className="text-sm text-gray-600">{p.costTitle}</div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700">{p.description}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>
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
