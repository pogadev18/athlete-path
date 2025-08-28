'use client'

import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { CalendarWithDropdowns } from '@/components/ui/calendar-with-dropdowns'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { CalendarIcon, Download, Info, CheckCircle, ChevronLeft, MessageCircle, ExternalLink } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import Link from 'next/link'
import { format, subYears, differenceInYears } from 'date-fns'
import { ro } from 'date-fns/locale'
import { cn } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { updatePersonalInfoAction } from '../actions'
import { useServerAction } from 'zsa-react'
import { useToast } from '@/components/ui/use-toast'
import { useState } from 'react'
import { PendingChanges } from '@/data-access/pending-changes'
import { ConsentDialog } from './consent-dialog'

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

const createPersonalInfoSchema = (
  userEmail: string | null,
  userPhone: string | null | undefined,
  termsAlreadyAccepted: boolean,
  communityAlreadyAccepted: boolean,
  consentAlreadyAccepted: boolean
) =>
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
      city: z.string().min(1, 'Selectează orașului'),
      clubAffiliation: z.string().optional(),
      parentFirstName: z.string().optional().or(z.literal('')),
      parentLastName: z.string().optional().or(z.literal('')),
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
        .or(z.literal('')),
      instagramHandle: z
        .string()
        .regex(
          /^[a-zA-Z0-9_\.]{1,30}$/,
          'Handle-ul Instagram trebuie să conțină doar litere, cifre, underscore sau puncte'
        )
        .optional()
        .or(z.literal('')),
      termsAccepted: termsAlreadyAccepted
        ? z.boolean().optional()
        : z.literal(true, {
            errorMap: () => ({ message: 'Trebuie să acceptați termenii și condițiile' })
          }),
      communityAccepted: z.boolean().optional(),
      consentAccepted: consentAlreadyAccepted
        ? z.boolean().optional()
        : z.literal(true, {
            errorMap: () => ({ message: 'Trebuie să acceptați formularul de consimțământ' })
          })
    })
    .refine(
      (data) => {
        const age = differenceInYears(new Date(), data.dateOfBirth)
        if (age < 18 && (!data.parentFirstName || data.parentFirstName.trim() === '')) {
          return false
        }
        return true
      },
      {
        message: 'Prenumele părintelui este obligatoriu pentru minorii sub 18 ani',
        path: ['parentFirstName']
      }
    )
    .refine(
      (data) => {
        const age = differenceInYears(new Date(), data.dateOfBirth)
        if (age < 18 && (!data.parentLastName || data.parentLastName.trim() === '')) {
          return false
        }
        return true
      },
      {
        message: 'Numele de familie al părintelui este obligatoriu pentru minorii sub 18 ani',
        path: ['parentLastName']
      }
    )
    .refine(
      (data) => {
        const age = differenceInYears(new Date(), data.dateOfBirth)
        if (age < 18 && (!data.parentEmail || data.parentEmail.trim() === '')) {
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
        if (age < 18 && (!data.parentPhone || data.parentPhone.trim() === '')) {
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
        if (age < 18 && data.phone && data.parentPhone === data.phone) {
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
    parentFirstName?: string | null
    parentLastName?: string | null
    parentEmail?: string | null
    parentPhone?: string | null
    instagramHandle?: string | null
    termsAccepted?: boolean | null
    termsAcceptedAt?: Date | null
    termsVersion?: string | null
    communityAccepted?: boolean | null
    communityAcceptedAt?: Date | null
    consentAccepted?: boolean | null
    consentAcceptedAt?: Date | null
    consentSignedBy?: string | null
    profileStatus?: string | null
    hasPendingChanges?: boolean | null
    lastChangeDate?: Date | null
  }
  sports: Array<{ id: number; name: string }>
  pendingChanges?: PendingChanges | null
  dashboardHref?: string
}

export function PersonalInfoForm({ user, sports, pendingChanges, dashboardHref = '/dashboard/athlete' }: PersonalInfoFormProps) {
  // Check if user's current sport exists in the standard list
  const isCustomSport = user.sport && !sports.some((s) => s.name === user.sport)
  const [showCustomSport, setShowCustomSport] = useState(isCustomSport)
  const [showConsentDialog, setShowConsentDialog] = useState(false)
  const [consentAccepted, setConsentAccepted] = useState(!!user.consentAccepted)
  const { toast } = useToast()

  const { execute, isPending } = useServerAction(updatePersonalInfoAction, {
    onSuccess: (result) => {
      if (result.data?.pendingApproval) {
        toast({
          description: 'Modificările au fost salvate și sunt în așteptarea aprobării administratorului.',
          duration: 5000
        })
      } else {
        toast({ description: 'Informațiile personale au fost actualizate cu succes!' })
      }
    },
    onError: ({ err }) => {
      toast({ description: err.message || 'Eroare la actualizarea informațiilor', variant: 'destructive' })
    }
  })

  const personalInfoSchema = createPersonalInfoSchema(
    user.email,
    user.phone,
    !!user.termsAccepted,
    !!user.communityAccepted,
    !!user.consentAccepted
  )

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
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues: {
      firstName: pendingChanges?.firstName || getFirstName(),
      lastName: pendingChanges?.lastName || getLastName(),
      dateOfBirth: pendingChanges?.dateOfBirth
        ? new Date(pendingChanges.dateOfBirth)
        : user.dateOfBirth
          ? new Date(user.dateOfBirth)
          : undefined,
      phone: pendingChanges?.phone || user.phone || '',
      sport: pendingChanges?.sport
        ? sports.some((s) => s.name === pendingChanges.sport)
          ? pendingChanges.sport
          : 'Altul'
        : isCustomSport
          ? 'Altul'
          : user.sport || '',
      customSport:
        pendingChanges?.sport && !sports.some((s) => s.name === pendingChanges.sport)
          ? pendingChanges.sport
          : isCustomSport
            ? user.sport || ''
            : '',
      country: pendingChanges?.country || user.country || 'Romania',
      city: pendingChanges?.city || user.city || '',
      clubAffiliation: pendingChanges?.clubAffiliation || user.clubAffiliation || '',
      parentFirstName: pendingChanges?.parentFirstName || user.parentFirstName || '',
      parentLastName: pendingChanges?.parentLastName || user.parentLastName || '',
      parentEmail: pendingChanges?.parentEmail || user.parentEmail || '',
      parentPhone: pendingChanges?.parentPhone || user.parentPhone || '',
      instagramHandle: pendingChanges?.instagramHandle || user.instagramHandle || '',
      termsAccepted: user.termsAccepted ? true : false,
      communityAccepted: user.communityAccepted ? true : false,
      consentAccepted: consentAccepted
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
      sport: values.sport,
      customSport: values.customSport,
      city: values.city,
      country: values.country,
      clubAffiliation: values.clubAffiliation || undefined,
      parentFirstName: values.parentFirstName || undefined,
      parentLastName: values.parentLastName || undefined,
      parentEmail: values.parentEmail || undefined,
      parentPhone: values.parentPhone || undefined,
      instagramHandle: values.instagramHandle || undefined,
      termsAccepted: values.termsAccepted,
      communityAccepted: values.communityAccepted,
      consentAccepted: values.consentAccepted
    })
  }

  function onError(errors: any) {
    toast({
      description: 'Te rugăm să completezi toate câmpurile obligatorii.',
      variant: 'destructive'
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit, onError)} className="space-y-6">
        {/* Pending Changes Banner */}
        {pendingChanges && (
          <Alert className="border-yellow-200 bg-yellow-50">
            <Info className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800">
              <strong>Modificările dvs. sunt în așteptarea aprobării administratorului</strong>
              {user.lastChangeDate && (
                <span className="block mt-1 text-sm">
                  Ultima modificare: {format(new Date(user.lastChangeDate), 'd MMMM yyyy, HH:mm', { locale: ro })}
                </span>
              )}
            </AlertDescription>
          </Alert>
        )}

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
                    <FormLabel className="flex items-center gap-2">
                      Prenume *
                      {pendingChanges?.firstName && pendingChanges.firstName !== getFirstName() && (
                        <span className="text-xs text-amber-600 font-normal">(Modificare în așteptare)</span>
                      )}
                    </FormLabel>
                    <FormControl>
                      <div className="space-y-2">
                        {pendingChanges?.firstName && pendingChanges.firstName !== getFirstName() && (
                          <div className="space-y-1">
                            <p className="text-xs text-muted-foreground">Valoare curentă:</p>
                            <Input value={getFirstName() || 'Necompletat'} disabled className="bg-gray-50" />
                            <p className="text-xs text-amber-600 mt-1">Valoare nouă (în așteptare):</p>
                          </div>
                        )}
                        <Input
                          {...field}
                          placeholder="Ion Radu"
                          className={
                            pendingChanges?.firstName && pendingChanges.firstName !== getFirstName()
                              ? 'border-amber-400 bg-amber-50'
                              : ''
                          }
                        />
                      </div>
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
                    <FormLabel className="flex items-center gap-2">
                      Nume de familie *
                      {pendingChanges?.lastName && pendingChanges.lastName !== getLastName() && (
                        <span className="text-xs text-amber-600 font-normal">(Modificare în așteptare)</span>
                      )}
                    </FormLabel>
                    <FormControl>
                      <div className="space-y-2">
                        {pendingChanges?.lastName && pendingChanges.lastName !== getLastName() && (
                          <div className="space-y-1">
                            <p className="text-xs text-muted-foreground">Valoare curentă:</p>
                            <Input value={getLastName() || 'Necompletat'} disabled className="bg-gray-50" />
                            <p className="text-xs text-amber-600 mt-1">Valoare nouă (în așteptare):</p>
                          </div>
                        )}
                        <Input
                          {...field}
                          placeholder="Popescu"
                          className={
                            pendingChanges?.lastName && pendingChanges.lastName !== getLastName()
                              ? 'border-amber-400 bg-amber-50'
                              : ''
                          }
                        />
                      </div>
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
                        <CalendarWithDropdowns
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date > new Date() || date < subYears(new Date(), 100)}
                          initialFocus
                          fromYear={1970}
                          toYear={new Date().getFullYear() - 9}
                          locale={ro}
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
                    <FormLabel className="flex items-center gap-2">
                      Număr de telefon *
                      {pendingChanges?.phone && pendingChanges.phone !== user.phone && (
                        <span className="text-xs text-amber-600 font-normal">(Modificare în așteptare)</span>
                      )}
                    </FormLabel>
                    <FormControl>
                      <div className="space-y-2">
                        {pendingChanges?.phone && pendingChanges.phone !== user.phone && (
                          <div className="space-y-1">
                            <p className="text-xs text-muted-foreground">Valoare curentă:</p>
                            <Input value={user.phone || 'Necompletat'} disabled className="bg-gray-50" />
                            <p className="text-xs text-amber-600 mt-1">Valoare nouă (în așteptare):</p>
                          </div>
                        )}
                        <Input
                          {...field}
                          placeholder="0722123456"
                          className={
                            pendingChanges?.phone && pendingChanges.phone !== user.phone
                              ? 'border-amber-400 bg-amber-50'
                              : ''
                          }
                        />
                      </div>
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
            <div className="grid m:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="sport"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      Sport practicat *
                      {pendingChanges?.sport && pendingChanges.sport !== user.sport && (
                        <span className="text-xs text-amber-600 font-normal">(Modificare în așteptare)</span>
                      )}
                    </FormLabel>
                    <div className="space-y-2">
                      {pendingChanges?.sport && pendingChanges.sport !== user.sport && (
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Valoare curentă:</p>
                          <Input value={user.sport || 'Necompletat'} disabled className="bg-gray-50" />
                          <p className="text-xs text-amber-600 mt-1">Valoare nouă (în așteptare):</p>
                        </div>
                      )}
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger
                            className={
                              pendingChanges?.sport && pendingChanges.sport !== user.sport
                                ? 'border-amber-400 bg-amber-50'
                                : ''
                            }
                          >
                            <SelectValue placeholder="Selectează sportul" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {sports.map((sport) => (
                            <SelectItem key={sport.id} value={sport.name}>
                              {sport.name}
                            </SelectItem>
                          ))}
                          <SelectItem value="Altul">Altul</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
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
                        <Input {...field} placeholder="Specificați sportul practicat" />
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
                    <FormLabel className="flex items-center gap-2">
                      Oraș *
                      {pendingChanges?.city && pendingChanges.city !== user.city && (
                        <span className="text-xs text-amber-600 font-normal">(Modificare în așteptare)</span>
                      )}
                    </FormLabel>
                    <div className="space-y-2">
                      {pendingChanges?.city && pendingChanges.city !== user.city && (
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Valoare curentă:</p>
                          <Input value={user.city || 'Necompletat'} disabled className="bg-gray-50" />
                          <p className="text-xs text-amber-600 mt-1">Valoare nouă (în așteptare):</p>
                        </div>
                      )}
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger
                            className={
                              pendingChanges?.city && pendingChanges.city !== user.city
                                ? 'border-amber-400 bg-amber-50'
                                : ''
                            }
                          >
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
                    </div>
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
                  <FormLabel className="flex items-center gap-2">
                    Club sportiv (opțional)
                    {pendingChanges?.clubAffiliation && pendingChanges.clubAffiliation !== user.clubAffiliation && (
                      <span className="text-xs text-amber-600 font-normal">(Modificare în așteptare)</span>
                    )}
                  </FormLabel>
                  <FormControl>
                    <div className="space-y-2">
                      {pendingChanges?.clubAffiliation && pendingChanges.clubAffiliation !== user.clubAffiliation && (
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Valoare curentă:</p>
                          <Input value={user.clubAffiliation || 'Necompletat'} disabled className="bg-gray-50" />
                          <p className="text-xs text-amber-600 mt-1">Valoare nouă (în așteptare):</p>
                        </div>
                      )}
                      <Input
                        {...field}
                        placeholder="CSM București"
                        className={
                          pendingChanges?.clubAffiliation && pendingChanges.clubAffiliation !== user.clubAffiliation
                            ? 'border-amber-400 bg-amber-50'
                            : ''
                        }
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Social Media</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>Adaugă numele profilului tău de Instagram pentru a afișa postările tale în galeria de media.</p>
            <div className="p-4 bg-orange-50 border border-primaryOrange rounded-md mb-6">
              <p className="mb-2">
                <strong>Atenție:</strong> Dacă alegi să folosești contul tău de Instagram, acesta va fi vizibil pe
                profilul tău public, iar potențialii susținători vor putea vedea postările tale.
              </p>
              <p className="mb-2">
                Te încurajăm să îl utilizezi, deoarece le oferă susținătorilor șansa de a te cunoaște mai bine prin
                imagini și videoclipuri din activitatea ta sportivă. Este foarte important să îți tratezi profilul de
                Instagram cu profesionalism și să îl folosești într-un mod responsabil.
              </p>
              <p>
                Gândește-l ca pe un instrument valoros pentru cariera ta – o vitrină prin care îți poți spune povestea
                și atrage oportunități reale.
              </p>
              <p className="mt-2 font-semibold">
                Asigură-te că profilul tău de Instagram este public pentru ca susținătorii să îl poată vedea.
              </p>
            </div>

            <FormField
              control={form.control}
              name="instagramHandle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    Nume Profil Instagram (opțional)
                    {pendingChanges?.instagramHandle && pendingChanges.instagramHandle !== user.instagramHandle && (
                      <span className="text-xs text-amber-600 font-normal">(Modificare în așteptare)</span>
                    )}
                  </FormLabel>
                  <FormControl>
                    <div className="space-y-2">
                      {pendingChanges?.instagramHandle && pendingChanges.instagramHandle !== user.instagramHandle && (
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Valoare curentă:</p>
                          <Input value={user.instagramHandle || 'Necompletat'} disabled className="bg-gray-50" />
                          <p className="text-xs text-amber-600 mt-1">Valoare nouă (în așteptare):</p>
                        </div>
                      )}
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">@</span>
                        <Input
                          {...field}
                          placeholder="athletepath.pro"
                          className={cn(
                            'pl-8',
                            pendingChanges?.instagramHandle && pendingChanges.instagramHandle !== user.instagramHandle
                              ? 'border-amber-400 bg-amber-50'
                              : ''
                          )}
                        />
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage />
                  <p className="text-sm">
                    Postările tale de Instagram vor fi afișate în galeria media de pe profilul public.
                  </p>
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

              <div className="grid md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="parentFirstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        Prenume părinte/tutore *
                        {pendingChanges?.parentFirstName && pendingChanges.parentFirstName !== user.parentFirstName && (
                          <span className="text-xs text-amber-600 font-normal">(Modificare în așteptare)</span>
                        )}
                      </FormLabel>
                      <FormControl>
                        <div className="space-y-2">
                          {pendingChanges?.parentFirstName &&
                            pendingChanges.parentFirstName !== user.parentFirstName && (
                              <div className="space-y-1">
                                <p className="text-xs text-muted-foreground">Valoare curentă:</p>
                                <Input value={user.parentFirstName || 'Necompletat'} disabled className="bg-gray-50" />
                                <p className="text-xs text-amber-600 mt-1">Valoare nouă (în așteptare):</p>
                              </div>
                            )}
                          <Input
                            {...field}
                            placeholder="Ion"
                            className={
                              pendingChanges?.parentFirstName && pendingChanges.parentFirstName !== user.parentFirstName
                                ? 'border-amber-400 bg-amber-50'
                                : ''
                            }
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="parentLastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        Nume de familie părinte/tutore *
                        {pendingChanges?.parentLastName && pendingChanges.parentLastName !== user.parentLastName && (
                          <span className="text-xs text-amber-600 font-normal">(Modificare în așteptare)</span>
                        )}
                      </FormLabel>
                      <FormControl>
                        <div className="space-y-2">
                          {pendingChanges?.parentLastName && pendingChanges.parentLastName !== user.parentLastName && (
                            <div className="space-y-1">
                              <p className="text-xs text-muted-foreground">Valoare curentă:</p>
                              <Input value={user.parentLastName || 'Necompletat'} disabled className="bg-gray-50" />
                              <p className="text-xs text-amber-600 mt-1">Valoare nouă (în așteptare):</p>
                            </div>
                          )}
                          <Input
                            {...field}
                            placeholder="Popescu"
                            className={
                              pendingChanges?.parentLastName && pendingChanges.parentLastName !== user.parentLastName
                                ? 'border-amber-400 bg-amber-50'
                                : ''
                            }
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="parentEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="flex items-center gap-2">
                      Email părinte/tutore *
                      {pendingChanges?.parentEmail && pendingChanges.parentEmail !== user.parentEmail && (
                        <span className="text-xs text-amber-600 font-normal">(Modificare în așteptare)</span>
                      )}
                    </FormLabel>
                    <FormControl>
                      <div className="space-y-2">
                        {pendingChanges?.parentEmail && pendingChanges.parentEmail !== user.parentEmail && (
                          <div className="space-y-1">
                            <p className="text-xs text-muted-foreground">Valoare curentă:</p>
                            <Input value={user.parentEmail || 'Necompletat'} disabled className="bg-gray-50" />
                            <p className="text-xs text-amber-600 mt-1">Valoare nouă (în așteptare):</p>
                          </div>
                        )}
                        <Input
                          {...field}
                          type="email"
                          placeholder="parinte@gmail.com"
                          className={
                            pendingChanges?.parentEmail && pendingChanges.parentEmail !== user.parentEmail
                              ? 'border-amber-400 bg-amber-50'
                              : ''
                          }
                        />
                      </div>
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
                    <FormLabel className="flex items-center gap-2">
                      Telefon părinte/tutore *
                      {pendingChanges?.parentPhone && pendingChanges.parentPhone !== user.parentPhone && (
                        <span className="text-xs text-amber-600 font-normal">(Modificare în așteptare)</span>
                      )}
                    </FormLabel>
                    <FormControl>
                      <div className="space-y-2">
                        {pendingChanges?.parentPhone && pendingChanges.parentPhone !== user.parentPhone && (
                          <div className="space-y-1">
                            <p className="text-xs text-muted-foreground">Valoare curentă:</p>
                            <Input value={user.parentPhone || 'Necompletat'} disabled className="bg-gray-50" />
                            <p className="text-xs text-amber-600 mt-1">Valoare nouă (în așteptare):</p>
                          </div>
                        )}
                        <Input
                          {...field}
                          placeholder="0722123456"
                          className={
                            pendingChanges?.parentPhone && pendingChanges.parentPhone !== user.parentPhone
                              ? 'border-amber-400 bg-amber-50'
                              : ''
                          }
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
        )}

        {/* Community Acceptance - Show above Terms */}
        {user.communityAccepted ? (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Comunitatea Athlete Path
                <CheckCircle className="h-5 w-5 text-green-600" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  Acordul de intrare în comunitate a fost aprobat
                </p>
                {user.communityAcceptedAt && (
                  <p className="text-sm text-gray-600">
                    Data acceptării: {format(new Date(user.communityAcceptedAt), 'd MMMM yyyy, HH:mm', { locale: ro })}
                  </p>
                )}
                <Button variant="outline" asChild className="w-full sm:w-auto">
                  <a
                    href="https://chat.whatsapp.com/C7Z738vh2mM8IFxsvYCrAQ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Intră în comunitatea WhatsApp
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-green-600" />
                Comunitatea Athlete Path
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  Atât sportivii, cât și părinții sunt încurajați să se alăture comunității noastre de WhatsApp. Prin
                  acest canal, veți fi la curent cu toate noutățile legate de evoluția proiectului, veți putea comunica
                  direct cu echipa Athlete Path și cu partenerii noștri, și veți avea acces în premieră la informații și
                  actualizări importante.
                </AlertDescription>
              </Alert>

              <FormField
                control={form.control}
                name="communityAccepted"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>Sunt de acord să intru în comunitatea Athlete Path</FormLabel>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />

              {form.watch('communityAccepted') && (
                <div className="pt-2">
                  <Button variant="outline" asChild className="w-full sm:w-auto">
                    <a
                      href="https://chat.whatsapp.com/C7Z738vh2mM8IFxsvYCrAQ"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Intră în comunitatea WhatsApp
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Consent Acceptance Status */}
        {user.consentAccepted ? (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Formular de consimțământ
                <CheckCircle className="h-5 w-5 text-green-600" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  Formularul de consimțământ a fost acceptat
                </p>
                {user.consentAcceptedAt && (
                  <p className="text-sm text-gray-600">
                    Data acceptării: {format(new Date(user.consentAcceptedAt), 'd MMMM yyyy, HH:mm', { locale: ro })}
                  </p>
                )}
                {user.consentSignedBy && <p className="text-sm text-gray-600">Semnat de: {user.consentSignedBy}</p>}
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Formular de consimțământ</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  <strong>Important:</strong> Formularul de consimțământ este obligatoriu și trebuie să fie acceptat
                  {isMinor ? ' de către părinte/tutore' : ''}. Acesta permite utilizarea imaginilor și datelor personale
                  în scopuri de promovare și marketing.
                </AlertDescription>
              </Alert>

              <div className="text-sm">
                {/* <p>Prin acceptarea formularului de consimțământ, {isMinor ? 'părintele/tutorele' : ''} confirmă că:</p> */}
                <p>Prin acceptarea formularului de consimțământ confirmă că:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Permit utilizarea imaginilor în scopuri de promovare</li>
                  <li>Accept prelucrarea datelor conform GDPR</li>
                  <li>Înțeleg drepturile privind protecția datelor</li>
                </ul>
              </div>

              <Button type="button" variant="outline" className="w-full whitespace-normal" onClick={() => setShowConsentDialog(true)}>
                Vizualizează și semnează formularul de consimțământ
              </Button>

              {/* Hidden form field for consent validation with visible error */}
              <FormField
                control={form.control}
                name="consentAccepted"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Checkbox
                        name={field.name}
                        checked={field.value || false}
                        onCheckedChange={field.onChange}
                        className="hidden"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
        )}

        {/* Terms Acceptance Status - Only show if already accepted */}
        {user.termsAccepted ? (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Status Termeni și Condiții
                <CheckCircle className="h-5 w-5 text-green-600" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  Termenii și Condițiile au fost acceptate
                </p>
                {user.termsAcceptedAt && (
                  <p>Acceptat pe: {format(new Date(user.termsAcceptedAt), 'd MMMM yyyy, HH:mm', { locale: ro })}</p>
                )}
                {/* {user.termsVersion && <p className="text-sm text-gray-600">Versiune: {user.termsVersion}</p>} */}
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Termeni și Condiții</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!user.termsAccepted && (
                <FormField
                  control={form.control}
                  name="termsAccepted"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          Bifând această căsuță, confirm că am citit, înțeles și accept&nbsp;
                          <Link
                            href="/terms-of-service"
                            className="underline text-primaryOrange font-bold"
                            target="_blank"
                          >
                            Termenii și Condițiile
                          </Link>{' '}
                          și{' '}
                          <Link href="/privacy" className="underline text-primaryOrange font-bold" target="_blank">
                            Politica de Confidențialitate
                          </Link>{' '}
                          .
                        </FormLabel>
                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
              )}
            </CardContent>
          </Card>
        )}

        <div className="flex justify-end gap-2">
          <Button variant="outline" size="lg" asChild>
            <Link href={dashboardHref} className="inline-flex items-center gap-1">
              <ChevronLeft className="w-[16px]" />
              Înapoi
            </Link>
          </Button>
          <Button type="submit" disabled={isPending} size="lg">
            {isPending ? 'Se salvează...' : <>Salvează informațiile</>}
          </Button>
        </div>
      </form>

      {/* Consent Dialog */}
      <ConsentDialog
        open={showConsentDialog}
        onOpenChange={setShowConsentDialog}
        isMinor={isMinor}
        athleteName={`${form.watch('firstName')} ${form.watch('lastName')}`.trim()}
        parentName={isMinor ? `${form.watch('parentFirstName')} ${form.watch('parentLastName')}`.trim() : undefined}
        onAccept={() => {
          setConsentAccepted(true)
          form.setValue('consentAccepted', true)
          toast({
            description: 'Formularul de consimțământ a fost acceptat cu succes!'
          })
        }}
      />
    </Form>
  )
}
