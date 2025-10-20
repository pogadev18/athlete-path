'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { updateCampaignAction } from '../../../actions'
import { useServerAction } from 'zsa-react'
import { toast } from 'sonner'
import { format } from 'date-fns'
import { CalendarIcon, Plus, Trash2, ChevronDownIcon, ChevronUpIcon } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Calendar } from '@/components/ui/calendar'
import { cn } from '@/lib/utils'
import { ro } from 'date-fns/locale'
import Link from 'next/link'
import { env } from '@/env'
import { SpecialistRecommendations } from '@/components/campaign/specialist-recommendations'
import {
  PartnerRecommendation,
  getPartnerAndPackageByName,
  getActivePartners,
  getPackageFromPartner,
  createCompositeKey,
  parseCompositeKey
} from '@/lib/specialists'

interface CampaignEditFormProps {
  campaign: {
    id: number
    title: string
    campaignId: string
    objective: string
    targetAmountCents: number
    startDate: Date | string
    endDate: Date | string
    status?: string | null
    isRunning?: boolean | undefined | null
    needs: Array<{
      id: number
      title: string
      amountCents: number
    }>
  }
}

export function CampaignEditForm({ campaign }: CampaignEditFormProps) {
  const router = useRouter()

  // Check if date validation should be disabled (for development/testing)
  const isDateValidationDisabled =
    env.NEXT_PUBLIC_DISABLE_CAMPAIGN_DATE_VALIDATION === 'true' || env.NEXT_PUBLIC_APP_ENV === 'local'

  // Initialize state with campaign data
  const [title, setTitle] = useState(campaign.title)
  const [objective, setObjective] = useState(campaign.objective)
  const [titleError, setTitleError] = useState('')
  const [objectiveError, setObjectiveError] = useState('')
  const [startDate, setStartDate] = useState<Date>(new Date(campaign.startDate))
  const [endDate, setEndDate] = useState<Date>(new Date(campaign.endDate))
  const [dateError, setDateError] = useState('')
  const [budgetError, setBudgetError] = useState('')
  const [showExample, setShowExample] = useState(false)
  const [needs, setNeeds] = useState(
    campaign.needs.map((need) => ({
      title: need.title,
      amountCents: need.amountCents
    }))
  )
  const [partnerQuantities, setPartnerQuantities] = useState<Record<string, number>>({})

  // On component mount, calculate quantities from existing needs
  useEffect(() => {
    const quantities: Record<string, number> = {}

    needs.forEach((need) => {
      // Remove quantity suffix pattern like " (1/2)", " (2/3)", etc. from the end
      const baseTitle = need.title.replace(/ \(\d+\/\d+\)$/, '')
      const result = getPartnerAndPackageByName(baseTitle)

      if (result) {
        const { partner, package: pkg } = result
        const compositeKey = createCompositeKey(partner.id, pkg?.id)
        quantities[compositeKey] = (quantities[compositeKey] || 0) + 1
      }
    })

    setPartnerQuantities(quantities)
  }, [])

  const handleQuantityChange = (partner: PartnerRecommendation, newQuantity: number, packageId?: string) => {
    const compositeKey = createCompositeKey(partner.id, packageId)
    setPartnerQuantities({ ...partnerQuantities, [compositeKey]: newQuantity })

    // Get the appropriate title and amount
    let costTitle: string
    let amountCents: number

    if (packageId && partner.packages) {
      const pkg = getPackageFromPartner(partner, packageId)
      if (pkg) {
        costTitle = pkg.name
        amountCents = pkg.amountCents
      } else {
        costTitle = partner.costTitle
        amountCents = partner.amountCents
      }
    } else {
      costTitle = partner.costTitle
      amountCents = partner.amountCents
    }

    // Remove all existing entries for this specific partner-package combination
    const filteredNeeds = needs.filter((need) => {
      // Remove quantity suffix pattern like " (1/2)", " (2/3)", etc. from the end
      const baseCostTitle = need.title.replace(/ \(\d+\/\d+\)$/, '')
      // Only remove if it exactly matches this costTitle
      return baseCostTitle !== costTitle
    })

    // Add new entries based on quantity
    const updatedNeeds = [...filteredNeeds]
    for (let i = 1; i <= newQuantity; i++) {
      const title = newQuantity > 1 ? `${costTitle} (${i}/${newQuantity})` : costTitle
      updatedNeeds.push({
        title,
        amountCents
      })
    }

    setNeeds(updatedNeeds)
  }

  const { execute: updateCampaign, isPending } = useServerAction(updateCampaignAction, {
    onSuccess: () => {
      // Show different messages based on original campaign status
      if (campaign.status === 'approved' && !campaign.isRunning) {
        toast.success(
          'Campania a fost actualizată! Modificările vor fi revizuite din nou de echipa noastră înainte ca campania să înceapă.',
          {
            duration: 6000
          }
        )
      } else {
        toast.success('Campania a fost actualizată cu succes!')
      }
      router.push('/dashboard/athlete/campaigns')
    },
    onError: ({ err }) => {
      toast.error(err.message || 'A apărut o eroare')
    }
  })

  const validateTitle = (value: string) => {
    if (!value.trim()) {
      setTitleError('Titlul este obligatoriu')
      return false
    }
    if (value.length < 5) {
      setTitleError('Titlul trebuie să aibă cel puțin 5 caractere')
      return false
    }
    if (value.length > 60) {
      setTitleError('Titlul nu poate avea mai mult de 60 de caractere')
      return false
    }
    setTitleError('')
    return true
  }

  const validateObjective = (value: string) => {
    if (!value.trim()) {
      setObjectiveError('Descrierea este obligatorie')
      return false
    }
    if (value.length < 50) {
      setObjectiveError('Descrierea trebuie să aibă cel puțin 50 de caractere')
      return false
    }
    if (value.length > 1450) {
      setObjectiveError('Descrierea nu poate avea mai mult de 1450 de caractere')
      return false
    }
    setObjectiveError('')
    return true
  }

  const validateDates = () => {
    if (!startDate) {
      setDateError('Data de început este obligatorie')
      return false
    }

    // Check if start date is at least 7 days from today (only if validation is enabled)
    if (!isDateValidationDisabled) {
      const today = new Date()
      const sevenDaysFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
      if (startDate < sevenDaysFromNow) {
        setDateError(
          'Campania poate să înceapă peste minimum 7 zile. Aceasta necesită aprobare din partea echipei și este recomandat să aibă o perioadă de pre-lansare'
        )
        return false
      }
    }

    if (!endDate) {
      setDateError('Data de sfârșit este obligatorie')
      return false
    }

    if (endDate <= startDate) {
      setDateError('Data de sfârșit trebuie să fie după data de început')
      return false
    }

    const diffDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))
    if (diffDays < 30) {
      setDateError('Campania trebuie să dureze cel puțin 30 de zile')
      return false
    }

    if (diffDays > 45) {
      setDateError('Campania nu poate dura mai mult de 45 de zile')
      return false
    }

    setDateError('')
    return true
  }

  const validateBudget = () => {
    if (needs.length === 0) {
      setBudgetError('Te rugăm să adaugi cel puțin un cost pentru campanie.')
      return false
    }

    // Check if all needs have valid data
    const invalidNeeds = needs.filter(
      (need) =>
        !need.title ||
        need.title.trim().length === 0 ||
        !need.amountCents ||
        need.amountCents <= 0 ||
        isNaN(need.amountCents)
    )
    if (invalidNeeds.length > 0) {
      setBudgetError('Toate costurile trebuie să aibă un titlu și o sumă validă (minim 0.01 EUR)')
      return false
    }

    const totalAmount = needs.reduce((sum, need) => sum + need.amountCents, 0)
    if (totalAmount < 30000) {
      setBudgetError('Suma totală trebuie să fie cel puțin 300 EUR')
      return false
    }

    if (totalAmount > 1000000) {
      setBudgetError('Suma totală nu poate depăși 10.000 EUR')
      return false
    }

    setBudgetError('')
    return true
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // For all editable campaigns (draft, rejected, approved not running), use consistent validation
    if (
      campaign.status === 'draft' ||
      campaign.status === 'rejected' ||
      (campaign.status === 'approved' && !campaign.isRunning)
    ) {
      // Full validation for all fields
      const isTitleValid = validateTitle(title)
      const isObjectiveValid = validateObjective(objective)
      const areDatesValid = validateDates()
      const isBudgetValid = validateBudget()

      if (!isTitleValid || !isObjectiveValid || !areDatesValid || !isBudgetValid) {
        return
      }

      // Save with full validation
      updateCampaign({
        campaignId: campaign.campaignId,
        updates: {
          title,
          objective,
          startDate,
          endDate,
          needs
        }
      })
      return
    }

    // For other campaign statuses (should not reach here since edit is restricted)
    toast.error('Această campanie nu poate fi editată')
  }

  const addNeed = () => {
    if (needs.length >= 10) {
      toast.error('Poți adăuga maximum 10 elemente de buget')
      return
    }
    setNeeds([...needs, { title: '', amountCents: 0 }])
    // Clear budget error when adding items
    if (budgetError) {
      setBudgetError('')
    }
  }

  const removeNeed = (index: number) => {
    const removedNeed = needs[index]
    // Remove quantity suffix pattern like " (1/2)", " (2/3)", etc. from the end
    const baseTitle = removedNeed.title.replace(/ \(\d+\/\d+\)$/, '')
    const result = getPartnerAndPackageByName(baseTitle)

    const updatedNeeds = needs.filter((_, i) => i !== index)
    setNeeds(updatedNeeds)

    if (result) {
      const { partner, package: pkg } = result
      const compositeKey = createCompositeKey(partner.id, pkg?.id)

      const remainingQuantity = updatedNeeds.filter((need) => {
        const needBaseTitle = need.title.replace(/ \(\d+\/\d+\)$/, '')
        return needBaseTitle === baseTitle
      }).length

      setPartnerQuantities({
        ...partnerQuantities,
        [compositeKey]: remainingQuantity
      })
    }
  }

  const removePartnerSessions = (compositeKey: string) => {
    const { partnerId, packageId } = parseCompositeKey(compositeKey)
    const partner = getActivePartners().find((p) => p.id === partnerId)
    if (!partner) return

    // Get the cost title for this specific partner-package combination
    let costTitle: string
    if (packageId && partner.packages) {
      const pkg = getPackageFromPartner(partner, packageId)
      costTitle = pkg?.name || partner.costTitle
    } else {
      costTitle = partner.costTitle
    }

    // Remove all sessions for this specific partner-package combination
    const filteredNeeds = needs.filter((need) => {
      // Remove quantity suffix pattern like " (1/2)", " (2/3)", etc. from the end
      const baseTitle = need.title.replace(/ \(\d+\/\d+\)$/, '')
      return baseTitle !== costTitle
    })

    setNeeds(filteredNeeds)

    setPartnerQuantities({
      ...partnerQuantities,
      [compositeKey]: 0
    })
  }

  const updateNeed = (index: number, field: 'title' | 'amountCents', value: string | number) => {
    const updatedNeeds = [...needs]
    if (field === 'title') {
      updatedNeeds[index].title = value as string
    } else {
      const numValue = parseFloat(value as string)
      const cents = isNaN(numValue) ? 0 : Math.round(numValue * 100)
      updatedNeeds[index].amountCents = cents
    }
    setNeeds(updatedNeeds)
  }

  const totalAmount = needs.reduce((sum, need) => sum + need.amountCents, 0)
  const totalAmountEUR = totalAmount / 100
  const platformFeeEUR = totalAmountEUR * 0.2
  const totalForSupportersEUR = totalAmountEUR + platformFeeEUR

  return (
    <form onSubmit={handleSubmit} className="space-y-6 relative">
      {/* Re-approval Warning for Approved Campaigns */}
      {campaign.status === 'approved' && !campaign.isRunning && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-orange-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M8.485 3.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 3.495zM10 6a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 6zm0 9a1 1 0 100-2 1 1 0 000 2z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-medium text-orange-800">Atenție: Campanie aprobată</h3>
              <p className="text-sm text-orange-700 mt-1">
                Această campanie a fost deja aprobată, însă nu a fost încă lansată. Orice modificare adusă va necesita o
                nouă aprobare din partea echipei noastre, înainte ca lansarea să poată avea loc.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Objective Section */}
      <Card>
        <CardContent className="space-y-4 py-4">
          <div>
            <Label htmlFor="title">Titlu</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
                if (titleError) validateTitle(e.target.value)
              }}
              onBlur={(e) => validateTitle(e.target.value)}
              placeholder="Ex: Ajută-mă să ajung la campionatul European!"
              className={`mt-1 ${titleError ? 'border-red-500' : ''}`}
              required
            />
            <div className="flex justify-between text-sm text-muted-foreground mt-1">
              <span>{titleError && <span className="text-red-500">{titleError}</span>}</span>
              <span>{title.length}/60</span>
            </div>
          </div>
          <div>
            <Label htmlFor="objective">
              Descriere detaliată <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="objective"
              value={objective}
              onChange={(e) => {
                setObjective(e.target.value)
                if (objectiveError) validateObjective(e.target.value)
              }}
              onBlur={(e) => validateObjective(e.target.value)}
              placeholder="Ex: Vezi exemplu mai jos..."
              className={`mt-1 min-h-80 m:min-h-50 resize-none ${objectiveError ? 'border-red-500' : ''}`}
              rows={10}
              required
            />
            <div className="flex justify-between text-sm text-muted-foreground mt-1">
              <span>{objectiveError ? <span className="text-red-500">{objectiveError}</span> : ''}</span>
              <span>{objective.length}/1450</span>
            </div>
            <p className="text-sm text-muted-foreground">
              <strong>Notă:</strong> Descrie cine ești, ce sport practici sau ce obiective ai. O descriere detaliată
              crește șansele de a primi susținere.
            </p>

            {/* Toggle example */}
            <button
              type="button"
              onClick={() => setShowExample((prev) => !prev)}
              className="text-primaryOrange hover:underline flex items-center text-sm mt-2"
            >
              {showExample ? (
                <>
                  Ascunde exemplul <ChevronUpIcon className="ml-1 h-4 w-4" />
                </>
              ) : (
                <>
                  Vezi exemplu <ChevronDownIcon className="ml-1 h-4 w-4" />
                </>
              )}
            </button>

            {showExample && (
              <div className="mt-2 p-3 border rounded-md text-sm bg-gray-50">
                <p>
                  <strong>Exemplu:</strong> Sunt Maria Popescu, am 15 ani și sunt înotătoare la CSM Cluj. În 3 ani am
                  câștigat 12 medalii naționale și sunt prima junioare din Cluj care înoată 100m liber sub 57 secunde.
                  Tocmai m-am calificat pentru Campionatul European de Juniori! Am obținut locul 2 la Naționale și bronz
                  la Balcaniade. Mă antrenez 11 sesiuni pe săptămână - dimineața la 5:30 în bazin, seara pregătire
                  fizică până la 20:00. Campionatul are loc la Belgrad, Serbia - complexul Milan Gale Muškatirović, unde
                  se vor întrece 600 dintre cei mai buni înotători juniori din 45 de țări. Este șansa mea de a concura
                  cu viitoarele vedete mondiale. Competiția are loc în 2-7 iulie 2025 iar cantonamentul pregătitor
                  începe în martie. Trebuie să confirm participarea până pe 15 mai. Fiecare zi de antrenament contează!
                  Vreau să fiu prima medaliată română la Europene după 15 ani. Să demonstrez că poți ajunge departe
                  chiar dacă te antrenezi într-un bazin construit în 1970. Succesul meu poate inspira mii de copii
                  români și atrage resurse către sportul juvenil. Fondurile acoperă: transport și cazare, taxe
                  participare, echipament competițional și cantonament. Veți primi updates săptămânale și filmulețe de
                  la competiție și rapoarte transparente despre fiecare leu investit. Împreună putem demonstra că
                  talentul românesc nu are limite! Fiecare contribuție, oricât de mică, mă apropie de podium.
                  Alăturați-vă echipei mele și să facem România mândră!
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 2s:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="startDate">Data de început</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full justify-start text-left font-normal mt-1',
                      !startDate && 'text-muted-foreground',
                      dateError && 'border-red-500'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {startDate ? format(startDate, 'PPP', { locale: ro }) : <span>Alege data</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={startDate}
                    onSelect={(date) => {
                      if (date) {
                        setStartDate(date)
                        // Validate dates when start date changes
                        setTimeout(() => validateDates(), 100)
                      }
                    }}
                    disabled={(date) => {
                      if (isDateValidationDisabled) {
                        // In development/testing, only disable past dates
                        return date < new Date()
                      }
                      // In production, disable dates less than 7 days from now
                      const today = new Date()
                      const sevenDaysFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
                      return date < sevenDaysFromNow
                    }}
                    initialFocus
                    locale={ro}
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div>
              <Label htmlFor="endDate">Data de final</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full justify-start text-left font-normal mt-1',
                      !endDate && 'text-muted-foreground',
                      dateError && 'border-red-500'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {endDate ? format(endDate, 'PPP', { locale: ro }) : <span>Alege data</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={endDate}
                    onSelect={(date) => {
                      if (date) {
                        setEndDate(date)
                        // Validate dates when end date changes
                        setTimeout(() => validateDates(), 100)
                      }
                    }}
                    initialFocus
                    locale={ro}
                    disabled={(date) => date < startDate}
                  />
                </PopoverContent>
              </Popover>
              {dateError && <p className="text-sm text-red-500 mt-1">{dateError}</p>}
              {startDate && endDate && endDate > startDate && (
                <p className="text-sm text-gray-600 mt-1">
                  Durata campaniei: {Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))} zile
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Budget Items Section */}
      <Card>
        <CardHeader>
          <h3>Bugetul campaniei</h3>
          <p>Detaliază cum vei folosi fondurile strânse (nu poți modifica bugetul după trimiterea pentru aprobare)</p>
        </CardHeader>
        <CardContent className="space-y-4">
          {needs.length === 0 && (
            <div className="text-center py-6 text-gray-500 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
              <p className="text-sm">Încă nu ai adăugat costuri!</p>
              <p className="text-xs mt-1">Folosește butonul de mai jos pentru a adăuga costurile campaniei</p>
            </div>
          )}

          {(() => {
            const groupNeeds = () => {
              const grouped: Array<{
                type: 'regular' | 'partner'
                partner?: PartnerRecommendation
                need?: { title: string; amountCents: number }
                index?: number
                count?: number
                totalAmount?: number
                indices?: number[]
                compositeKey?: string
              }> = []

              const processed = new Set<number>()

              needs.forEach((need, index) => {
                if (processed.has(index)) return

                // Remove quantity suffix pattern like " (1/2)", " (2/3)", etc. from the end
                const baseTitle = need.title.replace(/ \(\d+\/\d+\)$/, '')
                const result = getPartnerAndPackageByName(baseTitle)

                if (result) {
                  const { partner, package: pkg } = result
                  const compositeKey = createCompositeKey(partner.id, pkg?.id)

                  const relatedIndices: number[] = []
                  let totalAmount = 0

                  needs.forEach((n, i) => {
                    const nBaseTitle = n.title.replace(/ \(\d+\/\d+\)$/, '')
                    if (nBaseTitle === baseTitle) {
                      relatedIndices.push(i)
                      totalAmount += n.amountCents
                      processed.add(i)
                    }
                  })

                  grouped.push({
                    type: 'partner',
                    partner,
                    count: relatedIndices.length,
                    totalAmount,
                    indices: relatedIndices,
                    compositeKey
                  })
                } else {
                  grouped.push({ type: 'regular', need, index })
                  processed.add(index)
                }
              })

              return grouped
            }

            return groupNeeds().map((item) => {
              if (item.type === 'partner' && item.partner && item.count && item.totalAmount && item.indices && item.compositeKey) {
                const sessionPrice = item.totalAmount / item.count / 100
                const totalPrice = item.totalAmount / 100
                // Get the actual title from the first need (which could be a package name)
                const displayTitle = item.indices[0] !== undefined ? needs[item.indices[0]].title.replace(/ \(\d+\/\d+\)$/, '') : item.partner.costTitle

                // Determine if this is a package or regular partner
                const result = getPartnerAndPackageByName(displayTitle)
                const isPackage = result?.package !== undefined
                const unitLabel = isPackage ? 'pachet' : 'ședință'
                const pluralUnitLabel = isPackage ? 'pachete' : 'ședințe'

                return (
                  <Card key={item.compositeKey} className="p-4">
                    <div className="flex flex-col 2s:flex-row items-start gap-4 2s:items-end w-full bg-gray-50 p-2 rounded-md 2s:bg-transparent 2s:p-0 2s:rounded-none">
                      <div className="w-full">
                        <Label>Titlu</Label>
                        <Input value={displayTitle} disabled className="mt-1 w-full 2s:w-full bg-gray-100" />
                      </div>
                      <div className="w-full 2s:w-48">
                        <Label>Detalii</Label>
                        <div className="mt-1 p-2 bg-gray-100 rounded-md text-sm">
                          {item.count} {item.count === 1 ? unitLabel : pluralUnitLabel} × {sessionPrice} EUR = {totalPrice}{' '}
                          EUR
                        </div>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => removePartnerSessions(item.compositeKey!)}
                        className="mb-1"
                      >
                        <Trash2 className="h-15 w-15 2s:w-4 2s:h-4" />
                        <span className="2s:hidden inline-block ml-2">Șterge</span>
                      </Button>
                    </div>
                  </Card>
                )
              }

              if (item.type === 'regular' && item.need && item.index !== undefined) {
                const need = item.need
                const index = item.index
                const isPartnerNeed = getPartnerAndPackageByName(need.title.split(' (')[0]) !== undefined

                return (
                  <div
                    key={index}
                    className="flex flex-col 2s:flex-row items-start gap-4 2s:items-end w-full bg-gray-50 p-2 rounded-md 2s:bg-transparent 2s:p-0 2s:rounded-none"
                  >
                    <div className="w-full">
                      <Label>Costul #{index + 1}</Label>
                      <Input
                        value={need.title}
                        onChange={(e) => updateNeed(index, 'title', e.target.value)}
                        placeholder="Ex: Bilete avion București-Madrid (dus-întors)"
                        className="mt-1 w-full 2s:w-full"
                        required
                        disabled={isPartnerNeed}
                      />
                    </div>
                    <div className="w-full 2s:w-32">
                      <Label>Sumă (EUR)</Label>
                      <Input
                        type="number"
                        value={need.amountCents / 100 || ''}
                        onChange={(e) => updateNeed(index, 'amountCents', e.target.value)}
                        placeholder="0"
                        className="mt-1 w-full 2s:w-auto"
                        min="0"
                        max="10000"
                        required
                        disabled={isPartnerNeed}
                      />
                    </div>
                    <Button type="button" variant="ghost" onClick={() => removeNeed(index)} className="mb-1">
                      <Trash2 className="h-15 w-15 2s:w-4 2s:h-4" />
                      <span className="2s:hidden inline-block ml-2">Șterge</span>
                    </Button>
                  </div>
                )
              }

              return null
            })
          })()}

          <Button type="button" variant="outline" onClick={addNeed} className="w-full" disabled={needs.length >= 10}>
            <Plus className="h-4 w-4 mr-2" />
            Adaugă costuri
          </Button>

          {/* Budget Error Display */}
          {budgetError && (
            <div className="text-sm text-red-500 mt-2 p-2 bg-red-50 border border-red-200 rounded-md">
              {budgetError}
            </div>
          )}

          {/* Specialist Recommendations */}
          <SpecialistRecommendations
            partnerQuantities={partnerQuantities}
            onQuantityChange={handleQuantityChange}
            className="mt-6"
          />

          {/* Platform Fee Calculator */}
          {needs.length > 0 && (
            <Card className="bg-gray-50">
              <CardHeader>
                <CardTitle className="text-lg">Calculator de taxe</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span>Obiectivul tău:</span>
                  <span className="font-medium">{totalAmountEUR.toFixed(2)} EUR</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxa platformei (20%):</span>
                  <span className="font-medium">{platformFeeEUR.toFixed(2)} EUR</span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between font-bold">
                    <span>Total pentru susținători:</span>
                    <span>{totalForSupportersEUR.toFixed(2)} EUR</span>
                  </div>
                </div>
                {(totalAmount < 30000 || totalAmount > 1000000) && (
                  <p className="text-sm text-red-600 mt-2">Suma totală trebuie să fie între 300 și 10.000 EUR</p>
                )}
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      {/* Info Section */}
      <div className="bg-orange-50 p-4 rounded-lg">
        <p className="text-sm">
          <strong>Info:</strong>{' '}
          {campaign.status === 'approved' && !campaign.isRunning
            ? 'Prin salvarea modificărilor, campania va fi trimisă din nou spre aprobare. Echipa noastră va revizui modificările înainte ca campania să poată începe. Vei primi un email cu statusul campaniei în maxim 48 de ore.'
            : campaign.status === 'draft'
              ? 'Campania va fi salvată dar nu și trimisă spre aprobare. După ce salvezi această campanie, o mai poți modifica dacă dorești. Când ești pregătit/pregătită, o poți trimite spre aprobare.'
              : 'Campania va fi salvată cu modificările tale. Dacă statusul se schimbă la "În aprobare", echipa noastră va revizui modificările. Vei primi un email cu statusul campaniei în maxim 48 de ore.'}
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <Button type="submit" disabled={isPending}>
          {isPending ? 'Se salvează...' : 'Salvează modificările'}
        </Button>
        <Button type="button" variant="outline" asChild>
          <Link href="/dashboard/athlete/campaigns">Anulează</Link>
        </Button>
      </div>
    </form>
  )
}
