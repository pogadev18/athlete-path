'use client'

import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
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
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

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
      <div className="container py-10 m:max-w-[1000px] m-auto">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-6 w-6 text-green-600" />
        </div>
        <h1 className="text-green-900 text-center mb-3">Cont creat cu succes!</h1>
        <h3 className="text-center">
          Contul tău a fost creat. Am trimis un email de verificare la adresa specificată.
        </h3>
        <div className="m:w-[400px] mt-10 mx-auto">
          <p className="text-center mb-3">
            Verifică-ți email-ul și urmează instrucțiunile pentru a verifica contul înainte de a te autentifica.
          </p>
          <div className="text-center">
            <Link href="/sign-in/email">
              <Button className="w-full">Mergi la autentificare</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      <h1 className="mb-3 text-center">Creează cont de sportiv</h1>
      <h3 className="text-center">Completează informațiile de mai jos pentru a-ți crea contul de sportiv.</h3>
      <div className="m:w-[400px] mt-10 mx-auto">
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
                    <div className="relative">
                      <Input {...field} type={showPassword ? 'text' : 'password'} placeholder="********" />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7 p-0"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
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
                    <div className="relative">
                      <Input {...field} type={showConfirmPassword ? 'text' : 'password'} placeholder="********" />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7 p-0"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error.message}</AlertDescription>
              </Alert>
            )}

            <Button type="submit" className="w-full" disabled={isPending || !!emailError}>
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
      </div>
    </div>
  )
}
