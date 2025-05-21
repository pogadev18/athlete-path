'use client'

import React, { useState } from 'react'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Users, Calendar, ChevronDown, ChevronUp, Award, Star } from 'lucide-react'
import Image from 'next/image'
import { env } from '@/env'
import { useParams } from 'next/navigation'
import { getAthleteById } from '@/util/athletes'

// Unified achievement type to handle any sport
export type Achievement = {
  id: string
  title: string
  date: string // Format: "Month Year"
  place: string // "LOCUL I", "LOCUL II", etc.
  category?: string
  type: string // General type: "singles", "doubles", "tournament", "competition", etc.
  isSpecial?: boolean // For highlighting special achievements
  isTeam?: boolean // For team-based achievements
}

export type AthleteSportInfo = {
  type: string // "tennis", "kickboxing", "swimming", etc.
  rankingCategories?: Array<{
    name: string
    value: number | string
    label?: string // Optional label to display instead of "Clasament"
  }>
  achievementTypes?: Array<{
    id: string
    name: string
    icon?: React.ReactNode
  }>
  hasIndividualPlayers?: boolean // For team sports or pairs, to enable filtering
  players?: Array<{
    id: string
    name: string
    rankings?: Array<{
      category: string
      value: number | string
    }>
  }>
}

// Helper function to convert Romanian month names to numbers
const getMonthNumber = (monthName: string): number => {
  const months: { [key: string]: number } = {
    ianuarie: 1,
    februarie: 2,
    martie: 3,
    aprilie: 4,
    mai: 5,
    iunie: 6,
    iulie: 7,
    august: 8,
    septembrie: 9,
    octombrie: 10,
    noiembrie: 11,
    decembrie: 12
  }

  return months[monthName.toLowerCase()] || 0
}

// Helper function to sort achievements by date (most recent first)
const sortAchievementsByDate = (achievements: Achievement[]): Achievement[] => {
  return [...achievements].sort((a, b) => {
    const [aMonth, aYear] = a.date.split(' ')
    const [bMonth, bYear] = b.date.split(' ')

    const aYearNum = parseInt(aYear)
    const bYearNum = parseInt(bYear)

    // Compare years first
    if (aYearNum !== bYearNum) {
      return bYearNum - aYearNum // Most recent year first
    }

    // If same year, compare months
    const aMonthNum = getMonthNumber(aMonth)
    const bMonthNum = getMonthNumber(bMonth)
    return bMonthNum - aMonthNum // Most recent month first
  })
}

// Group achievements by year for timeline display
const groupAchievementsByYear = (achievements: Achievement[]): { [key: string]: Achievement[] } => {
  const grouped: { [key: string]: Achievement[] } = {}

  achievements.forEach((achievement) => {
    const year = achievement.date.split(' ')[0]
    if (!grouped[year]) {
      grouped[year] = []
    }
    grouped[year].push(achievement)
  })

  // Sort each year's achievements by month (most recent first)
  Object.keys(grouped).forEach((year) => {
    grouped[year] = sortAchievementsByDate(grouped[year])
  })

  return grouped
}

// Ranking card component - works for any sport
const RankingCard = ({ title, value, icon }: { title: string; value: number | string; icon?: React.ReactNode }) => (
  <div className="bg-white rounded-md shadow-sm p-4 border border-gray-100">
    <div className="flex items-center mb-3">
      {icon || (
        <Image
          src={`${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/svg/illustrations/trophy.svg`}
          width={40}
          height={40}
          alt="trophy"
        />
      )}
      <p className="font-bold ml-2">{title}</p>
    </div>
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <Badge variant="outline" className="font-semibold">
          {typeof value === 'number' ? `Locul ${value}` : value}
        </Badge>
      </div>
    </div>
  </div>
)

