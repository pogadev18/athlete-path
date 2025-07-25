'use client'

import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { LoaderButton } from '@/components/loader-button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useServerAction } from 'zsa-react'
import { createAthleteAccountAction } from '../actions'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Mail } from 'lucide-react'
import Link from 'next/link'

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

export default function CreateAccountContent() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { execute, error } = useServerAction(createAthleteAccountAction, {
    onSuccess() {
      router.push('/sign-up/athlete/verify-email')
    },
    onError() {
      setIsSubmitting(false)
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

  async function onSubmit(values: z.infer<typeof createAccountSchema>) {
    setIsSubmitting(true)
    await execute({
      email: values.email,
      password: values.password
    })
  }

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      <h1 className="text-center mb-3">Creează cont de sportiv</h1>
      <h3 className="text-center">Primul pas pentru a-ți crea profilul pe AthletePath</h3>
      <div className="m:w-[400px] mt-10 mx-auto">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input {...field} type="email" placeholder="exemplu@gmail.com" disabled={isSubmitting} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Parolă</FormLabel>
                  <FormControl>
                    <Input {...field} type="password" placeholder="********" disabled={isSubmitting} />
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
                    <Input {...field} type="password" placeholder="********" disabled={isSubmitting} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error.message}</AlertDescription>
              </Alert>
            )}

            <Alert>
              <Mail className="h-4 w-4" />
              <AlertDescription>
                După crearea contului, vei primi un email de verificare. Verifică-ți căsuța de email pentru a continua
                înregistrarea.
              </AlertDescription>
            </Alert>

            <LoaderButton type="submit" className="w-full" isLoading={isSubmitting}>
              Creează cont
            </LoaderButton>

            <p className="text-center text-sm text-muted-foreground">
              Ai deja un cont?{' '}
              <Link href="/sign-in/email" className="text-primaryOrange hover:underline">
                Conectează-te
              </Link>
            </p>
          </form>
        </Form>
      </div>
    </div>
  )
}
