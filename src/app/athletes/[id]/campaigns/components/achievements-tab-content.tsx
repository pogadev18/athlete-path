'use client'

import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Users, Calendar, ChevronDown, ChevronUp } from 'lucide-react'
import Image from 'next/image'
import { env } from '@/env'

type TournamentResult = {
  tournamentName: string
  date: string
  place: string
  category: string
  isDouble?: boolean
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

// Helper function to sort tournament results by date (most recent first)
const sortTournamentsByDate = (tournaments: TournamentResult[]): TournamentResult[] => {
  return [...tournaments].sort((a, b) => {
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

// Group tournaments by year for timeline display
const groupTournamentsByYear = (tournaments: TournamentResult[]): { [key: string]: TournamentResult[] } => {
  const grouped: { [key: string]: TournamentResult[] } = {}

  tournaments.forEach((tournament) => {
    const year = tournament.date.split(' ')[1]
    if (!grouped[year]) {
      grouped[year] = []
    }
    grouped[year].push(tournament)
  })

  // Sort each year's tournaments by month (most recent first)
  Object.keys(grouped).forEach((year) => {
    grouped[year] = sortTournamentsByDate(grouped[year])
  })

  return grouped
}

// Separate component for player rankings
const PlayerRankings = ({ player, rank18, rankSenior }: { player: string; rank18: number; rankSenior: number }) => (
  <div className="bg-white rounded-md shadow-sm p-4 border border-gray-100">
    <div className="flex items-center mb-3">
      <Image
        src={`${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/svg/illustrations/tennis_player.svg`}
        width={40}
        height={40}
        alt="tennis player"
      />
      <p className="font-bold ml-2">{player}</p>
    </div>
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <span>Clasament U18:</span>
        <Badge variant="outline" className="font-semibold">
          Locul {rank18}
        </Badge>
      </div>
      <div className="flex items-center justify-between">
        <span>Clasament seniori:</span>
        <Badge variant="outline" className="font-semibold">
          Locul {rankSenior}
        </Badge>
      </div>
    </div>
  </div>
)

// Tournament result card component - redesigned for timeline
const TournamentCard = ({ result }: { result: TournamentResult }) => {
  // Extract year from date string for badge color
  const year = result.date.split(' ')[1]
  const recentYear = parseInt(year) >= 2024

  return (
    <div className="bg-white rounded-md shadow-sm p-4 border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="font-bold">{result.tournamentName}</p>
          <div className="flex items-center mt-1 text-sm">
            <Calendar className="w-4 h-4 mr-1" />
            <span>{result.date}</span>
          </div>
          <div className="flex items-center mt-2 text-sm">
            <span className="mr-1">Categorie:</span>
            <span>{result.category}</span>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <Badge
            className={`${
              result.place.includes('I')
                ? 'bg-yellow-500'
                : result.place.includes('II')
                  ? 'bg-blue-500'
                  : result.place.includes('III')
                    ? 'bg-green-500'
                    : 'bg-gray-500'
            } text-white`}
          >
            {result.place}
          </Badge>
          {result.isDouble && (
            <span className="mt-2 flex items-center text-xs">
              <Users className="w-3 h-3 mr-1" />
              Dublu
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
const TimelineYear = ({
  year,
  tournaments,
  type
}: {
  year: string
  tournaments: TournamentResult[]
  type: 'singles' | 'doubles'
}) => {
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
          {tournaments.map((result, index) => (
            <div key={`${type}-${year}-${index}`} className="relative">
              <div className="absolute -left-8 top-5 w-3 h-3 rounded-full bg-primaryOrange"></div>
              <div className="ml-2">
                <TournamentCard result={result} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export const AchievementsTabContent: React.FC = () => {
  const [activePlayer, setActivePlayer] = useState<'paul' | 'mircea' | 'both'>('both')

  // Mocked data based on the CV documents
  const paulRankings = { u18: 50, senior: 113 }
  const mirceaRankings = { u18: 65, senior: 202 }

  // Singles tournament results
  const paulSingles: TournamentResult[] = [
    {
      tournamentName: 'Cupa Agronomia 2025',
      date: 'Aprilie 2025',
      place: 'LOCUL II',
      category: '18 ani M'
    },
    {
      tournamentName: 'Cupa LIBRA 2022',
      date: 'Aprilie 2022',
      place: 'LOCUL II',
      category: '14 ani M'
    },
    {
      tournamentName: 'Memorialul « Ionuț Cătălin Botcu »',
      date: 'Iunie 2022',
      place: 'LOCUL III',
      category: '16 ani M'
    },
    {
      tournamentName: 'Cupa GREE by TENNIS ZONE',
      date: 'Aprilie 2024',
      place: 'LOCUL II',
      category: '16 ani M'
    },
    {
      tournamentName: 'Cupa TCH',
      date: 'Iulie 2024',
      place: 'LOCUL II',
      category: '18 ani M'
    }
  ]

  const mirceaSingles: TournamentResult[] = [
    {
      tournamentName: 'Cupa GALAXY',
      date: 'Iulie 2021',
      place: 'LOCUL III',
      category: '14 ani M'
    },
    {
      tournamentName: 'Cupa LIBRA 2022',
      date: 'Aprilie 2022',
      place: 'LOCUL III',
      category: '14 ani M'
    },
    {
      tournamentName: 'Trofeul TENNIS PERFORMANCE',
      date: 'Mai 2022',
      place: 'LOCUL II',
      category: '14 ani M'
    },
    {
      tournamentName: 'Cupa GALAXY',
      date: 'Ianuarie 2024',
      place: 'LOCUL II',
      category: '16 ani M'
    }
  ]

  // Doubles tournament results
  const doubles: TournamentResult[] = [
    {
      tournamentName: 'Cupa ELITE',
      date: 'Iunie 2022',
      place: 'LOCUL I',
      category: '14 ani M',
      isDouble: true
    },
    {
      tournamentName: 'CHAMPIONS BOWL FINALS CROATIA',
      date: 'Septembrie 2023',
      place: 'LOCUL II',
      category: '16 ani M',
      isDouble: true
    },
    {
      tournamentName: 'Campionatul National FRT',
      date: 'Decembrie 2023',
      place: 'LOCUL III',
      category: '16 ani M',
      isDouble: true
    },
    {
      tournamentName: 'ITF J30 BUCUREȘTI',
      date: 'August 2024',
      place: 'Sfert de finală',
      category: 'U18 M',
      isDouble: true
    },
    {
      tournamentName: 'Trofeul TCB U18',
      date: 'Noiembrie 2024',
      place: 'LOCUL II',
      category: '18 ani M',
      isDouble: true
    },
    {
      tournamentName: 'Cupa LIBRA',
      date: 'Ianuarie 2025',
      place: 'LOCUL I',
      category: '18 ani M',
      isDouble: true
    }
  ]

  // Pre-sort the arrays by date (most recent first)
  const sortedPaulSingles = sortTournamentsByDate(paulSingles)
  const sortedMirceaSingles = sortTournamentsByDate(mirceaSingles)
  const sortedDoubles = sortTournamentsByDate(doubles)

  // Filter results based on selected player
  const getVisibleSingles = () => {
    if (activePlayer === 'paul') return sortedPaulSingles
    if (activePlayer === 'mircea') return sortedMirceaSingles
    // When both players are selected, combine and sort their results
    return sortTournamentsByDate([...paulSingles, ...mirceaSingles])
  }

  const getVisibleDoubles = () => {
    return sortedDoubles
  }

  return (
    <div className="space-y-8">
      <h3>Realizări sportive</h3>

      {/* Player selector */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <PlayerRankings player="Paul Popoacă" rank18={paulRankings.u18} rankSenior={paulRankings.senior} />
        </div>
        <div className="flex-1">
          <PlayerRankings player="Mircea Popoacă" rank18={mirceaRankings.u18} rankSenior={mirceaRankings.senior} />
        </div>
      </div>

      {/* Player filter tabs */}
      <Tabs defaultValue="both" className="w-full" onValueChange={(value) => setActivePlayer(value as any)}>
        <TabsList className="w-full justify-start border-b rounded-none bg-transparent h-auto p-0">
          <TabsTrigger
            value="both"
            className="text-md py-3 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primaryOrange rounded-none"
          >
            Amândoi
          </TabsTrigger>
          <TabsTrigger
            value="paul"
            className="text-md py-3 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primaryOrange rounded-none"
          >
            Paul
          </TabsTrigger>
          <TabsTrigger
            value="mircea"
            className="text-md py-3 px-4 data-[state=active]:border-b-2 data-[state=active]:border-primaryOrange rounded-none"
          >
            Mircea
          </TabsTrigger>
        </TabsList>

        {/* Content for all tabs */}
        <TabsContent value="both" className="pt-6">
          <TimelineResultsContent singles={getVisibleSingles()} doubles={getVisibleDoubles()} />
        </TabsContent>
        <TabsContent value="paul" className="pt-6">
          <TimelineResultsContent singles={getVisibleSingles()} doubles={getVisibleDoubles()} />
        </TabsContent>
        <TabsContent value="mircea" className="pt-6">
          <TimelineResultsContent singles={getVisibleSingles()} doubles={getVisibleDoubles()} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

// New timeline-based results content
const TimelineResultsContent: React.FC<{ singles: TournamentResult[]; doubles: TournamentResult[] }> = ({
  singles,
  doubles
}) => {
  // Group tournaments by year
  const singlesByYear = groupTournamentsByYear(singles)
  const doublesByYear = groupTournamentsByYear(doubles)

  // Get years in descending order
  const singlesYears = Object.keys(singlesByYear).sort((a, b) => parseInt(b) - parseInt(a))
  const doublesYears = Object.keys(doublesByYear).sort((a, b) => parseInt(b) - parseInt(a))

  return (
    <div className="space-y-12">
      {/* Singles section */}
      <div>
        <div className="flex items-center mb-6">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" height="25">
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
            <g id="SVGRepo_iconCarrier">
              <path d="M9 2H2v2h5v4H2v2h7V7h5v10H9v-3H2v2h5v4H2v2h7v-3h7v-6h6v-2h-6V5H9V2z" fill="#000000"></path>{' '}
            </g>
          </svg>
          <h3 className="ml-2">Turnee simplu</h3>
        </div>

        <div className="timeline-container">
          {singlesYears.length > 0 ? (
            singlesYears.map((year) => (
              <TimelineYear key={`singles-${year}`} year={year} tournaments={singlesByYear[year]} type="singles" />
            ))
          ) : (
            <p>Nu există rezultate pentru turneele de simplu.</p>
          )}
        </div>
      </div>

      {/* Doubles section */}
      <div>
        <div className="flex items-center mb-6">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" height="25">
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
            <g id="SVGRepo_iconCarrier">
              <path d="M9 2H2v2h5v4H2v2h7V7h5v10H9v-3H2v2h5v4H2v2h7v-3h7v-6h6v-2h-6V5H9V2z" fill="#000000"></path>{' '}
            </g>
          </svg>
          <h3 className="ml-2">Turnee dublu</h3>
        </div>

        <div className="timeline-container">
          {doublesYears.length > 0 ? (
            doublesYears.map((year) => (
              <TimelineYear key={`doubles-${year}`} year={year} tournaments={doublesByYear[year]} type="doubles" />
            ))
          ) : (
            <p>Nu există rezultate pentru turneele de dublu.</p>
          )}
        </div>
      </div>
    </div>
  )
}
