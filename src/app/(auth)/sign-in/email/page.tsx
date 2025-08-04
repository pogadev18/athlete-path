'use client'

import { z } from 'zod'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useServerAction } from 'zsa-react'
import Link from 'next/link'
import { useToast } from '@/components/ui/use-toast'
import { signInAction } from './actions'
import { LoaderButton } from '@/components/loader-button'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'

import { Terminal } from 'lucide-react'

const registrationSchema = z.object({
  email: z.string().email('Email-ul nu este valid'),
  password: z
    .string()
    .min(8, 'Parola trebuie să aibă cel puțin 8 caractere')
    .refine((val) => !val.includes(' '), {
      message: 'Parola nu poate conține spații'
    })
})

export default function SignInPage() {
  const { toast } = useToast()

  const { execute, isPending, error, reset } = useServerAction(signInAction, {
    onError({ err }) {
      toast({
        title: 'Something went wrong',
        description: err.message,
        variant: 'destructive'
      })
    },
    onSuccess() {
      toast({
        title: 'Te-ai conectat cu succes!',
        description: 'Echipa Athlete Path îți dorește baftă și este alături de tine.'
      })
    }
  })

  const form = useForm<z.infer<typeof registrationSchema>>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  })

  function onSubmit(values: z.infer<typeof registrationSchema>) {
    execute(values)
  }

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      <h1 className="text-center">Conectează-te</h1>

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
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input {...field} className="w-full" placeholder="********" type="password" />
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
              Conectează-te
            </LoaderButton>
          </form>
        </Form>

        <div className="flex justify-center">
          <Button asChild variant="link">
            <Link href="/sign-in/forgot-password">Am uitat parola</Link>
          </Button>
        </div>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-gray-100 px-2 text-gray-500 dark:bg-gray-950 dark:text-gray-400">Sau</span>
          </div>
        </div>

        <Button className="w-full" variant={'secondary'}>
          <Link href="/sign-up" className="w-full">
            Creează cont
          </Link>
        </Button>
      </div>
    </div>
  )
}
