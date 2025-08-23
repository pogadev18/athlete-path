'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Trophy, Plus, Edit2, ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTrigger } from '@/components/ui/dialog'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'
import { AchievementForm } from './achievement-form'
import { DeleteAchievementDialog } from './delete-achievement-dialog'

interface Achievement {
  id: number
  competitionName: string
  year: number
  category: string | null
  place: number | null
  additionalInfo: string | null
}

interface AchievementsClientPageProps {
  achievements: Achievement[]
  dashboardHref?: string
}

export default function AchievementsClientPage({
  achievements,
  dashboardHref = '/dashboard/athlete'
}: AchievementsClientPageProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingAchievement, setEditingAchievement] = useState<Achievement | null>(null)

  const canAddMore = achievements.length < 10
  const showDeleteWarning = achievements.length <= 2

  // Sort achievements by year (descending) and then by place
  const sortedAchievements = [...achievements].sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year
    // Handle null places
    if (a.place === null && b.place === null) return 0
    if (a.place === null) return 1
    if (b.place === null) return -1
    return a.place - b.place
  })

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
            <BreadcrumbPage>Realizările Mele</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1>Realizările mele</h1>
            <h3 className="my-3">Gestionează-ți performanțele și realizările sportive</h3>
            <p>
              Realizările tale vor fi afișate pe profilul public în ordine cronologică, de la cele mai recente la cele
              mai vechi.
            </p>
          </div>
        </div>

        {canAddMore && (
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild className="mt-8">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Adaugă realizare
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl h-[750px] m:h-auto overflow-y-auto">
              <DialogHeader>
                <h3>Adaugă o realizare</h3>
                <p>Completează informațiile despre realizarea ta sportivă</p>
              </DialogHeader>
              <AchievementForm onSuccess={() => setIsAddDialogOpen(false)} onCancel={() => setIsAddDialogOpen(false)} />
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Achievement Count Info */}
      <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm">
          <strong>Realizări:</strong> {achievements.length} din 10
          {showDeleteWarning && <span className="text-orange-600 ml-2">(minim 2 realizări necesare)</span>}
        </p>
      </div>

      {/* Achievements List */}
      {sortedAchievements.length > 0 ? (
        <div className="space-y-4">
          {sortedAchievements.map((achievement) => (
            <Card key={achievement.id}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <h3>{achievement.competitionName}</h3>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 mr-4">
                      {achievement.place === 1 && '🥇'}
                      {achievement.place === 2 && '🥈'}
                      {achievement.place === 3 && '🥉'}
                      {achievement.place && achievement.place > 3 && achievement.place <= 10 && '🏆'}
                      {achievement.place && <span className="font-semibold">Locul {achievement.place}</span>}
                    </div>
                    <Dialog
                      open={editingAchievement?.id === achievement.id}
                      onOpenChange={(open) => {
                        if (!open) setEditingAchievement(null)
                      }}
                    >
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={() => setEditingAchievement(achievement)}>
                          <Edit2 className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <h3>Editează realizarea</h3>
                          <p>Modifică informațiile despre realizarea ta sportivă</p>
                        </DialogHeader>
                        <AchievementForm
                          achievement={achievement}
                          onSuccess={() => setEditingAchievement(null)}
                          onCancel={() => setEditingAchievement(null)}
                        />
                      </DialogContent>
                    </Dialog>
                    <DeleteAchievementDialog
                      achievementId={achievement.id}
                      competitionName={achievement.competitionName}
                      totalAchievements={achievements.length}
                    />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div>
                  <div className="flex items-center gap-2">
                    <p>An:</p> <p className="font-medium">{achievement.year}</p>
                  </div>
                  {achievement.category && (
                    <div className="flex items-center gap-2">
                      <p>Categorie:</p> <p className="font-medium">{achievement.category}</p>
                    </div>
                  )}
                </div>
                {achievement.additionalInfo && <p className="mt-2">{achievement.additionalInfo}</p>}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-8 text-center">
            <Trophy className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-sm text-muted-foreground">Nu ai adăugat încă realizări sportive.</p>
          </CardContent>
        </Card>
      )}

      {/* Max Achievements Warning */}
      {!canAddMore && (
        <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
          <p className="text-sm text-orange-800">
            <strong>Limită atinsă:</strong> Ai atins numărul maxim de 10 realizări. Pentru a adăuga o realizare nouă, va
            trebui să ștergi una existentă.
          </p>
        </div>
      )}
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
