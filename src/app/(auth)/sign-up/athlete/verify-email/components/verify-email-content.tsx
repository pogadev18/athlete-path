'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Mail, RefreshCw, CheckCircle } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useServerAction } from 'zsa-react'
import { resendVerificationEmailAction, checkEmailVerifiedAction } from '../actions'
import { useRouter } from 'next/navigation'
import { LoaderButton } from '@/components/loader-button'
import Link from 'next/link'

export default function VerifyEmailContent() {
  const router = useRouter()
  const [isResending, setIsResending] = useState(false)
  const [resendSuccess, setResendSuccess] = useState(false)
  const [isChecking, setIsChecking] = useState(false)

  const { execute: resendEmail } = useServerAction(resendVerificationEmailAction, {
    onSuccess() {
      setResendSuccess(true)
      setIsResending(false)
      setTimeout(() => setResendSuccess(false), 5000)
    },
    onError() {
      setIsResending(false)
    }
  })

  const { execute: checkVerified } = useServerAction(checkEmailVerifiedAction, {
    onSuccess(data) {
      if (data.data.verified) {
        router.push('/sign-up/athlete/complete-profile')
      }
      setIsChecking(false)
    },
    onError() {
      setIsChecking(false)
    }
  })

  // Check email verification status every 5 seconds
  useEffect(() => {
    const interval = setInterval(async () => {
      await checkVerified()
    }, 5000)

    return () => clearInterval(interval)
  }, [checkVerified])

  const handleResendEmail = async () => {
    setIsResending(true)
    await resendEmail()
  }

  const handleManualCheck = async () => {
    setIsChecking(true)
    await checkVerified()
  }

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      <h1 className="text-center mb-3">Verifică-ți email-ul</h1>
      <h3 className="text-center">Am trimis un email de verificare la adresa ta</h3>

      <div className="m:w-[400px] mt-10 mx-auto">
        <Alert>
          <Mail className="h-4 w-4" />
          <AlertDescription>
            Verifică-ți căsuța de email și apasă pe link-ul de confirmare pentru a continua. Dacă nu găsești email-ul,
            verifică și folderul de spam.
          </AlertDescription>
        </Alert>

        {resendSuccess && (
          <Alert className="bg-green-50 border-green-200">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              Email-ul de verificare a fost retrimis cu succes!
            </AlertDescription>
          </Alert>
        )}

        <div className="space-y-3 my-5">
          <LoaderButton className="w-full" onClick={handleResendEmail} isLoading={isResending} disabled={resendSuccess}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Retrimite email-ul
          </LoaderButton>

          <LoaderButton className="w-full" onClick={handleManualCheck} isLoading={isChecking}>
            <CheckCircle className="mr-2 h-4 w-4" />
            Am verificat email-ul
          </LoaderButton>
        </div>

        <div className="text-center">
          <p>Ai verificat deja email-ul?</p>
          <Button
            variant="link"
            className="text-primaryOrange"
            onClick={() => router.push('/sign-up/athlete/complete-profile')}
          >
            Continuă cu completarea profilului
          </Button>
        </div>

        <hr className="my-5" />

        <p className="text-center">
          Ai nevoie de ajutor?{' '}
          <Link href="mailto:contact@athletepath.pro" className="text-primaryOrange hover:underline">
            Contactează-ne
          </Link>
        </p>
      </div>
    </div>
  )
}
