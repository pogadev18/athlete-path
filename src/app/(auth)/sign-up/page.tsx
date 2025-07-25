'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Medal, Users } from 'lucide-react'

export default function RoleSelectionPage() {
  const router = useRouter()

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      <div className="text-center mb-10">
        <h1 className="mb-3">Creează cont</h1>
        <h3>Selectează rolul care te reprezintă pentru a continua</h3>
      </div>

      <div className="grid m:grid-cols-2 gap-6 mx-auto">
        {/* Athlete Card */}
        <Card
          className="cursor-pointer hover:shadow-lg transition-shadow duration-200 hover:border-primaryOrange"
          onClick={() => router.push('/sign-up/athlete/create-account')}
        >
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Medal className="w-8 h-8 text-primary" />
            </div>
            <h3>Sunt sportiv</h3>
            <p className="mt-2">
              Creează-ți profilul de sportiv pentru a atrage susținători și a-ți finanța visurile sportive
            </p>
          </CardHeader>
          <CardContent className="text-center">
            <ul className="space-y-2 text-left inline-block">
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
            <h3>Sunt susținător</h3>
            <p className="mt-2">
              Înregistrează-te pentru a susține sportivii români și a-i ajuta să își atingă obiectivele
            </p>
          </CardHeader>
          <CardContent className="text-center">
            <ul className="space-y-2 text-left inline-block">
              <li>• Descoperă talente sportive românești</li>
              <li>• Susține financiar sportivii preferați</li>
              <li>• Urmărește progresul campaniilor</li>
              <li>• Primește actualizări de la sportivi</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="text-center mt-8">
        <p>
          Ai deja un cont?{' '}
          <Link href="/sign-in" className="text-primaryOrange hover:underline">
            Conectează-te
          </Link>
        </p>
      </div>
    </div>
  )
}
