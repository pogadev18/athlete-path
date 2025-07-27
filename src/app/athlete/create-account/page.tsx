'use client'

import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useState } from 'react'
import { createAthleteAccountAction } from './actions'
import { useServerAction } from 'zsa-react'
import Link from 'next/link'
import { AlertCircle, CheckCircle2 } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

const createAccountSchema = z
  .object({
    email: z.string().email('Email-ul nu este valid'),
    password: z
      .string()
      .min(8, 'Parola trebuie să aibă cel puțin 8 caractere')
      .refine((val) => !val.includes(' '), {
        message: 'Parola nu poate conține spații'
      }),
    passwordConfirmation: z.string().min(8, 'Confirmarea parolei trebuie să aibă cel puțin 8 caractere')
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: 'Parolele nu se potrivesc',
    path: ['passwordConfirmation']
  })

export default function CreateAccountPage() {
  const [emailError, setEmailError] = useState<string | null>(null)
  const [isSuccess, setIsSuccess] = useState(false)

  const { execute, isPending, error } = useServerAction(createAthleteAccountAction, {
    onSuccess: () => {
      setIsSuccess(true)
    },
    onError: ({ err }) => {
      if (err.code === 'CONFLICT') {
        setEmailError('Acest email este deja înregistrat. Încearcă să te autentifici.')
      }
    }
  })

  const form = useForm<z.infer<typeof createAccountSchema>>({
    resolver: zodResolver(createAccountSchema),
    defaultValues: {
      email: '',
      password: '',
      passwordConfirmation: ''
    }
  })

  const checkEmailAvailability = async (email: string) => {
    if (!email || !z.string().email().safeParse(email).success) {
      setEmailError(null)
      return
    }

    try {
      const response = await fetch('/api/check-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })
      
      if (response.status === 409) {
        setEmailError('Acest email este deja înregistrat. Încearcă să te autentifici.')
      } else {
        setEmailError(null)
      }
    } catch {
      // Ignore network errors for email check
      setEmailError(null)
    }
  }

  function onSubmit(values: z.infer<typeof createAccountSchema>) {
    if (emailError) return
    
    execute({
      email: values.email,
      password: values.password
    })
  }

  if (isSuccess) {
    return (
      <div className="container mx-auto max-w-md py-8">
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-6 w-6 text-green-600" />
            </div>
            <CardTitle className="text-green-900">Cont creat cu succes!</CardTitle>
            <CardDescription>
              Contul tău a fost creat. Am trimis un email de verificare la adresa specificată.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Verifică-ți email-ul și urmează instrucțiunile pentru a verifica contul înainte de a te autentifica.
              </AlertDescription>
            </Alert>
            <div className="text-center">
              <Link href="/sign-in/email">
                <Button className="w-full">
                  Mergi la autentificare
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto max-w-md py-8">
      <Card>
        <CardHeader>
          <CardTitle>Creează cont sportiv</CardTitle>
          <CardDescription>
            Completează informațiile de mai jos pentru a-ți crea contul de sportiv.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email *</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        type="email" 
                        placeholder="exemplu@gmail.com"
                        onBlur={(e) => {
                          field.onBlur()
                          checkEmailAvailability(e.target.value)
                        }}
                      />
                    </FormControl>
                    {emailError && (
                      <div className="text-sm text-red-600">
                        {emailError}{' '}
                        <Link href="/sign-in/email" className="underline">
                          Autentifică-te aici
                        </Link>
                      </div>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Parolă *</FormLabel>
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
                    <FormLabel>Confirmă parola *</FormLabel>
                    <FormControl>
                      <Input {...field} type="password" placeholder="********" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    {error.message}
                  </AlertDescription>
                </Alert>
              )}

              <Button 
                type="submit" 
                className="w-full" 
                disabled={isPending || !!emailError}
              >
                {isPending ? 'Se creează contul...' : 'Creează cont'}
              </Button>
            </form>
          </Form>

          <div className="mt-4 text-center text-sm text-gray-600">
            Ai deja cont?{' '}
            <Link href="/sign-in/email" className="text-primary underline">
              Autentifică-te aici
            </Link>
          </div>

          <div className="mt-4 text-xs text-gray-500">
            * Câmpuri obligatorii
          </div>
        </CardContent>
      </Card>
    </div>
  )
}