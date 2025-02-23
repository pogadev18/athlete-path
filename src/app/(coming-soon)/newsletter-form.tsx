'use client'

import { subscribeEmailAction } from '@/app/(coming-soon)/actions'
import { LoaderButton } from '@/components/loader-button'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/use-toast'
import { captureEvent } from '@/lib/posthog'
import { BadgeAlertIcon, InboxIcon } from 'lucide-react'
import { useRef } from 'react'
import { useServerAction } from 'zsa-react'

/*
  addSupportEvent is a boolean prop that is used to determine if the user is subscribing to the newsletter
  in the support flow.
*/
export const NewsletterForm = ({ addSupportEvent }: { addSupportEvent?: boolean }) => {
  const { toast } = useToast()

  const ref = useRef<HTMLFormElement>(null)
  const { execute, status, isError, error } = useServerAction(subscribeEmailAction, {
    async onSuccess() {
      ref.current?.reset()
      toast({
        title: 'Succes',
        description: 'Am primit adresa ta de email. Vei fi notificat cu următoarele detalii.'
      })

      if (addSupportEvent) {
        console.log('hello!!!!')
        await captureEvent('support_newsletter_subscribed', {
          actionType: 'submit',
          component: 'newsletter_form',
          description: 'User subscribed to the newsletter to receive updates about the athlete.'
        })
      }
    },
    onError({ err }) {
      console.log('error', err.message)
    }
  })

  return (
    <>
      <form
        ref={ref}
        className="flex flex-col justify-center gap-2"
        onSubmit={async (event) => {
          event.preventDefault()
          const form = event.target as HTMLFormElement
          const formData = new FormData(form)
          const email = formData.get('email') as string
          await execute({ email })
        }}
      >
        <Label className="sr-only" htmlFor="email" />
        <Input
          required
          type="email"
          name="email"
          className="text-black w-full m:w-[320px] m-auto"
          id="email"
          placeholder="Introdu adresa ta de email"
        />

        <LoaderButton className="w-full m:w-[320px] m-auto" isLoading={status === 'pending'}>
          Vreau acces prioritar la lansare
        </LoaderButton>
      </form>

      <div className="mt-4">
        {status === 'success' && (
          <Alert variant="success" className="m-auto">
            <InboxIcon className="h-4 w-4" />
            <AlertTitle>Te-ai abonat cu succes!</AlertTitle>
            <AlertDescription>Mulțumim! Vom reveni cu un e-mail către tine.</AlertDescription>
          </Alert>
        )}

        {isError && (
          <Alert variant="destructive">
            <BadgeAlertIcon className="h-4 w-4" />
            <AlertTitle>Something went wrong</AlertTitle>
            <AlertDescription>{error.message}</AlertDescription>
          </Alert>
        )}
      </div>
    </>
  )
}
