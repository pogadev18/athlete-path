'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { updateCampaignAction, saveCampaignDraftAction } from '../../../actions'
import { useServerAction } from 'zsa-react'
import { toast } from 'sonner'
import { format } from 'date-fns'
import { CalendarIcon, Plus, Trash2, ChevronDownIcon, ChevronUpIcon } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Calendar } from '@/components/ui/calendar'
import { cn } from '@/lib/utils'
import { ro } from 'date-fns/locale'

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
    needs: Array<{
      id: number
      title: string
      amountCents: number
    }>
  }
}

export function CampaignEditForm({ campaign }: CampaignEditFormProps) {
  const router = useRouter()
  const [showAutoSaveNotice, setShowAutoSaveNotice] = useState(false)

  // Initialize state with campaign data
  const [title, setTitle] = useState(campaign.title)
  const [objective, setObjective] = useState(campaign.objective)
  const [titleError, setTitleError] = useState('')
  const [objectiveError, setObjectiveError] = useState('')
  const [startDate, setStartDate] = useState<Date>(new Date(campaign.startDate))
  const [endDate, setEndDate] = useState<Date>(new Date(campaign.endDate))
  const [showExample, setShowExample] = useState(false)
  const [needs, setNeeds] = useState(
    campaign.needs.map((need) => ({
      title: need.title,
      amountCents: need.amountCents
    }))
  )

  const { execute: updateCampaign, isPending } = useServerAction(updateCampaignAction, {
    onSuccess: () => {
      toast.success('Campania a fost actualizată cu succes!')
      router.push('/dashboard/athlete/campaigns')
    },
    onError: ({ err }) => {
      toast.error(err.message || 'A apărut o eroare')
    }
  })

  // Setup draft auto-saving action
  const { execute: saveDraft, isPending: isSaving } = useServerAction(saveCampaignDraftAction, {
    onSuccess: () => {
      // Show auto-save notice briefly
      setShowAutoSaveNotice(true)
      const hideTimer = setTimeout(() => setShowAutoSaveNotice(false), 2000)
      return () => clearTimeout(hideTimer)
    },
    onError: ({ err }) => {
      console.error('Auto-save failed:', err.message)
      // Don't show error toast for auto-save failures to avoid spam
    }
  })

  // Auto-save to database whenever form data changes (with debounce)
  useEffect(() => {
    const saveTimer = setTimeout(() => {
      // Only auto-save if we have meaningful data changes
      if (campaign.status === 'draft' || campaign.status === 'rejected') {
        saveDraft({
          campaignId: campaign.campaignId,
          title,
          objective,
          startDate,
          endDate,
          needs
        })
      }
    }, 2000) // Debounce for 2s

    return () => clearTimeout(saveTimer)
  }, [title, objective, startDate, endDate, needs, campaign.campaignId, campaign.status, saveDraft])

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
    if (value.length > 650) {
      setObjectiveError('Descrierea nu poate avea mai mult de 650 de caractere')
      return false
    }
    setObjectiveError('')
    return true
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // For draft campaigns, allow saving with minimal data
    if (campaign.status === 'draft' || campaign.status === 'rejected') {
      // Only validate that we have at least a title
      if (!title || title.trim().length === 0) {
        toast.error('Te rugăm să adaugi cel puțin un titlu')
        return
      }

      // Save whatever data we have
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

    // For non-draft campaigns, keep strict validation
    const isTitleValid = validateTitle(title)
    const isObjectiveValid = validateObjective(objective)

    if (!isTitleValid || !isObjectiveValid) {
      return
    }

    if (needs.length === 0) {
      toast.error('Te rugăm să adaugi cel puțin un element de buget')
      return
    }

    const totalAmount = needs.reduce((sum, need) => sum + need.amountCents, 0)
    if (totalAmount < 30000 || totalAmount > 1000000) {
      toast.error('Suma totală trebuie să fie între 300 și 10.000 EUR')
      return
    }

    // Submit update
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
  }

  const addNeed = () => {
    if (needs.length >= 10) {
      toast.error('Poți adăuga maximum 10 elemente de buget')
      return
    }
    setNeeds([...needs, { title: '', amountCents: 0 }])
  }

  const removeNeed = (index: number) => {
    setNeeds(needs.filter((_, i) => i !== index))
  }

  const updateNeed = (index: number, field: 'title' | 'amountCents', value: string | number) => {
    const updatedNeeds = [...needs]
    if (field === 'title') {
      updatedNeeds[index].title = value as string
    } else {
      const cents = Math.round((parseFloat(value as string) || 0) * 100)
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
      {/* Auto-save notice */}
      {showAutoSaveNotice && (
        <div className="fixed top-20 right-4 z-50 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-2 rounded-lg shadow-md text-sm">
            ✓ Salvat automat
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
              placeholder="Ex: Participare la Campionatul European de Atletism 2025"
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
              placeholder="Ex: Sunt Maria Popescu, atletă de 16 ani din București. Am nevoie de sprijin pentru a putea participa la Campionatul European de Juniori din iulie 2024..."
              className={`mt-1 ${objectiveError ? 'border-red-500' : ''}`}
              rows={10}
              required
            />
            <div className="flex justify-between text-sm text-muted-foreground mt-1">
              <span>{objectiveError ? <span className="text-red-500">{objectiveError}</span> : ''}</span>
              <span>{objective.length}/650</span>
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
                  <strong>Exemplu:</strong> Sunt Andrei Ionescu, înotător de 14 ani din Cluj-Napoca și practic acest
                  sport de la vârsta de 6 ani. Mă antrenez zilnic cu pasiune și am obținut deja mai multe medalii la
                  nivel național. În această vară, am fost selecționat să reprezint România la Cupa Balcanică din
                  Turcia, o competiție extrem de importantă pentru parcursul meu sportiv. Pentru a putea participa, am
                  nevoie de sprijin financiar pentru acoperirea cheltuielilor de transport, cazare și taxă de înscriere.
                  Cu ajutorul tău, pot transforma acest vis în realitate și pot face un pas important spre performanță
                  internațională. Îți mulțumesc pentru susținere!
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="startDate">Data de început</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full justify-start text-left font-normal mt-1',
                      !startDate && 'text-muted-foreground'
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
                    onSelect={(date) => date && setStartDate(date)}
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
                      !endDate && 'text-muted-foreground'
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
                    onSelect={(date) => date && setEndDate(date)}
                    initialFocus
                    locale={ro}
                    disabled={(date) => date < startDate}
                  />
                </PopoverContent>
              </Popover>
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
          {needs.map((need, index) => (
            <div key={index} className="flex gap-4 items-end">
              <div className="flex-1">
                <Label>Costul #{index + 1}</Label>
                <Input
                  value={need.title}
                  onChange={(e) => updateNeed(index, 'title', e.target.value)}
                  placeholder="Ex: Taxă de participare"
                  className="mt-1"
                  required
                />
              </div>
              <div className="w-32">
                <Label>Sumă (EUR)</Label>
                <Input
                  type="number"
                  value={need.amountCents / 100 || ''}
                  onChange={(e) => updateNeed(index, 'amountCents', e.target.value)}
                  placeholder="0"
                  className="mt-1"
                  min="0"
                  step="0.01"
                  required
                />
              </div>
              <Button type="button" variant="ghost" size="icon" onClick={() => removeNeed(index)} className="mb-1">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}

          <Button type="button" variant="outline" onClick={addNeed} className="w-full" disabled={needs.length >= 10}>
            <Plus className="h-4 w-4 mr-2" />
            Adaugă costuri
          </Button>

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
          <strong>Info:</strong> Campania va fi salvată dar nu și trimisă spre aprobare. După ce salvezi această
          campanie, o mai poți modifica dacă dorești. Când ești pregătit/pregătită, o poți trimite spre aprobare.
          Aceasta va fi revizuită de echipa noastră. Vei primi un email cu statusul campaniei în maxim 48 de ore.
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push('/dashboard/athlete/campaigns')}
          disabled={isPending}
        >
          Anulează
        </Button>
        <Button type="submit" disabled={isPending}>
          {isPending ? 'Se salvează...' : 'Salvează modificările'}
        </Button>
      </div>
    </form>
  )
}