// Achievement card component - works for any achievement type
const AchievementCard = ({ achievement }: { achievement: Achievement }) => {
  // Extract year from date string for badge color
  const year = achievement.date.split(' ')[1]
  const recentYear = parseInt(year) >= 2024

  // Determine badge color based on place
  const getBadgeColor = (place: string) => {
    if (place.toLowerCase().includes('locul i') || place.toLowerCase().includes('locul 1')) {
      return 'bg-yellow-500'
    } else if (place.toLowerCase().includes('locul ii') || place.toLowerCase().includes('locul 2')) {
      return 'bg-blue-500'
    } else if (place.toLowerCase().includes('locul iii') || place.toLowerCase().includes('locul 3')) {
      return 'bg-green-500'
    } else {
      return 'bg-gray-500'
    }
  }

  return (
    <div className="bg-white rounded-md shadow-sm p-4 border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="font-bold">{achievement.title}</p>
          <div className="flex items-center mt-1 text-sm">
            <Calendar className="w-4 h-4 mr-1" />
            <span>{achievement.date}</span>
          </div>
          {achievement.category && (
            <div className="flex items-center mt-2 text-sm">
              <span className="mr-1">Categorie:</span>
              <span>{achievement.category}</span>
            </div>
          )}
        </div>
        <div className="flex flex-col items-end">
          <Badge className={`${getBadgeColor(achievement.place)} text-white`}>{achievement.place}</Badge>
          {achievement.isTeam && (
            <span className="mt-2 flex items-center text-xs">
              <Users className="w-3 h-3 mr-1" />
              Echipă
            </span>
          )}
          {achievement.isSpecial && (
            <span className="mt-2 flex items-center text-xs">
              <Star className="w-3 h-3 mr-1" />
              Special
            </span>
          )}
          {recentYear && (
            <Badge variant="outline" className="mt-2 text-xs">
              Recent
            </Badge>
          )}
        </div>
      </div>
    </div>
  )
}

