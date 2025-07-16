'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { CalendarIcon } from 'lucide-react'
import { format } from 'date-fns'
import { ro } from 'date-fns/locale'
import { cn } from '@/lib/utils'
import { CampaignFormData } from './campaign-creation-form'

interface CampaignObjectiveStepProps {
  data: CampaignFormData
  updateData: (updates: Partial<CampaignFormData>) => void
  onNext: () => void
}

export function CampaignObjectiveStep({ data, updateData, onNext }: CampaignObjectiveStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateStep = () => {
    const newErrors: Record<string, string> = {}

    if (!data.objective.trim()) {
      newErrors.objective = 'Obiectivul este obligatoriu'
    } else if (data.objective.length < 10) {
      newErrors.objective = 'Obiectivul trebuie să aibă cel puțin 10 caractere'
    } else if (data.objective.length > 200) {
      newErrors.objective = 'Obiectivul nu poate avea mai mult de 200 de caractere'
    }

    if (!data.startDate) {
      newErrors.startDate = 'Data de început este obligatorie'
    }

    if (!data.endDate) {
      newErrors.endDate = 'Data de sfârșit este obligatorie'
    } else if (data.endDate <= data.startDate) {
      newErrors.endDate = 'Data de sfârșit trebuie să fie după data de început'
    } else {
      const diffDays = Math.ceil((data.endDate.getTime() - data.startDate.getTime()) / (1000 * 60 * 60 * 24))
      if (diffDays < 21) {
        newErrors.endDate = 'Campania trebuie să dureze cel puțin 21 de zile'
      } else if (diffDays > 180) {
        newErrors.endDate = 'Campania nu poate dura mai mult de 180 de zile'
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
        <h3>Obiectivul Campaniei</h3>
        <p>Definește scopul campaniei tale și perioada de desfășurare</p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Objective */}
        <div className="space-y-2">
          <Label htmlFor="objective">
            Obiectiv <span className="text-red-500">*</span>
          </Label>
          <Textarea
            id="objective"
            placeholder="Exemplu: Sprijin pentru echipament sportiv și participarea la competiții"
            value={data.objective}
            onChange={(e) => updateData({ objective: e.target.value })}
            className={cn(errors.objective && 'border-red-500')}
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{errors.objective && <span className="text-red-500">{errors.objective}</span>}</span>
            <span>{data.objective.length}/200</span>
          </div>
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
                disabled={(date) => date < new Date()}
                initialFocus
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
