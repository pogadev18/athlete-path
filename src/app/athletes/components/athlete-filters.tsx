'use client'

import { useState, useEffect, useRef, useMemo, useCallback, memo } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { X } from 'lucide-react'

interface AthleteFiltersProps {
  cities: string[]
  sports: string[]
  ageRange: { min: number; max: number }
  initialFilters?: {
    ageMin?: number
    ageMax?: number
    cities?: string[]
    sports?: string[]
    hasActiveCampaign?: boolean
  }
}

interface FilterState {
  ageMin?: number
  ageMax?: number
  cities: string[]
  sports: string[]
  hasActiveCampaign?: boolean
}

export const AthleteFilters = memo(function AthleteFilters({ cities, sports, ageRange, initialFilters }: AthleteFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [filters, setFilters] = useState<FilterState>({
    ageMin: initialFilters?.ageMin,
    ageMax: initialFilters?.ageMax,
    cities: initialFilters?.cities || [],
    sports: initialFilters?.sports || [],
    hasActiveCampaign: initialFilters?.hasActiveCampaign
  })

  const [showCityDropdown, setShowCityDropdown] = useState(false)
  const [showSportDropdown, setShowSportDropdown] = useState(false)

  const cityDropdownRef = useRef<HTMLDivElement>(null)
  const sportDropdownRef = useRef<HTMLDivElement>(null)

  // Memoize age options to avoid recalculation on every render
  const ageOptions = useMemo(() => {
    const options = []
    for (let age = ageRange.min; age <= ageRange.max; age++) {
      options.push(age)
    }
    return options
  }, [ageRange.min, ageRange.max])

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node

      if (cityDropdownRef.current && !cityDropdownRef.current.contains(target)) {
        setShowCityDropdown(false)
      }

      if (sportDropdownRef.current && !sportDropdownRef.current.contains(target)) {
        setShowSportDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const updateURL = useCallback((newFilters: FilterState) => {
    const params = new URLSearchParams()

    if (newFilters.ageMin) {
      params.set('age_min', newFilters.ageMin.toString())
    }

    if (newFilters.ageMax) {
      params.set('age_max', newFilters.ageMax.toString())
    }

    if (newFilters.cities.length > 0) {
      params.set('cities', newFilters.cities.join(','))
    }

    if (newFilters.sports.length > 0) {
      params.set('sports', newFilters.sports.join(','))
    }

    if (newFilters.hasActiveCampaign) {
      params.set('active_campaign', 'true')
    }

    const newURL = params.toString() ? `/athletes?${params.toString()}` : '/athletes'
    router.push(newURL)
  }, [router])

  const handleAgeMinChange = useCallback((value: string) => {
    const newFilters = { ...filters, ageMin: value === 'all' ? undefined : parseInt(value) }
    setFilters(newFilters)
    updateURL(newFilters)
  }, [filters, updateURL])

  const handleAgeMaxChange = useCallback((value: string) => {
    const newFilters = { ...filters, ageMax: value === 'all' ? undefined : parseInt(value) }
    setFilters(newFilters)
    updateURL(newFilters)
  }, [filters, updateURL])

  const handleCityToggle = useCallback((city: string) => {
    const newCities = filters.cities.includes(city)
      ? filters.cities.filter((c) => c !== city)
      : [...filters.cities, city]

    const newFilters = { ...filters, cities: newCities }
    setFilters(newFilters)
    updateURL(newFilters)
  }, [filters, updateURL])

  const handleSportToggle = useCallback((sport: string) => {
    const newSports = filters.sports.includes(sport)
      ? filters.sports.filter((s) => s !== sport)
      : [...filters.sports, sport]

    const newFilters = { ...filters, sports: newSports }
    setFilters(newFilters)
    updateURL(newFilters)
  }, [filters, updateURL])

  const handleActiveCampaignToggle = (checked: boolean) => {
    const newFilters = { ...filters, hasActiveCampaign: checked || undefined }
    setFilters(newFilters)
    updateURL(newFilters)
  }

  const clearAllFilters = () => {
    const newFilters = {
      ageMin: undefined,
      ageMax: undefined,
      cities: [],
      sports: [],
      hasActiveCampaign: undefined
    }
    setFilters(newFilters)
    router.push('/athletes')
  }

  const removeCityFilter = (city: string) => {
    handleCityToggle(city)
  }

  const removeSportFilter = (sport: string) => {
    handleSportToggle(sport)
  }

  // Memoize active filters count to avoid recalculation
  const activeFiltersCount = useMemo(() =>
    (filters.ageMin !== undefined ? 1 : 0) +
    (filters.ageMax !== undefined ? 1 : 0) +
    filters.cities.length +
    filters.sports.length +
    (filters.hasActiveCampaign ? 1 : 0), [filters])

  return (
    <div className="hidden m:flex flex-col space-y-4 mb-6">
      {/* Filter Controls */}
      <div className="flex flex-wrap items-center gap-4 p-4 bg-gray-50 rounded-lg">
        {/* Age Range */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Vârstă:</span>
          <div className="flex items-center gap-1">
            <span className="text-xs text-gray-600">Min:</span>
            <Select value={filters.ageMin?.toString() || 'all'} onValueChange={handleAgeMinChange}>
              <SelectTrigger className="w-20">
                <SelectValue placeholder="Toate" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toate</SelectItem>
                {ageOptions.map((age) => (
                  <SelectItem key={age} value={age.toString()}>
                    {age}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <span className="text-xs text-gray-500">-</span>
          <div className="flex items-center gap-1">
            <span className="text-xs text-gray-600">Max:</span>
            <Select value={filters.ageMax?.toString() || 'all'} onValueChange={handleAgeMaxChange}>
              <SelectTrigger className="w-20">
                <SelectValue placeholder="Toate" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toate</SelectItem>
                {ageOptions.map((age) => (
                  <SelectItem key={age} value={age.toString()}>
                    {age}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Cities */}
        <div className="relative" ref={cityDropdownRef}>
          <Button
            variant="outline"
            onClick={() => {
              setShowCityDropdown(!showCityDropdown)
              setShowSportDropdown(false)
            }}
            className="h-10"
          >
            Orașe {filters.cities.length > 0 && `(${filters.cities.length})`}
          </Button>
          {showCityDropdown && (
            <div className="absolute top-12 left-0 z-10 w-64 bg-white border rounded-md shadow-lg max-h-60 overflow-y-auto">
              <div className="p-2">
                {cities.map((city) => (
                  <div key={city} className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded">
                    <Checkbox
                      id={`city-${city}`}
                      checked={filters.cities.includes(city)}
                      onCheckedChange={() => handleCityToggle(city)}
                    />
                    <label htmlFor={`city-${city}`} className="text-sm cursor-pointer flex-1">
                      {city}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sports */}
        <div className="relative" ref={sportDropdownRef}>
          <Button
            variant="outline"
            onClick={() => {
              setShowSportDropdown(!showSportDropdown)
              setShowCityDropdown(false)
            }}
            className="h-10"
          >
            Sporturi {filters.sports.length > 0 && `(${filters.sports.length})`}
          </Button>
          {showSportDropdown && (
            <div className="absolute top-12 left-0 z-10 w-64 bg-white border rounded-md shadow-lg max-h-60 overflow-y-auto">
              <div className="p-2">
                {sports.map((sport) => (
                  <div key={sport} className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded">
                    <Checkbox
                      id={`sport-${sport}`}
                      checked={filters.sports.includes(sport)}
                      onCheckedChange={() => handleSportToggle(sport)}
                    />
                    <label htmlFor={`sport-${sport}`} className="text-sm cursor-pointer flex-1">
                      {sport}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Active Campaign */}
        <div className="flex items-center space-x-2">
          <Checkbox
            id="active-campaign"
            checked={filters.hasActiveCampaign || false}
            onCheckedChange={handleActiveCampaignToggle}
          />
          <label htmlFor="active-campaign" className="text-sm cursor-pointer">
            Cu campanie activă
          </label>
        </div>

        {/* Clear Filters */}
        {activeFiltersCount > 0 && (
          <Button variant="outline" size="sm" onClick={clearAllFilters} className="ml-auto">
            Șterge filtre ({activeFiltersCount})
          </Button>
        )}
      </div>

      {/* Active Filter Badges */}
      {(filters.cities.length > 0 ||
        filters.sports.length > 0 ||
        filters.ageMin ||
        filters.ageMax ||
        filters.hasActiveCampaign) && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm">Filtre active:</span>

          {filters.ageMin && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Vârstă min: {filters.ageMin}
              <button onClick={() => handleAgeMinChange('all')} className="ml-1 hover:text-red-600">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}

          {filters.ageMax && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Vârstă max: {filters.ageMax}
              <button onClick={() => handleAgeMaxChange('all')} className="ml-1 hover:text-red-600">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}

          {filters.cities.map((city) => (
            <Badge key={city} variant="secondary" className="flex items-center gap-1">
              {city}
              <button onClick={() => removeCityFilter(city)} className="ml-1 hover:text-red-600">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}

          {filters.sports.map((sport) => (
            <Badge key={sport} variant="secondary" className="flex items-center gap-1">
              {sport}
              <button onClick={() => removeSportFilter(sport)} className="ml-1 hover:text-red-600">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}

          {filters.hasActiveCampaign && (
            <Badge variant="secondary" className="flex items-center gap-1">
              Cu campanie activă
              <button onClick={() => handleActiveCampaignToggle(false)} className="ml-1 hover:text-red-600">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
        </div>
      )}
    </div>
  )
})
