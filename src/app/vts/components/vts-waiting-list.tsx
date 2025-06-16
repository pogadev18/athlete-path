'use client'

import type { FC } from 'react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useServerAction } from 'zsa-react'
import { LoaderButton } from '@/components/loader-button'
import { createVtsWaitingListAction } from './actions'

type VTSWaitingListProps = {
  emailLabel: string
  emailLabelId: string

  phoneLabel: string
  phoneLabelId: string

  termsLabel: string
  termsLabelId: string
}

export const VTSWaitingList: FC<VTSWaitingListProps> = ({
  emailLabel,
  emailLabelId,
  phoneLabel,
  phoneLabelId,
  termsLabel,
  termsLabelId
}) => {
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)

  const { execute, isPending, isError, isSuccess, error } = useServerAction(createVtsWaitingListAction)

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await execute({ agreedToTerms, email, phoneNumber: phone })
  }

  useEffect(() => {
    if (isSuccess) {
      setShowConfirmation(true)
    }
  }, [isSuccess])

  const resetForm = () => {
    setEmail('')
    setPhone('')
    setAgreedToTerms(false)
    setShowConfirmation(false)
  }

  // Show confirmation when successful
  if (showConfirmation) {
    return (
      <section className="mb-16">
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center">
          <div className="max-w-md mx-auto">
            <div className="bg-green-100 border border-green-400 rounded-lg p-6 relative">
              {/* X Close Button */}
              <button
                onClick={resetForm}
                className="absolute top-4 right-4 text-green-600 hover:text-green-800 transition-colors"
                aria-label="Închide și revino la formular"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Success Icon */}
              <div className="flex items-center justify-center mb-4">
                <div className="bg-green-500 rounded-full p-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>

              {/* Success Message */}
              <h3 className="text-green-800 font-semibold text-lg mb-2">Te-ai înscris cu succes!</h3>
              <p className="text-green-700 text-sm leading-relaxed">
                Te-ai înscris cu succes pe lista de așteptare! Te vom ține la curent cu toate noutățile și când bateria
                de evaluare va fi disponibilă.
              </p>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Show form (default state)
  return (
    <section className="mb-16">
      <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center">
        <h2 className="mb-4">Înscrie-te pe lista de așteptare</h2>
        <p className="mb-8 max-w-2xl mx-auto">
          Fii primul care află când bateria noastră de evaluare psihologică devine disponibilă. Obține acces timpuriu și
          actualizări despre momentul lansării.
        </p>

        <form onSubmit={handleWaitlistSubmit} className="max-w-md mx-auto">
          <div className="flex flex-col gap-0">
            <label htmlFor={emailLabelId} className="text-left font-semibold mb-1">
              Adresa de email
            </label>
            <input
              id={emailLabel}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-4 mb-6 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
            <label htmlFor={phoneLabelId} className="text-left font-semibold mb-1">
              Numărul de telefon (ex: 0711222333)
            </label>
            <input
              id={phoneLabel}
              onChange={(e) => setPhone(e.target.value)}
              type="tel"
              value={phone}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
            <div className="text-left mt-6">
              <p className="text-sm mb-2">
                Te vom contacta prin email și/sau telefon pentru a te anunța când evaluările devin disponibile.
              </p>
              <input
                type="checkbox"
                id={termsLabel}
                required
                checked={agreedToTerms}
                className="mr-2 leading-tight"
                onChange={(e) => setAgreedToTerms(e.target.checked)}
              />
              <label htmlFor={termsLabelId} className="text-sm">
                Confirm că am citit și sunt de acord cu&nbsp;
                <Link href="/terms-of-service" className="text-primaryOrange underline">
                  Termenii și Condițiile
                </Link>
                &nbsp;platformei și am luat la cunoștință&nbsp;
                <Link href="/privacy" className="text-primaryOrange underline">
                  Politica
                </Link>{' '}
                privind protecția datelor cu caracter personal.
              </label>
            </div>
            <LoaderButton
              isLoading={isPending}
              disabled={isPending}
              className="bg-primaryOrange text-white px-8 py-3 mt-6 rounded-lg font-semibold hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? 'Se înscrie...' : 'Înscrie-te pe listă'}
            </LoaderButton>
          </div>
        </form>

        {/* Error Message */}
        {isError && (
          <div className="max-w-md mx-auto mt-4">
            <div className="bg-red-100 border border-red-400 rounded-lg p-4">
              <p className="text-red-700 text-sm">
                {error?.message || 'A apărut o eroare la înscriere. Te rugăm să încerci din nou.'}
              </p>
            </div>
          </div>
        </form>
        {isSuccess && (
          <p className="text-white bg-green-600 mt-4 p-4 rounded-md">
            Te-ai înscris cu succes pe lista de așteptare! Te vom ține la curent cu toate noutățile și când bateria de
            evaluare va fi disponibilă.
          </p>
        )}
        {isError && <p className="text-red-600 mt-4">{error?.message || 'A apărut o eroare la înscriere.'}</p>}
      </div>
    </section>
  )
}
