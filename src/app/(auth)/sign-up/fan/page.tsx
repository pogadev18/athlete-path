'use client'

import { z } from 'zod'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ChevronRight } from 'lucide-react'

// import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useServerAction } from 'zsa-react'
import { signUpAction } from './actions'
// import { LoaderButton } from '@/components/loader-button'
import { useToast } from '@/components/ui/use-toast'
// import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
// import { Terminal } from 'lucide-react'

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
      <h1 className="text-center mb-3">Creează cont de susținător</h1>

      <div className="m:w-[500px] mt-10 mx-auto">
        <div>
          <h3 className="text-center">
            Pregătim un cont dedicat susținătorilor oficiali ai Athlete Path: o nouă formă prin care poți contribui
            activ la parcursul sportivilor.
          </h3>

          <p className="font-bold mt-10 mb-3">Ce înseamnă acest lucru pentru tine?</p>
          <p className="mb-3">În calitate de susținător, vei avea acces la o serie de beneficii și oportunități:</p>
          <ul className="list-disc pl-5 flex flex-col gap-2">
            <li>Abonare recurentă la sportivul ales, pentru a-l susține constant în parcursul său</li>
            <li>Acces la un „Jurnal de susținător”, unde poți urmări impactul concret al contribuțiilor tale</li>
            <li>Posibilitatea de a interacționa direct cu sportivul, prin mesaje și actualizări personalizate</li>
            <li>Vei deveni, oficial, parte din echipa lui, primind periodic update-uri exclusive</li>
            <li>Vizibilitate crescută pe platformă, în calitate de membru activ al comunității</li>
            <li>Reduceri speciale oferite de partenerii noștri</li>
            <li>
              Oportunitatea de a colabora cu echipa Athlete Path, de a apărea în materiale video de promovare și în
              viitoarele podcasturi
            </li>
            <li>Posibilitatea de a-ți promova brandul sau afacerea, dacă este cazul</li>
          </ul>
          <p className="my-3">
            Te vom ține la curent cu evoluția acestei funcționalități, iar în curând vei putea să îți creezi contul de
            susținător.
          </p>
          <p className="mb-3">
            Dacă ai idei sau propuneri de beneficii pe care ți-ar plăcea să le includem, scrie-ne oricând — suntem
            deschiși la sugestii!
          </p>
          <hr className="my-3" />
          <p>
            Între timp, aruncă o privire la campaniile sportivilor și susține-i acolo unde simți. Fiecare contribuție
            ajută!
          </p>
          <div className="flex justify-end mt-3">
            <Button variant="default" asChild>
              <Link href="/athletes" className="inline-flex items-center gap-1 w-full">
                Vezi sportivii
                <ChevronRight className="w-[16px]" />
              </Link>
            </Button>
          </div>
          <figure className="max-w-screen-md mx-auto text-center my-6">
            <svg
              className="w-10 h-10 mx-auto mb-3 text-primaryOrange"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 18 14"
            >
              <path d="M6 0H2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3H2a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3h-1a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Z" />
            </svg>
            <blockquote>
              <p className="text-2xl italic">Hai să construim împreună viitorul sportului românesc!</p>
            </blockquote>
            <figcaption className="flex items-center justify-center mt-6 space-x-3 rtl:space-x-reverse">
              <div className="flex items-center divide-x-2 rtl:divide-x-reverse divide-gray-500 dark:divide-gray-700">
                <cite className="pe-3 font-medium ">Echipa Athlete Path</cite>
              </div>
            </figcaption>
          </figure>
        </div>
        {/* <Form {...form}>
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
              Înregistrează-te
            </LoaderButton>
          </form>
        </Form> */}
      </div>
    </div>
  )
}
