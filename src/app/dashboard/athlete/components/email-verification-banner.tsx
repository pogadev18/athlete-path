'use client'

import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Mail, Clock } from 'lucide-react'
import { resendVerificationEmailAction } from '../actions'
import { useServerAction } from 'zsa-react'
import { toast } from 'sonner'
import { useState } from 'react'

export function EmailVerificationBanner() {
  const [infoMessage, setInfoMessage] = useState('')

  const { execute, isPending } = useServerAction(resendVerificationEmailAction, {
    onSuccess: () => {
      setInfoMessage('Email de verificare retrimis cu succes!')
      toast.success('Email de verificare retrimis cu succes!')
    },
    onError: ({ err }) => {
      setInfoMessage('Eroare la retrimiterea email-ului. Email-ul se poate trimite o dată la 5 minute.')
      toast.error(err.message || 'Eroare la retrimiterea email-ului')
    }
  })

  return (
    <>
      <Alert className="mb-6 border-blue-200 bg-orange-50">
        <Mail className="h-4 w-4 " />
        <div>
          <div className="flex items-center justify-between">
            <p>
              <strong>Verificare email necesară:</strong> Pentru a continua cu configurarea profilului, trebuie să-ți
              verifici adresa de email. Verifică-ți inbox-ul și urmează link-ul din email.
            </p>
            <div className="flex items-center space-x-2 ml-4">
              <Button
                variant="default"
                size="sm"
                onClick={() => execute({})}
                disabled={isPending}
                className="whitespace-nowrap"
              >
                {isPending ? (
                  <>
                    <Clock className="h-3 w-3 mr-1 animate-spin" />
                    Se trimite...
                  </>
                ) : (
                  <>
                    <Mail className="h-3 w-3 mr-1" />
                    Retrimite email
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </Alert>
      {infoMessage && <p className="font-bold">{infoMessage}</p>}
    </>
  )
}
