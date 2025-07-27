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
import { CalendarIcon, Save, Download, Info } from 'lucide-react'
import { format, subYears, differenceInYears } from 'date-fns'
import { ro } from 'date-fns/locale'
import { cn } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { updatePersonalInfoAction } from '../actions'
import { useServerAction } from 'zsa-react'
import { toast } from 'sonner'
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

const createPersonalInfoSchema = (userEmail: string | null, userPhone: string | null | undefined) =>
  z
    .object({
      firstName: z
        .string()
        .min(2, 'Prenumele trebuie să aibă cel puțin 2 caractere')
        .regex(/^[a-zA-ZăâîșțĂÂÎȘȚ\s-]+$/, 'Prenumele poate conține doar litere, spații și cratimă'),
      lastName: z
        .string()
        .min(2, 'Numele de familie trebuie să aibă cel puțin 2 caractere')
        .regex(/^[a-zA-ZăâîșțĂÂÎȘȚ\s-]+$/, 'Numele de familie poate conține doar litere, spații și cratimă'),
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
      customSport: z.string().optional(),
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
        if (data.sport === 'Altul' && !data.customSport) {
          return false
        }
        return true
      },
      {
        message: 'Specificați sportul practicat',
        path: ['customSport']
      }
    )
    .refine(
      (data) => {
        const age = differenceInYears(new Date(), data.dateOfBirth)
        if (age < 18 && !data.parentPhone) {
          return false
        }
        return true
      },
      {
        message: 'Numărul de telefon al părintelui este obligatoriu pentru minorii sub 18 ani',
        path: ['parentPhone']
      }
    )
    .refine(
      (data) => {
        const age = differenceInYears(new Date(), data.dateOfBirth)
        if (age < 18 && data.parentEmail && data.parentEmail === userEmail) {
          return false
        }
        return true
      },
      {
        message: 'Email-ul părintelui trebuie să fie diferit de email-ul sportivului',
        path: ['parentEmail']
      }
    )
    .refine(
      (data) => {
        const age = differenceInYears(new Date(), data.dateOfBirth)
        if (age < 18 && data.phone && data.parentPhone === userPhone) {
          return false
        }
        return true
      },
      {
        message: 'Telefonul părintelui trebuie să fie diferit de telefonul sportivului',
        path: ['parentPhone']
      }
    )

interface PersonalInfoFormProps {
  user: {
    id: number
    email: string | null
    fullName?: string | null
    firstName?: string | null
    lastName?: string | null
    dateOfBirth?: Date | null
    phone?: string | null
    sport?: string | null
    city?: string | null
    country?: string | null
    clubAffiliation?: string | null
    parentEmail?: string | null
    parentPhone?: string | null
  }
}

