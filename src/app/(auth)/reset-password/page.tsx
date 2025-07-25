'use client'

import { z } from 'zod'

import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { pageTitleStyles } from '@/styles/common'
import { cn } from '@/lib/utils'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Terminal } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { changePasswordAction } from './actions'
import { LoaderButton } from '@/components/loader-button'
import { useServerAction } from 'zsa-react'

const registrationSchema = z
  .object({
    password: z.string().min(8),
    token: z.string(),
    passwordConfirmation: z.string().min(8)
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: "Passwords don't match",
    path: ['passwordConfirmation']
  })

export default function ResetPasswordPage({ searchParams }: { searchParams: { token: string } }) {
  const form = useForm<z.infer<typeof registrationSchema>>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      password: '',
      token: searchParams.token,
      passwordConfirmation: ''
    }
  })

  const { execute, isPending, isSuccess, error } = useServerAction(changePasswordAction)

  function onSubmit(values: z.infer<typeof registrationSchema>) {
    execute({
      token: values.token,
      password: values.password
    })
  }

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      {isSuccess && (
        <>
          <h1 className="text-center">Parola schimbată</h1>
          <Alert variant="success">
            <Terminal className="h-4 w-4" />
            <AlertTitle>Parola a fost schimbată</AlertTitle>
            <AlertDescription>Parola ta a fost schimbată cu succes</AlertDescription>
          </Alert>

          <Button variant="default" asChild className="w-full">
            <Link href="/sign-in/email">Conectează-te cu noua parolă</Link>
          </Button>
        </>
      )}

      {!isSuccess && (
        <>
          <h1 className={cn('text-center')}>Schimbă parola</h1>

          {error && (
            <Alert variant="destructive">
              <Terminal className="h-4 w-4" />
              <AlertTitle>Ceva nu a funcționat</AlertTitle>
              <AlertDescription>{error.message}</AlertDescription>
            </Alert>
          )}

          <div className="m:w-[400px] mt-10 mx-auto">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Parolă</FormLabel>
                      <FormControl>
                        <Input {...field} className="w-full" placeholder="Introdu noua ta parolă" type="password" />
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
                        <Input {...field} className="w-full" placeholder="Confirmă parola ta" type="password" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <LoaderButton isLoading={isPending} className="w-full" type="submit">
                  Schimbă parola
                </LoaderButton>
              </form>
            </Form>
          </div>
        </>
      )}
    </div>
  )
}
