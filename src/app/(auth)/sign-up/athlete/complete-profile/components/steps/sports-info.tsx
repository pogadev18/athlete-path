'use client'

import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { ProfileCompletionData } from '../complete-profile-content'
import { useServerAction } from 'zsa-react'
import { updateProfileAction } from '../../actions'
import { LoaderButton } from '@/components/loader-button'
import { useState } from 'react'

const SPORTS = [
  'Atletism',
  'Baschet',
  'Box',
  'Canotaj',
  'Ciclism',
  'Fotbal',
  'Gimnastică',
  'Handbal',
  'Înot',
  'Judo',
  'Kickbox',
  'MMA',
  'Lupte',
  'Scrimă',
  'Tenis',
  'Tenis de masă',
  'Volei',
  'Echitație',
  'Altul'
]

const ROMANIAN_CITIES = [
  'București',
  'Cluj-Napoca',
  'Timișoara',
  'Iași',
  'Constanța',
  'Craiova',
  'Brașov',
  'Galați',
  'Ploiești',
  'Oradea',
  'Brăila',
  'Arad',
  'Pitești',
  'Sibiu',
  'Bacău',
  'Târgu Mureș',
  'Baia Mare',
  'Buzău',
  'Botoșani',
  'Satu Mare',
  'Râmnicu Vâlcea',
  'Drobeta-Turnu Severin',
  'Suceava',
  'Focșani',
  'Târgu Jiu',
  'Bistrița',
  'Tulcea',
  'Reșița',
  'Slatina',
  'Călărași',
  'Hunedoara',
  'Giurgiu',
  'Roman',
  'Deva',
  'Alba Iulia',
  'Zalău',
  'Sfântu Gheorghe',
  'Slobozia',
  'Alexandria',
  'Târgoviște',
  'Miercurea Ciuc',
  'Vaslui'
]

const sportsInfoSchema = z.object({
  sport: z.string().min(1, 'Selectează un sport'),
  customSport: z.string().optional(),
  city: z.string().min(1, 'Selectează orașul'),
  clubAffiliation: z.string().optional()
}).refine((data) => {
  if (data.sport === 'Altul' && !data.customSport) {
    return false
  }
  return true
}, {
  message: 'Te rog specifică sportul practicat',
  path: ['customSport']
})

interface SportsInfoStepProps {
  data: Partial<ProfileCompletionData>
  updateData: (data: Partial<ProfileCompletionData>) => void
  onNext: () => void
  onBack: () => void
  isMinor: boolean
}

export default function SportsInfoStep({ data, updateData, onNext, onBack, isMinor }: SportsInfoStepProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const { execute } = useServerAction(updateProfileAction, {
    onSuccess() {
      onNext()
      setIsSubmitting(false)
    },
    onError() {
      setIsSubmitting(false)
    }
  })

  const form = useForm<z.infer<typeof sportsInfoSchema>>({
    resolver: zodResolver(sportsInfoSchema),
    defaultValues: {
      sport: data.sport || '',
      customSport: '',
      city: data.city || '',
      clubAffiliation: data.clubAffiliation || ''
    }
  })

  const watchedSport = form.watch('sport')

  async function onSubmit(values: z.infer<typeof sportsInfoSchema>) {
    setIsSubmitting(true)
    
    const updates = {
      sport: values.sport === 'Altul' ? values.customSport! : values.sport,
      city: values.city,
      clubAffiliation: values.clubAffiliation
    }
    
    updateData(updates)
    await execute(updates)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
          <h3>Informații Sportive</h3>

          <div className="grid md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="sport"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sport practicat</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selectează sportul" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {SPORTS.map((sport) => (
                        <SelectItem key={sport} value={sport}>
                          {sport}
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
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Oraș</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selectează orașul" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {ROMANIAN_CITIES.map((city) => (
                        <SelectItem key={city} value={city}>
                          {city}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {watchedSport === 'Altul' && (
            <FormField
              control={form.control}
              name="customSport"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Specifică sportul practicat</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Ex: Parkour, Kite Surfing, etc." />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          <FormField
            control={form.control}
            name="clubAffiliation"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Club sportiv (opțional)</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="CSM București" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex justify-between">
          <Button 
            type="button" 
            variant="outline" 
            onClick={onBack}
            disabled={isSubmitting}
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Înapoi
          </Button>
          <LoaderButton 
            type="submit" 
            size="lg" 
            isLoading={isSubmitting}
          >
            {isMinor ? 'Continuă' : 'Finalizează'}
            <ChevronRight className="ml-2 h-4 w-4" />
          </LoaderButton>
        </div>
      </form>
    </Form>
  )
}