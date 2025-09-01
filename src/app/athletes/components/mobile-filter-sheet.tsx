'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetFooter
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { FilterIcon, X, ChevronDown, ChevronUp } from 'lucide-react'

interface MobileFilterSheetProps {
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

export function MobileFilterSheet({ cities, sports, ageRange, initialFilters }: MobileFilterSheetProps) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [justApplied, setJustApplied] = useState(false)

  const [filters, setFilters] = useState<FilterState>({
    ageMin: initialFilters?.ageMin,
    ageMax: initialFilters?.ageMax,
    cities: initialFilters?.cities || [],
    sports: initialFilters?.sports || [],
    hasActiveCampaign: initialFilters?.hasActiveCampaign
  })

  // Collapsible sections state
  const [citiesExpanded, setCitiesExpanded] = useState(true)
  const [sportsExpanded, setSportsExpanded] = useState(true)

  // Truncation state
  const [showAllCities, setShowAllCities] = useState(false)
  const [showAllSports, setShowAllSports] = useState(false)
  
  const INITIAL_ITEMS_COUNT = 8

  const updateURL = (newFilters: FilterState) => {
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
  }

  const handleAgeMinChange = (value: string) => {
    const numValue = parseInt(value)
    setFilters({ ...filters, ageMin: isNaN(numValue) ? undefined : numValue })
  }

  const handleAgeMaxChange = (value: string) => {
    const numValue = parseInt(value)
    setFilters({ ...filters, ageMax: isNaN(numValue) ? undefined : numValue })
  }

  const handleCityToggle = (city: string) => {
    const newCities = filters.cities.includes(city)
      ? filters.cities.filter((c) => c !== city)
      : [...filters.cities, city]

    setFilters({ ...filters, cities: newCities })
  }

  const handleSportToggle = (sport: string) => {
    const newSports = filters.sports.includes(sport)
      ? filters.sports.filter((s) => s !== sport)
      : [...filters.sports, sport]

    setFilters({ ...filters, sports: newSports })
  }

  const handleActiveCampaignToggle = (checked: boolean) => {
    setFilters({ ...filters, hasActiveCampaign: checked || undefined })
  }

