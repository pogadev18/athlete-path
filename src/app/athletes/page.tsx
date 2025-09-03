import type { Metadata } from 'next'

import { applicationName } from '@/app-config'
import { getApprovedAthletesWithCampaignData, getAthleteFilterOptions, AthleteFilters } from '@/data-access/athletes'
import { MiniAthleteCardOptimized } from '@/components/mini-athlete-card-optimized'
import { AthleteFilters as AthleteFiltersComponent } from './components/athlete-filters'
import { MobileFilterSheet } from './components/mobile-filter-sheet'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${applicationName} | Atleți`
  }
}

interface SearchParams {
  age_min?: string
  age_max?: string
  cities?: string
  sports?: string
  active_campaign?: string
}

interface AthletesPageProps {
  searchParams: SearchParams
}

export default async function AthletesPage({ searchParams }: AthletesPageProps) {
  // Parse search parameters
  const filters: AthleteFilters = {}

  if (searchParams.age_min) {
    const ageMin = parseInt(searchParams.age_min)
    if (!isNaN(ageMin)) {
      filters.ageMin = ageMin
    }
  }

  if (searchParams.age_max) {
    const ageMax = parseInt(searchParams.age_max)
    if (!isNaN(ageMax)) {
      filters.ageMax = ageMax
    }
  }

  if (searchParams.cities) {
    filters.cities = searchParams.cities.split(',').filter(Boolean)
  }

  if (searchParams.sports) {
    filters.sports = searchParams.sports.split(',').filter(Boolean)
  }

  if (searchParams.active_campaign === 'true') {
    filters.hasActiveCampaign = true
  }

  // Fetch data in parallel using optimized function that eliminates N+1 queries
  const [athletes, filterOptions] = await Promise.all([
    getApprovedAthletesWithCampaignData(filters),
    getAthleteFilterOptions()
  ])

  const hasActiveFilters = Object.keys(filters).some((key) => {
    const value = filters[key as keyof AthleteFilters]
    if (Array.isArray(value)) {
      return value.length > 0
    }
    return value !== undefined
  })

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      <section className="mb-8">
        <h1 className="mb-6">Atleți</h1>
        <p className="mb-2">
          Această pagină este dedicată atleților Athlete Path. Aici poți găsi informații despre carierele lor,
          recordurile personale și realizările lor în sport.
        </p>
      </section>

      {/* Filter Components */}
      <section className="mb-8">
        {/* Desktop Filters */}
        <AthleteFiltersComponent
          cities={filterOptions.cities}
          sports={filterOptions.sports}
          ageRange={filterOptions.ageRange}
          initialFilters={filters}
        />

        {/* Mobile Filters */}
        <MobileFilterSheet
          cities={filterOptions.cities}
          sports={filterOptions.sports}
          ageRange={filterOptions.ageRange}
          initialFilters={filters}
        />
      </section>

      {/* Results Section */}
      <section>
        {/* Results Count */}
        <div className="mb-4 flex items-center justify-between">
          <div className="text-sm">
            {hasActiveFilters ? (
              <>
                <span className="font-medium">{athletes.length}</span>
                {athletes.length === 1 ? ' atlet găsit' : ' atleți găsiți'}
              </>
            ) : (
              <>
                <span className="font-medium">{athletes.length}</span>
                {athletes.length === 1 ? ' atlet în total' : ' atleți în total'}
              </>
            )}
          </div>
        </div>

        {/* Athletes Grid */}
        {athletes.length === 0 ? (
          <div className="text-center py-12">
            {hasActiveFilters ? (
              <>
                <p className="mb-4">Nu s-au găsit atleți care să corespundă filtrelor selectate.</p>
                <p className="text-sm">Încercați să modificați filtrele pentru a vedea mai mulți atleți.</p>
              </>
            ) : (
              <p>Nu există atleți aprobați momentan.</p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 2s:grid-cols-2 m:grid-cols-3 gap-4">
            {athletes.map((athlete, index) => (
              <MiniAthleteCardOptimized 
                key={athlete.id} 
                athlete={athlete} 
                buttonText="Vezi detalii"
                priority={index < 6} // Priority for first 6 athlete cards (above the fold)
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
