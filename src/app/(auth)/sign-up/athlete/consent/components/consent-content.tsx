'use client'

import { useState, useEffect } from 'react'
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
import { useServerAction } from 'zsa-react'
import { finalizeRegistrationAction, getUserProfileAction } from '../actions'
import { useToast } from '@/components/ui/use-toast'
import { differenceInYears } from 'date-fns'
import { useRouter } from 'next/navigation'

const consentSchema = z.object({
  agreedToTerms: z.boolean().refine((val) => val === true, {
    message: 'Trebuie să accepți termenii și condițiile'
  }),
  agreedToPrivacy: z.boolean().refine((val) => val === true, {
    message: 'Trebuie să accepți politica de confidențialitate'
  }),
  parentConsent: z.boolean().optional()
})

export default function ConsentContent() {
  const { toast } = useToast()
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isMinor, setIsMinor] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const { execute: getUserProfile } = useServerAction(getUserProfileAction, {
    onSuccess(data) {
      const user = data.data
      if (user && user.dateOfBirth) {
        const age = differenceInYears(new Date(), new Date(user.dateOfBirth))
        setIsMinor(age < 18)
      }
      setIsLoading(false)
    },
    onError() {
      setIsLoading(false)
      router.push('/sign-up/athlete/complete-profile')
    }
  })

  const { execute: finalizeRegistration, error } = useServerAction(finalizeRegistrationAction, {
    onSuccess() {
      toast({
        title: 'Înregistrare finalizată!',
        description: 'Vei primi un email cu documentele de consimțământ.',
      })
      router.push('/dashboard/athlete')
    },
    onError({ err }) {
      toast({
        title: 'Eroare la finalizare',
        description: err.message,
        variant: 'destructive'
      })
      setIsSubmitting(false)
    }
  })

  useEffect(() => {
    getUserProfile()
  }, [])

  const form = useForm<z.infer<typeof consentSchema>>({
    resolver: zodResolver(consentSchema),
    defaultValues: {
      agreedToTerms: false,
      agreedToPrivacy: false,
      parentConsent: false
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
    await finalizeRegistration()
  }

  if (isLoading) {
    return (
      <div className="container py-10 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primaryOrange mx-auto mb-4"></div>
          <p>Se încarcă...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container max-w-3xl mx-auto py-10">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <div>
              <h2 className="flex items-center gap-2">
                <FileText className="h-6 w-6" />
                Consimțământ Legal
              </h2>
              <p className="mt-2 text-muted-foreground">
                Citește și acceptă termenii pentru a finaliza înregistrarea
              </p>
            </div>

            <Alert>
              <Mail className="h-4 w-4" />
              <AlertDescription>
                <strong>Important:</strong> După finalizarea înregistrării vei primi un email cu documentele de 
                consimțământ pe care trebuie să le printezi, să le semnezi și să le trimiți la adresa 
                contact@athletepath.pro
              </AlertDescription>
            </Alert>

            {isMinor && (
              <Alert className="bg-yellow-50 border-yellow-200">
                <Info className="h-4 w-4 text-yellow-600" />
                <AlertDescription className="text-yellow-800">
                  <strong>Atenție:</strong> Pentru sportivii minori, documentele trebuie semnate de părinte/tutore.
                </AlertDescription>
              </Alert>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Documente necesare</CardTitle>
                <CardDescription>
                  Următoarele documente îți vor fi trimise prin email:
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Info className="h-4 w-4 mt-0.5 shrink-0 text-muted-foreground" />
                    <span>Formular de consimțământ pentru prelucrarea datelor personale</span>
                  </li>
                  {isMinor && (
                    <li className="flex items-start gap-2">
                      <Info className="h-4 w-4 mt-0.5 shrink-0 text-muted-foreground" />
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
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => router.push('/sign-up/athlete/complete-profile?step=2')}
              disabled={isSubmitting}
            >
              <ChevronLeft className="mr-2 h-4 w-4" />
              Înapoi
            </Button>
            <LoaderButton type="submit" isLoading={isSubmitting}>
              Finalizează înregistrarea
            </LoaderButton>
          </div>
        </form>
      </Form>
    </div>
  )
}