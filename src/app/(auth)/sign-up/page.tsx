'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Medal, Users } from 'lucide-react'

export default function RoleSelectionPage() {
  const router = useRouter()

  return (
    <div className="container py-10 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-3">Alege cum vrei să te înregistrezi</h1>
        <p className="text-muted-foreground">
          Selectează rolul care te reprezintă pentru a continua
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
        {/* Athlete Card */}
        <Card 
          className="cursor-pointer hover:shadow-lg transition-shadow duration-200 hover:border-primary"
          onClick={() => router.push('/sign-up/athlete')}
        >
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Medal className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-xl">Sunt Sportiv</CardTitle>
            <CardDescription className="mt-2">
              Creează-ți profilul de sportiv pentru a atrage susținători și a-ți finanța visurile sportive
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <ul className="text-sm text-muted-foreground space-y-2 text-left inline-block">
              <li>• Prezintă-ți realizările sportive</li>
              <li>• Primește donații de la susținători</li>
              <li>• Lansează campanii de strângere de fonduri</li>
              <li>• Conectează-te cu fanii tăi</li>
            </ul>
          </CardContent>
        </Card>

        {/* Fan Card */}
        <Card 
          className="cursor-pointer hover:shadow-lg transition-shadow duration-200 hover:border-primary"
          onClick={() => router.push('/sign-up/fan')}
        >
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-xl">Sunt Susținător</CardTitle>
            <CardDescription className="mt-2">
              Înregistrează-te pentru a susține sportivii români și a-i ajuta să își atingă obiectivele
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <ul className="text-sm text-muted-foreground space-y-2 text-left inline-block">
              <li>• Descoperă talente sportive românești</li>
              <li>• Susține financiar sportivii preferați</li>
              <li>• Urmărește progresul campaniilor</li>
              <li>• Primește actualizări de la sportivi</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="text-center mt-8">
        <p className="text-sm text-muted-foreground">
          Ai deja un cont?{' '}
          <Link href="/sign-in" className="text-primary hover:underline">
            Conectează-te
          </Link>
        </p>
      </div>
    </div>
  )
}