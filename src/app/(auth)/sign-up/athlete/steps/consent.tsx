'use client'

import { useState } from 'react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { LoaderButton } from '@/components/loader-button'
import { ChevronLeft, FileText, Info, Mail } from 'lucide-react'
import { AthleteRegistrationData } from '../page'
import { useServerAction } from 'zsa-react'
import { athleteSignUpAction } from '../actions'
import { useToast } from '@/components/ui/use-toast'
import { differenceInYears } from 'date-fns'

const consentSchema = z.object({
  agreedToTerms: z.boolean().refine((val) => val === true, {
    message: 'Trebuie să accepți termenii și condițiile'
  }),
  agreedToPrivacy: z.boolean().refine((val) => val === true, {
    message: 'Trebuie să accepți politica de confidențialitate'
  }),
  parentConsent: z.boolean().optional()
})

interface ConsentStepProps {
  data: Partial<AthleteRegistrationData>
  updateData: (data: Partial<AthleteRegistrationData>) => void
  onNext: () => void
  onBack: () => void
}

export default function ConsentStep({ data, updateData, onBack }: ConsentStepProps) {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isMinor = data.dateOfBirth ? differenceInYears(new Date(), new Date(data.dateOfBirth)) < 18 : false

  const { execute, error } = useServerAction(athleteSignUpAction, {
    onError({ err }) {
      toast({
        title: 'Eroare la înregistrare',
        description: err.message,
        variant: 'destructive'
      })
      setIsSubmitting(false)
    }
  })

  const form = useForm<z.infer<typeof consentSchema>>({
    resolver: zodResolver(consentSchema),
    defaultValues: {
      agreedToTerms: data.agreedToTerms || false,
      agreedToPrivacy: data.agreedToPrivacy || false,
      parentConsent: data.parentConsent || false
    }
  })

  async function onSubmit(values: z.infer<typeof consentSchema>) {
    if (isMinor && !values.parentConsent) {
      form.setError('parentConsent', {
        message: 'Confirmarea părintelui este obligatorie pentru minori'
      })
      return
    }

    setIsSubmitting(true)
    updateData(values)

    // Submit the complete registration data
    const completeData = { ...data, ...values }

    await execute({
      email: completeData.email!,
      password: completeData.password!,
      fullName: completeData.fullName!,
      dateOfBirth: completeData.dateOfBirth!,
      phone: completeData.phone!,
      sport: completeData.sport!,
      city: completeData.city!,
      country: completeData.country || 'Romania',
      clubAffiliation: completeData.clubAffiliation,
      parentEmail: completeData.parentEmail || undefined,
      parentPhone: completeData.parentPhone || undefined,
      achievements: completeData.achievements!
    })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
          <div>
            <h3 className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Consimțământ Legal
            </h3>
            <p className="mt-1">Citește și acceptă termenii pentru a finaliza înregistrarea</p>
          </div>

          <Alert>
            <Mail className="h-6 w-4" />
            <p>
              <strong>Important:</strong> După înregistrare vei primi un email cu documentele de consimțământ pe care
              trebuie să le printezi, să le semnezi și să le trimiți la adresa contact@athletepath.pro
            </p>
            {isMinor && (
              <p className="font-bold mt-2">Pentru sportivii minori, documentele trebuie semnate de părinte/tutore.</p>
            )}
          </Alert>

          <Card>
            <CardHeader>
              <h3>Documente necesare</h3>
              <p>Următoarele documente îți vor fi trimise prin email:</p>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <Info className="h-4 w-4 shrink-0" />
                  <span>Formular de consimțământ pentru prelucrarea datelor personale</span>
                </li>
                <li className="flex items-center gap-2">
                  <Info className="h-4 w-4 shrink-0" />
                  <span>Acord de utilizare a imaginii în scop de promovare</span>
                </li>
                {isMinor && (
                  <li className="flex items-center gap-2">
                    <Info className="h-4 w-4 mt-0.5 shrink-0" />
                    <span>Formular special de consimțământ pentru minori (necesită semnătura părintelui)</span>
                  </li>
                )}
              </ul>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <FormField
              control={form.control}
              name="agreedToTerms"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel className="font-normal">
                      Am citit și sunt de acord cu{' '}
                      <a
                        href="/terms-of-service"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primaryOrange hover:underline"
                      >
                        Termenii și Condițiile
                      </a>
                    </FormLabel>
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="agreedToPrivacy"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel className="font-normal">
                      Am citit și sunt de acord cu{' '}
                      <a
                        href="/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primaryOrange hover:underline"
                      >
                        Politica de Confidențialitate
                      </a>
                    </FormLabel>
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />

            {isMinor && (
              <FormField
                control={form.control}
                name="parentConsent"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 p-4 bg-muted rounded-lg">
                    <FormControl>
                      <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="font-normal">
                        Confirm că am informat părintele/tutorele despre această înregistrare și că documentele de
                        consimțământ vor fi semnate de acesta
                      </FormLabel>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />
            )}
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error.message}</AlertDescription>
            </Alert>
          )}
        </div>

        <div className="flex justify-between">
          <Button type="button" variant="outline" onClick={onBack} disabled={isSubmitting}>
            <ChevronLeft className="mr-2 h-4 w-4" />
            Înapoi
          </Button>
          <LoaderButton type="submit" isLoading={isSubmitting}>
            Finalizează înregistrarea
          </LoaderButton>
        </div>
      </form>
    </Form>
  )
}