// Timeline year component
const TimelineYear = ({ year, achievements, type }: { year: string; achievements: Achievement[]; type: string }) => {
  console.log('year', year)
  const [isExpanded, setIsExpanded] = useState(parseInt(year) >= 2024)
  const toggleExpand = () => setIsExpanded(!isExpanded)

  return (
    <div className="mb-8">
      <div className="flex items-center cursor-pointer" onClick={toggleExpand}>
        <div className="w-12 h-12 rounded-full bg-primaryOrange flex items-center justify-center text-white font-bold">
          {year}
        </div>
        <div className="ml-4 flex-1 border-b border-gray-200 pb-2">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-lg">{year}</h4>
            <button className="text-gray-500 hover:text-primaryOrange">
              {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="ml-6 pl-6 border-l-2 border-primaryOrange mt-2 space-y-4">
          {achievements.map((achievement, index) => (
            <div key={`${type}-${year}-${index}`} className="relative">
              <div className="absolute -left-8 top-5 w-3 h-3 rounded-full bg-primaryOrange"></div>
              <div className="ml-2">
                <AchievementCard achievement={achievement} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

interface AchievementsTabContentProps {
  athleteId?: string // Optional - can be overridden or will use URL params
}

export const AchievementsTabContent: React.FC<AchievementsTabContentProps> = ({ athleteId }) => {
  const params = useParams<{ athleteId: string }>()
  const id = athleteId || params.athleteId

  const athlete = getAthleteById(id)

  if (!athlete || !athlete.achievements) {
    return (
      <div className="p-6 text-center">
        <p>Nu există realizări disponibile pentru acest atlet.</p>
      </div>
    )
  }

  const sportInfo = athlete.sportInfo || {
    type: athlete.sport.toLowerCase(),
    achievementTypes: [{ id: 'all', name: 'Toate realizările' }]
  }

  const [activePlayer, setActivePlayer] = useState<string>('all')
  const [activeType, setActiveType] = useState<string>('all')

  // Filter achievements based on selected player and type
  const getFilteredAchievements = () => {
    let filtered = [...athlete.achievements]

    // Filter by player if applicable
    if (sportInfo.hasIndividualPlayers && activePlayer !== 'all') {
      // @ts-ignore
      filtered = filtered.filter((achievement) => achievement.playerId === activePlayer)
    }

    // Filter by type if applicable
    if (activeType !== 'all') {
      filtered = filtered.filter((achievement) => achievement.type === activeType)
    }

    return sortAchievementsByDate(filtered)
  }

  const filteredAchievements = getFilteredAchievements()
  const achievementsByYear = groupAchievementsByYear(filteredAchievements)
  const years = Object.keys(achievementsByYear).sort((a, b) => parseInt(b) - parseInt(a))

  // Determine if we need player selectors
  const showPlayerSelector = sportInfo.hasIndividualPlayers && sportInfo.players && sportInfo.players.length > 0

  // Determine if we need type filters
  const showTypeFilters = sportInfo.achievementTypes && sportInfo.achievementTypes.length > 1

  return (
    <div className="space-y-8">
      <h3>Realizări sportive</h3>
      {/* Rankings cards */}
      {sportInfo.rankingCategories && sportInfo.rankingCategories.length > 0 && (
        <div className="flex flex-col md:flex-row gap-4">
          {sportInfo.rankingCategories.map((ranking, index) => (
            <div className="flex-1" key={index}>
              <RankingCard
                title={ranking.label || `Clasament ${ranking.name}`}
                value={ranking.value}
                icon={
                  <Image
                    src={`${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/svg/illustrations/${sportInfo.type.toLowerCase()}.svg`}
                    width={40}
                    height={40}
                    alt={sportInfo.type}
                    onError={(e) => {
                      // Fallback to trophy if sport-specific icon not found
                      ;(e.target as HTMLImageElement).src =
                        `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/svg/illustrations/trophy.svg`
                    }}
                  />
                }
              />
            </div>
          ))}
        </div>
      )}

      {/* Player selector tabs - only for team sports or paired athletes */}
      {showPlayerSelector && (
        <Tabs defaultValue="all" className="w-full" onValueChange={(value) => setActivePlayer(value)}>
          <TabsList className="w-full justify-start border-b rounded-none bg-transparent h-auto p-0">
            <TabsTrigger
              value="all"
              className="text-md py-3 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primaryOrange rounded-none"
            >
              {sportInfo.players && sportInfo.players.length > 1 ? 'Toți' : sportInfo.players?.[0]?.name}
            </TabsTrigger>

            {sportInfo.players &&
              sportInfo.players.length > 1 &&
              sportInfo.players.map((player) => (
                <TabsTrigger
                  key={player.id}
                  value={player.id}
                  className="text-md py-3 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primaryOrange rounded-none"
                >
                  {player.name}
                </TabsTrigger>
              ))}
          </TabsList>
        </Tabs>
      )}

      {/* Achievement type filters */}
      {showTypeFilters && (
        <Tabs defaultValue="all" className="w-full" onValueChange={(value) => setActiveType(value)}>
          <TabsList className="w-full justify-start border-b rounded-none bg-transparent h-auto p-0">
            <TabsTrigger
              value="all"
              className="text-md py-3 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primaryOrange rounded-none"
            >
              Toate
            </TabsTrigger>

            {sportInfo.achievementTypes.map(
              (type) =>
                type.id !== 'all' && (
                  <TabsTrigger
                    key={type.id}
                    value={type.id}
                    className="text-md py-3 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primaryOrange rounded-none"
                  >
                    {/* {type.icon && <span className="mr-2">{type.icon}</span>} */}
                    {type.name}
                  </TabsTrigger>
                )
            )}
          </TabsList>
        </Tabs>
      )}

      {/* Timeline section */}
      <div className="space-y-12">
        {years.length > 0 ? (
          years.map((year) => (
            <TimelineYear
              key={`achievements-${year}`}
              year={year}
              achievements={achievementsByYear[year]}
              type={activeType}
            />
          ))
        ) : (
          <p className="text-center italic text-gray-500">
            Nu există realizări care să corespundă filtrelor selectate.
          </p>
        )}
      </div>
    </div>
  )
}
