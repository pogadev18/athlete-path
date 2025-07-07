'use client'

import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { CalendarIcon, ChevronRight } from 'lucide-react'
import { format, subYears, differenceInYears } from 'date-fns'
import { ro } from 'date-fns/locale'
import { cn } from '@/lib/utils'
import { AthleteRegistrationData } from '../page'
import { useEffect } from 'react'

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

const personalInfoSchema = z
  .object({
    email: z.string().email('Email-ul nu este valid'),
    password: z
      .string()
      .min(8, 'Parola trebuie să aibă cel puțin 8 caractere')
      .refine((val) => !val.includes(' '), {
        message: 'Parola nu poate conține spații'
      }),
    passwordConfirmation: z.string().min(8, 'Confirmarea parolei trebuie să aibă cel puțin 8 caractere'),
    fullName: z
      .string()
      .min(5, 'Numele complet trebuie să aibă cel puțin 5 caractere')
      .regex(/^[a-zA-ZăâîșțĂÂÎȘȚ\s-]+$/, 'Numele poate conține doar litere, spații și cratimă'),
    dateOfBirth: z.date({
      required_error: 'Data nașterii este obligatorie'
    }),
    phone: z
      .string()
      .regex(/^(\+40|0)?[0-9]{9,10}$/, 'Numărul de telefon nu este valid')
      .transform((val) => {
        // Format to Romanian phone number
        if (val.startsWith('+40')) return val
        if (val.startsWith('0')) return '+4' + val
        return '+40' + val
      }),
    sport: z.string().min(1, 'Selectează un sport'),
    country: z.string().default('Romania'),
    city: z.string().min(1, 'Selectează orașul'),
    clubAffiliation: z.string().optional(),
    parentEmail: z.string().email('Email-ul părintelui nu este valid').optional().or(z.literal('')),
    parentPhone: z
      .string()
      .regex(/^(\+40|0)?[0-9]{9,10}$/, 'Numărul de telefon nu este valid')
      .transform((val) => {
        if (!val) return val
        if (val.startsWith('+40')) return val
        if (val.startsWith('0')) return '+4' + val
        return '+40' + val
      })
      .optional()
      .or(z.literal(''))
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: 'Parolele nu se potrivesc',
    path: ['passwordConfirmation']
  })
  .refine(
    (data) => {
      const age = differenceInYears(new Date(), data.dateOfBirth)
      if (age < 18 && !data.parentEmail) {
        return false
      }
      return true
    },
    {
      message: 'Email-ul părintelui este obligatoriu pentru minorii sub 18 ani',
      path: ['parentEmail']
    }
  )
  .refine(
    (data) => {
      const age = differenceInYears(new Date(), data.dateOfBirth)
      if (age < 18 && data.parentEmail === data.email) {
        return false
      }
      return true
    },
    {
      message: 'Email-ul părintelui trebuie să fie diferit de email-ul sportivului',
      path: ['parentEmail']
    }
  )

interface PersonalInfoStepProps {
  data: Partial<AthleteRegistrationData>
  updateData: (data: Partial<AthleteRegistrationData>) => void
  onNext: () => void
  onBack: () => void
}

export default function PersonalInfoStep({ data, updateData, onNext }: PersonalInfoStepProps) {
  const form = useForm<z.infer<typeof personalInfoSchema>>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      email: data.email || '',
      password: data.password || '',
      passwordConfirmation: data.passwordConfirmation || '',
      fullName: data.fullName || '',
      dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
      phone: data.phone || '',
      sport: data.sport || '',
      country: data.country || 'Romania',
      city: data.city || '',
      clubAffiliation: data.clubAffiliation || '',
      parentEmail: data.parentEmail || '',
      parentPhone: data.parentPhone || ''
    }
  })

  const watchedDateOfBirth = form.watch('dateOfBirth')
  const isMinor = watchedDateOfBirth ? differenceInYears(new Date(), watchedDateOfBirth) < 18 : false

  function onSubmit(values: z.infer<typeof personalInfoSchema>) {
    updateData({
      ...values,
      dateOfBirth: values.dateOfBirth.toISOString()
    })
    onNext()
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-6">
          {/* Account Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Informații Cont</h3>

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input {...field} type="email" placeholder="exemplu@gmail.com" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Parolă</FormLabel>
                    <FormControl>
                      <Input {...field} type="password" placeholder="********" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="passwordConfirmation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirmă parola</FormLabel>
                    <FormControl>
                      <Input {...field} type="password" placeholder="********" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Informații Personale</h3>

            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nume complet</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Ion Popescu" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="dateOfBirth"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Data nașterii</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            className={cn('w-full pl-3 text-left font-normal', !field.value && 'text-muted-foreground')}
                          >
                            {field.value ? (
                              format(field.value, 'd MMMM yyyy', { locale: ro })
                            ) : (
                              <span>Selectează data</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date > new Date() || date < subYears(new Date(), 100)}
                          initialFocus
                          captionLayout="dropdown-buttons"
                          fromYear={1924}
                          toYear={new Date().getFullYear() - 9}
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Număr de telefon</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="0722123456" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          {/* Sports Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Informații Sportive</h3>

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

          {/* Parent Information (for minors) */}
          {isMinor && (
            <div className="space-y-4 p-4 bg-muted rounded-lg">
              <h3 className="text-lg font-semibold">Informații Părinte/Tutore</h3>
              <p className="text-sm text-muted-foreground">
                Pentru sportivii minori este necesară aprobarea părintelui sau tutorelui legal.
              </p>

              <FormField
                control={form.control}
                name="parentEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email părinte/tutore</FormLabel>
                    <FormControl>
                      <Input {...field} type="email" placeholder="parinte@gmail.com" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="parentPhone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Telefon părinte/tutore (opțional)</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="0722123456" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}
        </div>

        <div className="flex justify-end">
          <Button type="submit" size="lg">
            Continuă
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </form>
    </Form>
  )
}