export function PersonalInfoForm({ user }: PersonalInfoFormProps) {
  const [showCustomSport, setShowCustomSport] = useState(false)

  const { execute, isPending } = useServerAction(updatePersonalInfoAction, {
    onSuccess: () => {
      toast.success('Informațiile personale au fost actualizate cu succes!')
    },
    onError: ({ err }) => {
      toast.error(err.message || 'Eroare la actualizarea informațiilor')
    }
  })

  const personalInfoSchema = createPersonalInfoSchema(user.email, user.phone)

  // Split fullName into firstName and lastName if available
  const getFirstName = () => {
    if (user.firstName) return user.firstName
    if (user.fullName) {
      const parts = user.fullName.split(' ')
      return parts[0] || ''
    }
    return ''
  }

  const getLastName = () => {
    if (user.lastName) return user.lastName
    if (user.fullName) {
      const parts = user.fullName.split(' ')
      return parts.slice(1).join(' ') || ''
    }
    return ''
  }

  const form = useForm<z.infer<typeof personalInfoSchema>>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      firstName: getFirstName(),
      lastName: getLastName(),
      dateOfBirth: user.dateOfBirth ? new Date(user.dateOfBirth) : undefined,
      phone: user.phone || '',
      sport: user.sport || '',
      customSport: '',
      country: user.country || 'Romania',
      city: user.city || '',
      clubAffiliation: user.clubAffiliation || '',
      parentEmail: user.parentEmail || '',
      parentPhone: user.parentPhone || ''
    }
  })

  const watchedDateOfBirth = form.watch('dateOfBirth')
  const watchedSport = form.watch('sport')
  const isMinor = watchedDateOfBirth ? differenceInYears(new Date(), watchedDateOfBirth) < 18 : false

  // Show custom sport field when "Altul" is selected
  if (watchedSport === 'Altul' && !showCustomSport) {
    setShowCustomSport(true)
  } else if (watchedSport !== 'Altul' && showCustomSport) {
    setShowCustomSport(false)
    form.setValue('customSport', '')
  }

  function onSubmit(values: z.infer<typeof personalInfoSchema>) {
    execute({
      firstName: values.firstName,
      lastName: values.lastName,
      dateOfBirth: values.dateOfBirth.toISOString(),
      phone: values.phone,
      sport: values.sport === 'Altul' ? values.customSport! : values.sport,
      city: values.city,
      country: values.country,
      clubAffiliation: values.clubAffiliation || undefined,
      parentEmail: values.parentEmail || undefined,
      parentPhone: values.parentPhone || undefined
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card className="consent-docs">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">Documente de consimțământ</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Important:</strong> Documentele de consimțământ sunt obligatorii și trebuie să fie semnate și
                trimise la <strong>contact@athletepath.pro</strong> cu subiectul:
                <strong>
                  {' '}
                  "Formular consimțământ -{' '}
                  {`${form.watch('firstName')} ${form.watch('lastName')}`.trim() || 'NUME_ATLET'}"
                </strong>
              </AlertDescription>
            </Alert>

            <div className="grid m:grid-cols-2 gap-4">
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => {
                  window.open(
                    `${process.env.NEXT_PUBLIC_R2_ASSETS_BASE_URL || ''}/docs/formulare/formular_consimtamant_majori.docx`,
                    '_blank'
                  )
                }}
              >
                <Download className="mr-2 h-4 w-4" />
                Descarcă formular adulți
              </Button>

              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => {
                  window.open(
                    `${process.env.NEXT_PUBLIC_R2_ASSETS_BASE_URL || ''}/docs/formulare/formular_consimtamant_minori.docx`,
                    '_blank'
                  )
                }}
              >
                <Download className="mr-2 h-4 w-4" />
                Descarcă formular minori
              </Button>
            </div>

            <div>
              <p>• Pentru sportivii majori (18+ ani): descărcați și completați formularul pentru adulți</p>
              <p>• Pentru sportivii minori (sub 18 ani): descărcați și completați formularul pentru minori</p>
              <p>• Trimiteți formularul semnat la adresa de email menționată mai sus</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Informații Personale</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Email field - disabled */}
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input value={user.email || ''} disabled className="bg-gray-50" />
              </FormControl>
            </FormItem>

            {/* First and Last Name fields */}
            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Prenume *</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Ion" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nume de familie *</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Popescu" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="dateOfBirth"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Data nașterii *</FormLabel>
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
                      <PopoverContent className="w-auto p-0 min-w-[300px]" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date > new Date() || date < subYears(new Date(), 100)}
                          initialFocus
                          fromYear={1970}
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
                    <FormLabel>Număr de telefon *</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="0722123456" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Informații Sportive</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="sport"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sport practicat *</FormLabel>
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

              {showCustomSport && (
                <FormField
                  control={form.control}
                  name="customSport"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Specificați sportul *</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Numele sportului" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Oraș *</FormLabel>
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
          </CardContent>
        </Card>

        {isMinor && (
          <Card>
            <CardHeader>
              <CardTitle>Informații Părinte/Tutore</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600">
                Pentru sportivii minori este necesară aprobarea părintelui sau tutorelui legal.
              </p>

              <FormField
                control={form.control}
                name="parentEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email părinte/tutore *</FormLabel>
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
                    <FormLabel>Telefon părinte/tutore *</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="0722123456" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
        )}

        <div className="flex justify-end">
          <Button type="submit" disabled={isPending} size="lg">
            {isPending ? (
              'Se salvează...'
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Salvează informațiile
              </>
            )}
          </Button>
        </div>

        <div className="text-xs text-gray-500">* Câmpuri obligatorii</div>
      </form>
    </Form>
  )
}
