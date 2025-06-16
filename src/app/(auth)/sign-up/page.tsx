'use client'

import { z } from 'zod'

import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { pageTitleStyles } from '@/styles/common'
import { cn } from '@/lib/utils'
import { useServerAction } from 'zsa-react'
import { signUpAction } from './actions'
import { LoaderButton } from '@/components/loader-button'
import { useToast } from '@/components/ui/use-toast'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Terminal } from 'lucide-react'

const registrationSchema = z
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

export default function RegisterPage() {
  const { toast } = useToast()

  const { execute, isPending, error } = useServerAction(signUpAction, {
    onError({ err }) {
      toast({
        title: 'Something went wrong',
        description: err.message,
        variant: 'destructive'
      })
    }
  })

  const form = useForm<z.infer<typeof registrationSchema>>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      email: '',
      password: '',
      passwordConfirmation: ''
    }
  })

  function onSubmit(values: z.infer<typeof registrationSchema>) {
    execute(values)
  }

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      <h1 className="text-center">Înregistrează-te</h1>

      <div className="m:w-[400px] mt-10 mx-auto">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input {...field} className="w-full" placeholder="exemplu@gmail.com" type="email" />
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
                  <FormLabel>Parolă (minimum 8 caractere)</FormLabel>
                  <FormControl>
                    <Input {...field} className="w-full" type="password" placeholder="********" />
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
                    <Input {...field} className="w-full" type="password" placeholder="********" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {error && (
              <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Din păcate ceva nu a funcționat</AlertTitle>
                <AlertDescription>{error.message}</AlertDescription>
              </Alert>
            )}

            <LoaderButton isLoading={isPending} className="w-full" type="submit">
              Register
            </LoaderButton>
          </form>
        </Form>
      </div>
    </div>
  )
}