  const applyFilters = () => {
    setJustApplied(true)
    updateURL(filters)
    handleOpenChange(false)
  }

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen && open && !justApplied) {
      // Sheet is closing without explicit apply, check if we should auto-apply filters
      const hasChanges =
        filters.ageMin !== initialFilters?.ageMin ||
        filters.ageMax !== initialFilters?.ageMax ||
        JSON.stringify(filters.cities.sort()) !== JSON.stringify((initialFilters?.cities || []).sort()) ||
        JSON.stringify(filters.sports.sort()) !== JSON.stringify((initialFilters?.sports || []).sort()) ||
        filters.hasActiveCampaign !== initialFilters?.hasActiveCampaign

      if (hasChanges) {
        updateURL(filters)
      }
    }

    // Reset the flag when opening or after handling close
    if (isOpen) {
      setJustApplied(false)
    } else if (justApplied) {
      setJustApplied(false)
    }

    setOpen(isOpen)
  }

  const clearAllFilters = () => {
    const newFilters = {
      ageMin: undefined,
      ageMax: undefined,
      cities: [],
      sports: [],
      hasActiveCampaign: undefined
    }
    setJustApplied(true)
    setFilters(newFilters)
    router.push('/athletes')
    handleOpenChange(false)
  }

  // Count active filters
  const activeFiltersCount =
    (filters.ageMin !== undefined ? 1 : 0) +
    (filters.ageMax !== undefined ? 1 : 0) +
    filters.cities.length +
    filters.sports.length +
    (filters.hasActiveCampaign ? 1 : 0)

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="m:hidden mb-4">
        <Sheet open={open} onOpenChange={handleOpenChange}>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full flex items-center justify-center gap-2">
              <FilterIcon className="h-4 w-4" />
              Filtrează
              {activeFiltersCount > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[80vh] flex flex-col">
            <div className="text-left flex-shrink-0">
              <h3 className="mb-2">Filtrează atleți</h3>
              <p>Folosește filtrele de mai jos pentru a găsi atleții care te interesează.</p>
            </div>

            <div className="flex-1 overflow-y-auto space-y-6 py-6">
              {/* Active Campaign */}
              <div className="flex items-center space-x-3 p-3 border rounded-md">
                <Checkbox
                  id="mobile-active-campaign"
                  checked={filters.hasActiveCampaign || false}
                  onCheckedChange={handleActiveCampaignToggle}
                />
                <label htmlFor="mobile-active-campaign" className="text-sm cursor-pointer">
                  Doar atleți cu campanie activă
                </label>
              </div>

              {/* Age Range */}
              <div className="space-y-3">
                <Label className="text-base font-medium">Interval vârstă</Label>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="age-min" className="text-sm ">
                      Vârstă minimă
                    </Label>
                    <Input
                      id="age-min"
                      type="number"
                      min={ageRange.min}
                      max={ageRange.max}
                      placeholder="Min"
                      value={filters.ageMin || ''}
                      onChange={(e) => handleAgeMinChange(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="age-max" className="text-sm ">
                      Vârstă maximă
                    </Label>
                    <Input
                      id="age-max"
                      type="number"
                      min={ageRange.min}
                      max={ageRange.max}
                      placeholder="Max"
                      value={filters.ageMax || ''}
                      onChange={(e) => handleAgeMaxChange(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Cities */}
              <Collapsible open={citiesExpanded} onOpenChange={setCitiesExpanded}>
                <div className="space-y-3">
                  <CollapsibleTrigger asChild>
                    <Button
                      variant="ghost"
                      className="w-full justify-between p-0 h-auto font-medium text-base hover:bg-transparent"
                    >
                      <Label className="text-base font-medium cursor-pointer">
                        Orașe ({filters.cities.length} selectate)
                      </Label>
                      {citiesExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-2">
                    <div className="border rounded-md">
                      {(showAllCities ? cities : cities.slice(0, INITIAL_ITEMS_COUNT)).map((city) => (
                        <div key={city} className="flex items-center space-x-3 p-4 border-b last:border-b-0">
                          <Checkbox
                            id={`mobile-city-${city}`}
                            checked={filters.cities.includes(city)}
                            onCheckedChange={() => handleCityToggle(city)}
                            className="h-5 w-5"
                          />
                          <label htmlFor={`mobile-city-${city}`} className="flex-1 text-sm cursor-pointer">
                            {city}
                          </label>
                        </div>
                      ))}
                      {cities.length > INITIAL_ITEMS_COUNT && (
                        <div className="p-3 border-t">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowAllCities(!showAllCities)}
                            className="w-full text-sm text-muted-foreground"
                          >
                            {showAllCities
                              ? `Afișează mai puține (${INITIAL_ITEMS_COUNT})`
                              : `Afișează toate (${cities.length})`}
                          </Button>
                        </div>
                      )}
                    </div>
                  </CollapsibleContent>
                </div>
              </Collapsible>

              {/* Sports */}
              <Collapsible open={sportsExpanded} onOpenChange={setSportsExpanded}>
                <div className="space-y-3">
                  <CollapsibleTrigger asChild>
                    <Button
                      variant="ghost"
                      className="w-full justify-between p-0 h-auto font-medium text-base hover:bg-transparent"
                    >
                      <Label className="text-base font-medium cursor-pointer">
                        Sporturi ({filters.sports.length} selectate)
                      </Label>
                      {sportsExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </Button>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="space-y-2">
                    <div className="border rounded-md">
                      {(showAllSports ? sports : sports.slice(0, INITIAL_ITEMS_COUNT)).map((sport) => (
                        <div key={sport} className="flex items-center space-x-3 p-4 border-b last:border-b-0">
                          <Checkbox
                            id={`mobile-sport-${sport}`}
                            checked={filters.sports.includes(sport)}
                            onCheckedChange={() => handleSportToggle(sport)}
                            className="h-5 w-5"
                          />
                          <label htmlFor={`mobile-sport-${sport}`} className="flex-1 text-sm cursor-pointer">
                            {sport}
                          </label>
                        </div>
                      ))}
                      {sports.length > INITIAL_ITEMS_COUNT && (
                        <div className="p-3 border-t">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowAllSports(!showAllSports)}
                            className="w-full text-sm text-muted-foreground"
                          >
                            {showAllSports
                              ? `Afișează mai puține (${INITIAL_ITEMS_COUNT})`
                              : `Afișează toate (${sports.length})`}
                          </Button>
                        </div>
                      )}
                    </div>
                  </CollapsibleContent>
                </div>
              </Collapsible>
            </div>

            <SheetFooter className="flex-col space-y-2 flex-shrink-0 border-t pt-4 bg-white">
              <Button onClick={applyFilters} className="w-full">
                Aplică filtre ({activeFiltersCount})
              </Button>
              {activeFiltersCount > 0 && (
                <Button variant="outline" onClick={clearAllFilters} className="w-full">
                  Șterge toate filtrele
                </Button>
              )}
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>

      {/* Active Filters Display for Mobile */}
      {activeFiltersCount > 0 && (
        <div className="m:hidden mb-4 space-y-2">
          <div className="text-sm ">Filtre active:</div>
          <div className="flex flex-wrap gap-2">
            {filters.ageMin && (
              <Badge variant="secondary" className="flex items-center gap-1">
                Min: {filters.ageMin} ani
                <button
                  onClick={() => {
                    setFilters({ ...filters, ageMin: undefined })
                    updateURL({ ...filters, ageMin: undefined })
                  }}
                  className="ml-1 hover:text-red-600"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}

            {filters.ageMax && (
              <Badge variant="secondary" className="flex items-center gap-1">
                Max: {filters.ageMax} ani
                <button
                  onClick={() => {
                    setFilters({ ...filters, ageMax: undefined })
                    updateURL({ ...filters, ageMax: undefined })
                  }}
                  className="ml-1 hover:text-red-600"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}

            {filters.cities.map((city) => (
              <Badge key={city} variant="secondary" className="flex items-center gap-1">
                {city}
                <button
                  onClick={() => {
                    const newCities = filters.cities.filter((c) => c !== city)
                    const newFilters = { ...filters, cities: newCities }
                    setFilters(newFilters)
                    updateURL(newFilters)
                  }}
                  className="ml-1 hover:text-red-600"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}

            {filters.sports.map((sport) => (
              <Badge key={sport} variant="secondary" className="flex items-center gap-1">
                {sport}
                <button
                  onClick={() => {
                    const newSports = filters.sports.filter((s) => s !== sport)
                    const newFilters = { ...filters, sports: newSports }
                    setFilters(newFilters)
                    updateURL(newFilters)
                  }}
                  className="ml-1 hover:text-red-600"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}

            {filters.hasActiveCampaign && (
              <Badge variant="secondary" className="flex items-center gap-1">
                Cu campanie activă
                <button
                  onClick={() => {
                    const newFilters = { ...filters, hasActiveCampaign: undefined }
                    setFilters(newFilters)
                    updateURL(newFilters)
                  }}
                  className="ml-1 hover:text-red-600"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
          </div>
        </div>
      )}
    </>
  )
}
