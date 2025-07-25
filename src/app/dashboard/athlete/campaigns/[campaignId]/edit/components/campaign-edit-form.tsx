'use client'

import { useState } from 'react'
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
import { CalendarIcon, Plus, Trash2 } from 'lucide-react'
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
    needs: Array<{
      id: number
      title: string
      amountCents: number
    }>
  }
}

export function CampaignEditForm({ campaign }: CampaignEditFormProps) {
  const router = useRouter()

  console.log('campaing', campaign)

  // Initialize state with campaign data
  const [title, setTitle] = useState(campaign.title)
  const [objective, setObjective] = useState(campaign.objective)
  const [titleError, setTitleError] = useState('')
  const [objectiveError, setObjectiveError] = useState('')
  const [startDate, setStartDate] = useState<Date>(new Date(campaign.startDate))
  const [endDate, setEndDate] = useState<Date>(new Date(campaign.endDate))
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
    if (value.length < 150) {
      setObjectiveError('Descrierea trebuie să aibă cel puțin 150 de caractere')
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

    // Validate data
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

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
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
            <Label htmlFor="objective">Obiectiv</Label>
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

          {/* Total */}
          <div className="border-t pt-4">
            <div className="flex justify-between items-center text-lg font-semibold">
              <span>Total:</span>
              <span>{(totalAmount / 100).toFixed(2)} EUR</span>
            </div>
            {(totalAmount < 30000 || totalAmount > 1000000) && (
              <p className="text-sm text-red-600 mt-2">Suma totală trebuie să fie între 300 și 10.000 EUR</p>
            )}
          </div>
        </CardContent>
      </Card>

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
        <Button
          type="submit"
          disabled={isPending || needs.length === 0 || totalAmount < 30000 || totalAmount > 1000000}
        >
          {isPending ? 'Se salvează...' : 'Salvează modificările'}
        </Button>
      </div>
    </form>
  )
}
