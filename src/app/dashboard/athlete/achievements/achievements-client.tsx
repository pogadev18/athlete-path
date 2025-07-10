"use client";

import { useState } from "react";
import Link from "next/link";
import { Trophy, Plus, Edit2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from "@/components/ui/breadcrumb";
import { AchievementForm } from "./achievement-form";
import { DeleteAchievementDialog } from "./delete-achievement-dialog";

interface Achievement {
  id: number;
  competitionName: string;
  year: number;
  category: string | null;
  place: number | null;
  additionalInfo: string | null;
}

interface AchievementsClientPageProps {
  achievements: Achievement[];
}

export default function AchievementsClientPage({
  achievements,
}: AchievementsClientPageProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingAchievement, setEditingAchievement] = useState<Achievement | null>(
    null
  );

  const canAddMore = achievements.length < 10;
  const showDeleteWarning = achievements.length <= 2;

  // Sort achievements by year (descending) and then by place
  const sortedAchievements = [...achievements].sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    // Handle null places
    if (a.place === null && b.place === null) return 0;
    if (a.place === null) return 1;
    if (b.place === null) return -1;
    return a.place - b.place;
  });

  return (
    <div className="container py-10">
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
              <BreadcrumbPage>Realizările Mele</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Realizările Mele</h1>
              <p className="text-muted-foreground mt-2">
                Gestionează-ți performanțele și realizările sportive
              </p>
            </div>
            {canAddMore && (
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Adaugă Realizare
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Adaugă Realizare Nouă</DialogTitle>
                    <DialogDescription>
                      Completează informațiile despre realizarea ta sportivă
                    </DialogDescription>
                  </DialogHeader>
                  <AchievementForm
                    onSuccess={() => setIsAddDialogOpen(false)}
                    onCancel={() => setIsAddDialogOpen(false)}
                  />
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>

        {/* Achievement Count Info */}
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm">
            <strong>Realizări:</strong> {achievements.length} din maxim 10
            {showDeleteWarning && (
              <span className="text-orange-600 ml-2">
                (minim 2 realizări necesare)
              </span>
            )}
          </p>
        </div>

        {/* Achievements List */}
        {sortedAchievements.length > 0 ? (
          <div className="space-y-4">
            {sortedAchievements.map((achievement) => (
              <Card key={achievement.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg">
                      {achievement.competitionName}
                    </CardTitle>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-2 mr-4">
                        {achievement.place === 1 && "🥇"}
                        {achievement.place === 2 && "🥈"}
                        {achievement.place === 3 && "🥉"}
                        {achievement.place && achievement.place > 3 && achievement.place <= 10 && "🏆"}
                        {achievement.place && (
                          <span className="font-semibold">
                            Locul {achievement.place}
                          </span>
                        )}
                      </div>
                      <Dialog
                        open={editingAchievement?.id === achievement.id}
                        onOpenChange={(open) => {
                          if (!open) setEditingAchievement(null);
                        }}
                      >
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setEditingAchievement(achievement)}
                          >
                            <Edit2 className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Editează Realizarea</DialogTitle>
                            <DialogDescription>
                              Modifică informațiile despre realizarea ta sportivă
                            </DialogDescription>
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
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">An:</span>{" "}
                      <span className="font-medium">{achievement.year}</span>
                    </div>
                    {achievement.category && (
                      <div>
                        <span className="text-muted-foreground">Categorie:</span>{" "}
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

        {/* Max Achievements Warning */}
        {!canAddMore && (
          <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg">
            <p className="text-sm text-orange-800">
              <strong>Limită atinsă:</strong> Ai atins numărul maxim de 10
              realizări. Pentru a adăuga o realizare nouă, va trebui să ștergi
              una existentă.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}