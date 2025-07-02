import { getCurrentUser } from '@/lib/session'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ChevronLeft, Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getAthleteAchievements } from '@/data-access/achievements'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default async function AchievementsPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/sign-in')
  }

  if (user.role !== 'athlete') {
    redirect('/dashboard')
  }

  const achievements = await getAthleteAchievements(user.id)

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
          <h1 className="text-3xl font-bold">Realizările Mele</h1>
          <p className="text-muted-foreground mt-2">
            Gestionează-ți performanțele și realizările sportive
          </p>
        </div>

        {/* Achievements List */}
        {achievements.length > 0 ? (
          <div className="space-y-4">
            {achievements.map((achievement, index) => (
              <Card key={achievement.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg">
                      {achievement.competitionName}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <Trophy className="h-5 w-5 text-primaryOrange" />
                      <span className="font-semibold">Locul {achievement.place}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">An:</span>{' '}
                      <span className="font-medium">{achievement.year}</span>
                    </div>
                    {achievement.category && (
                      <div>
                        <span className="text-muted-foreground">Categorie:</span>{' '}
                        <span className="font-medium">{achievement.category}</span>
                      </div>
                    )}
                  </div>
                  {achievement.additionalInfo && (
                    <p className="text-sm text-muted-foreground mt-2">
                      {achievement.additionalInfo}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-8 text-center">
              <Trophy className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-sm text-muted-foreground">
                Nu ai adăugat încă realizări sportive.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Info Note */}
        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm">
            <strong>Notă:</strong> Realizările adăugate la înregistrare sunt afișate aici. 
            În curând vei putea adăuga și edita realizări suplimentare.
          </p>
        </div>
      </div>
    </div>
  )
}