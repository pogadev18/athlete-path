'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { CalendarIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react'
import { format } from 'date-fns'
import { ro } from 'date-fns/locale'
import { cn } from '@/lib/utils'
import { env } from '@/env'
import { CampaignFormData } from './campaign-creation-form'

interface CampaignObjectiveStepProps {
  data: CampaignFormData
  updateData: (updates: Partial<CampaignFormData>) => void
  onNext: () => void
}

export function CampaignObjectiveStep({ data, updateData, onNext }: CampaignObjectiveStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showExample, setShowExample] = useState(false)

  // Check if date validation should be disabled (for development/testing)
  const isDateValidationDisabled =
    env.NEXT_PUBLIC_DISABLE_CAMPAIGN_DATE_VALIDATION === 'true' || env.NEXT_PUBLIC_APP_ENV === 'local'

  const validateStep = () => {
    const newErrors: Record<string, string> = {}

    if (!data.title.trim()) {
      newErrors.title = 'Titlul este obligatoriu'
    } else if (data.title.length < 5) {
      newErrors.title = 'Titlul trebuie să aibă cel puțin 5 caractere'
    } else if (data.title.length > 60) {
      newErrors.title = 'Titlul nu poate avea mai mult de 60 de caractere'
    }

    if (!data.objective.trim()) {
      newErrors.objective = 'Descrierea este obligatorie'
    } else if (data.objective.length < 150) {
      newErrors.objective = 'Descrierea trebuie să aibă cel puțin 150 de caractere'
    } else if (data.objective.length > 1450) {
      newErrors.objective = 'Descrierea nu poate avea mai mult de 1450 de caractere'
    }

    if (!data.startDate) {
      newErrors.startDate = 'Data de început este obligatorie'
    } else if (!isDateValidationDisabled) {
      // Check if start date is at least 7 days from today (only if validation is enabled)
      const today = new Date()
      const sevenDaysFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
      if (data.startDate < sevenDaysFromNow) {
        newErrors.startDate =
          'Campania poate să înceapă peste minimum 7 zile. Aceasta necesită aprobare din partea echipei și este recomandat să aibă o perioadă de pre-lansare'
      }
    }

    if (!data.endDate) {
      newErrors.endDate = 'Data de sfârșit este obligatorie'
    } else if (data.endDate <= data.startDate) {
      newErrors.endDate = 'Data de sfârșit trebuie să fie după data de început'
    } else {
      const diffDays = Math.ceil((data.endDate.getTime() - data.startDate.getTime()) / (1000 * 60 * 60 * 24))
      if (diffDays < 30) {
        newErrors.endDate = 'Campania trebuie să dureze cel puțin 30 de zile'
      } else if (diffDays > 45) {
        newErrors.endDate = 'Campania nu poate dura mai mult de 45 de zile'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep()) {
      onNext()
    }
  }

  return (
    <Card>
      <CardHeader>
        <h3>Titlul și obiectivul campaniei</h3>
        <p>Definește titlul, scopul campaniei tale și perioada de desfășurare</p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Title */}
        <div className="space-y-2">
          <Label htmlFor="title">
            Titlul campaniei <span className="text-red-500">*</span>
          </Label>
          <Input
            id="title"
            placeholder="Ex: Ajută-mă să ajung la campionatul European!"
            value={data.title}
            onChange={(e) => updateData({ title: e.target.value })}
            className={cn(errors.title && 'border-red-500')}
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{errors.title && <span className="text-red-500">{errors.title}</span>}</span>
            <span>{data.title.length}/60</span>
          </div>
        </div>

        {/* Objective */}
        {/* Objective */}
        <div className="space-y-2">
          <Label htmlFor="objective">
            Descriere detaliată <span className="text-red-500">*</span>
          </Label>
          <Textarea
            id="objective"
            placeholder="Vezi exemplu mai jos..."
            value={data.objective}
            onChange={(e) => updateData({ objective: e.target.value })}
            className={cn(errors.objective && 'border-red-500', 'min-h-80 m:min-h-50 resize-none')}
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{errors.objective ? <span className="text-red-500">{errors.objective}</span> : ''}</span>
            <span>{data.objective.length}/1450</span>
          </div>
          <p>
            <strong>Notă:</strong> Descrie cine ești, ce sport practici sau ce obiective ai. O descriere detaliată
            crește șansele de a primi susținere.
          </p>

          {/* Toggle example */}
          <button
            type="button"
            onClick={() => setShowExample((prev) => !prev)}
            className="text-primaryOrange hover:underline flex items-center text-sm"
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
            <div className="mt-2 p-3 border rounded-md text-sm">
              <p>
                <strong>Exemplu:</strong> Sunt Maria Popescu, am 15 ani și sunt înotătoare la CSM Cluj. În 3 ani am
                câștigat 12 medalii naționale și sunt prima junioare din Cluj care înoată 100m liber sub 57 secunde.
                Tocmai m-am calificat pentru Campionatul European de Juniori! Am obținut locul 2 la Naționale și bronz
                la Balcaniade. Mă antrenez 11 sesiuni pe săptămână - dimineața la 5:30 în bazin, seara pregătire fizică
                până la 20:00. Campionatul are loc la Belgrad, Serbia - complexul Milan Gale Muškatirović, unde se vor
                întrece 600 dintre cei mai buni înotători juniori din 45 de țări. Este șansa mea de a concura cu
                viitoarele vedete mondiale. Competiția are loc în 2-7 iulie 2025 iar cantonamentul pregătitor începe în
                martie. Trebuie să confirm participarea până pe 15 mai. Fiecare zi de antrenament contează! Vreau să fiu
                prima medaliată română la Europene după 15 ani. Să demonstrez că poți ajunge departe chiar dacă te
                antrenezi într-un bazin construit în 1970. Succesul meu poate inspira mii de copii români și atrage
                resurse către sportul juvenil. Fondurile acoperă: transport și cazare, taxe participare, echipament
                competițional și cantonament. Veți primi updates săptămânale și filmulețe de la competiție și rapoarte
                transparente despre fiecare leu investit. Împreună putem demonstra că talentul românesc nu are limite!
                Fiecare contribuție, oricât de mică, mă apropie de podium. Alăturați-vă echipei mele și să facem România
                mândră!
              </p>
            </div>
          )}
        </div>

        {/* Start Date */}
        <div className="space-y-2">
          <Label>
            Data de început <span className="text-red-500">*</span>
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  'w-full justify-start text-left font-normal',
                  !data.startDate && 'text-muted-foreground',
                  errors.startDate && 'border-red-500'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {data.startDate ? format(data.startDate, 'PPP', { locale: ro }) : 'Selectează data'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={data.startDate}
                onSelect={(date) => date && updateData({ startDate: date })}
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
          {errors.startDate && <p className="text-sm text-red-500">{errors.startDate}</p>}
        </div>

        {/* End Date */}
        <div className="space-y-2">
          <Label>
            Data de sfârșit <span className="text-red-500">*</span>
          </Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  'w-full justify-start text-left font-normal',
                  !data.endDate && 'text-muted-foreground',
                  errors.endDate && 'border-red-500'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {data.endDate ? format(data.endDate, 'PPP', { locale: ro }) : 'Selectează data'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 min-w-[300px]" align="start">
              <Calendar
                mode="single"
                selected={data.endDate}
                onSelect={(date) => date && updateData({ endDate: date })}
                disabled={(date) => date <= data.startDate}
                initialFocus
                locale={ro}
              />
            </PopoverContent>
          </Popover>
          {errors.endDate && <p className="text-sm text-red-500">{errors.endDate}</p>}
          {data.startDate && data.endDate && data.endDate > data.startDate && (
            <p>
              Durata campaniei: {Math.ceil((data.endDate.getTime() - data.startDate.getTime()) / (1000 * 60 * 60 * 24))}{' '}
              zile
            </p>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-end">
          <Button onClick={handleNext}>Continuă</Button>
        </div>
      </CardContent>
    </Card>
  )
}
