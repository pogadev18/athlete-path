'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ChevronDown, ChevronUp, Trophy, Medal, Award } from 'lucide-react'
import type { AthleteAchievement } from '@/db/schema'

interface AthleteAchievementsProps {
  achievements: AthleteAchievement[]
}

export function AthleteAchievements({ achievements }: AthleteAchievementsProps) {
  const [expandedYears, setExpandedYears] = useState<number[]>([])

  const toggleYear = (year: number) => {
    setExpandedYears(prev => 
      prev.includes(year) 
        ? prev.filter(y => y !== year)
        : [...prev, year]
    )
  }

  // Group achievements by year (newest first)
  const achievementsByYear = achievements.reduce((acc, achievement) => {
    const year = achievement.year
    if (!acc[year]) {
      acc[year] = []
    }
    acc[year].push(achievement)
    return acc
  }, {} as Record<number, AthleteAchievement[]>)

  // Sort years in descending order
  const sortedYears = Object.keys(achievementsByYear)
    .map(Number)
    .sort((a, b) => b - a)

  const getPlaceBadge = (place: number | null) => {
    if (!place) return null
    
    let variant: 'default' | 'secondary' | 'destructive' | 'outline' = 'default'
    let icon = <Award className="h-3 w-3" />
    
    switch (place) {
      case 1:
        variant = 'default'
        icon = <Trophy className="h-3 w-3 text-yellow-600" />
        break
      case 2:
        variant = 'secondary'
        icon = <Medal className="h-3 w-3 text-gray-600" />
        break
      case 3:
        variant = 'outline'
        icon = <Medal className="h-3 w-3 text-amber-600" />
        break
      default:
        variant = 'outline'
        icon = <Award className="h-3 w-3" />
    }

    return (
      <Badge variant={variant} className="flex items-center gap-1">
        {icon}
        Locul {place}
      </Badge>
    )
  }

  if (achievements.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <Award className="h-12 w-12 mx-auto mb-3 text-gray-300" />
        <p>Nu există realizări înregistrate.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold mb-2">Realizări sportive</h2>
        <p className="text-gray-600">
          Parcursul competițional și rezultatele obținute
        </p>
      </div>

      {sortedYears.map((year) => {
        const yearAchievements = achievementsByYear[year]
        const isExpanded = expandedYears.includes(year)

        return (
          <Card key={year} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-primaryOrange text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
                    {year}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{year}</CardTitle>
                    <p className="text-sm text-gray-600">
                      {yearAchievements.length} realizare{yearAchievements.length !== 1 ? 'i' : ''}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {yearAchievements.length} rezultat{yearAchievements.length !== 1 ? 'e' : ''}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleYear(year)}
                    className="h-8 w-8 p-0"
                  >
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            </CardHeader>

            {isExpanded && (
              <CardContent className="pt-0">
                <div className="space-y-3">
                  {yearAchievements
                    .sort((a, b) => (a.place || 999) - (b.place || 999)) // Sort by place (better places first)
                    .map((achievement) => (
                      <div 
                        key={achievement.id} 
                        className="flex items-start justify-between p-3 rounded-lg border-l-4 border-primaryOrange bg-orange-50"
                      >
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-1">
                            {achievement.competitionName}
                          </h4>
                          <div className="flex items-center gap-2 mb-2">
                            {getPlaceBadge(achievement.place)}
                            {achievement.category && (
                              <Badge variant="outline" className="text-xs">
                                {achievement.category}
                              </Badge>
                            )}
                          </div>
                          {achievement.additionalInfo && (
                            <p className="text-sm text-gray-600 mt-2">
                              {achievement.additionalInfo}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            )}
          </Card>
        )
      })}

      <div className="text-center text-sm text-gray-500 mt-6">
        <p>
          Total: {achievements.length} realizare{achievements.length !== 1 ? 'i' : ''} sportive
        </p>
      </div>
    </div>
  )
}