'use client'

import { useState } from 'react'
import { z } from 'zod'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent } from '@/components/ui/card'
import { ChevronLeft, ChevronRight, Plus, Trash2, Trophy } from 'lucide-react'
import { AthleteRegistrationData } from '../page'

const achievementSchema = z.object({
  competitionName: z.string().min(3, 'Numele competiției trebuie să aibă cel puțin 3 caractere'),
  year: z.number().min(2000).max(new Date().getFullYear()),
  category: z.string().min(2, 'Categoria trebuie să aibă cel puțin 2 caractere'),
  place: z.number().min(1).max(50),
  additionalInfo: z.string().max(50, 'Informațiile adiționale pot avea maxim 50 de caractere').optional()
})

const achievementsSchema = z.object({
  achievements: z.array(achievementSchema).min(1, 'Trebuie să adaugi cel puțin o realizare sportivă')
})

interface AchievementsStepProps {
  data: Partial<AthleteRegistrationData>
  updateData: (data: Partial<AthleteRegistrationData>) => void
  onNext: () => void
  onBack: () => void
}

export default function AchievementsStep({ data, updateData, onNext, onBack }: AchievementsStepProps) {
  const form = useForm<z.infer<typeof achievementsSchema>>({
    resolver: zodResolver(achievementsSchema),
    defaultValues: {
      achievements: data.achievements || [
        {
          competitionName: '',
          year: new Date().getFullYear(),
          category: '',
          place: 1,
          additionalInfo: ''
        }
      ]
    }
  })

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'achievements'
  })

  function onSubmit(values: z.infer<typeof achievementsSchema>) {
    updateData(values)
    onNext()
  }

  function addAchievement() {
    if (fields.length < 10) {
      append({
        competitionName: '',
        year: new Date().getFullYear(),
        category: '',
        place: 1,
        additionalInfo: ''
      })
    }
  }

  // Generate year options for the last 10 years
  const yearOptions = Array.from({ length: 11 }, (_, i) => new Date().getFullYear() - i)

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              Realizări Sportive
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Adaugă cel puțin o realizare sportivă. Poți adăuga maximum 10 realizări.
            </p>
          </div>

          <div className="space-y-4">
            {fields.map((field, index) => (
              <Card key={field.id}>
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="font-medium">Realizare #{index + 1}</h4>
                    {fields.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => remove(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>

                  <div className="grid gap-4">
                    <FormField
                      control={form.control}
                      name={`achievements.${index}.competitionName`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Numele competiției</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Campionatul Național de Atletism" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid md:grid-cols-3 gap-4">
                      <FormField
                        control={form.control}
                        name={`achievements.${index}.year`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Anul</FormLabel>
                            <Select 
                              onValueChange={(value) => field.onChange(parseInt(value))} 
                              defaultValue={field.value?.toString()}
                            >
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Selectează anul" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {yearOptions.map((year) => (
                                  <SelectItem key={year} value={year.toString()}>
                                    {year}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`achievements.${index}.category`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Categoria</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="U18, Seniori, etc." />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name={`achievements.${index}.place`}
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Locul obținut</FormLabel>
                            <FormControl>
                              <Input 
                                {...field} 
                                type="number" 
                                min="1" 
                                max="50"
                                onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name={`achievements.${index}.additionalInfo`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Informații adiționale (opțional)</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              placeholder="Record personal, timp, etc." 
                              maxLength={50}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {fields.length < 10 && (
            <Button
              type="button"
              variant="outline"
              onClick={addAchievement}
              className="w-full"
            >
              <Plus className="mr-2 h-4 w-4" />
              Adaugă o altă realizare
            </Button>
          )}

          {fields.length >= 10 && (
            <p className="text-sm text-muted-foreground text-center">
              Ai adăugat numărul maxim de realizări (10)
            </p>
          )}
        </div>

        <div className="flex justify-between">
          <Button type="button" variant="outline" onClick={onBack}>
            <ChevronLeft className="mr-2 h-4 w-4" />
            Înapoi
          </Button>
          <Button type="submit">
            Continuă
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </form>
    </Form>
  )
}