'use client'

import { useState } from 'react'

export const VTSWaitingList = () => {
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call - replace with actual implementation
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsSubmitted(true)
    setIsLoading(false)
    setEmail('')
  }

  return (
    <section className="mb-16">
      <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center">
        <h2 className="mb-4">Înscrie-te pe lista de așteptare</h2>
        <p className="mb-8 max-w-2xl mx-auto">
          Fii primul care află când bateria noastră de evaluare psihologică devine disponibilă. Obține acces timpuriu și
          actualizări despre momentul lansării.
        </p>

        {!isSubmitted ? (
          <form onSubmit={handleWaitlistSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Introduceți adresa de email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="number"
                placeholder="Introduceți numărul de telefon"
                required
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="bg-primaryOrange text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Se înscrie...' : 'Înscrie-te pe listă'}
              </button>
            </div>
          </form>
        ) : (
          <div className="max-w-md mx-auto">
            <div className="bg-green-100 border border-green-400 rounded-lg p-4">
              <div className="flex items-center justify-center mb-2">
                <span className="text-green-600 text-2xl">✓</span>
              </div>
              <h3 className="text-green-800 font-semibold mb-1">Adăugat cu succes pe lista de așteptare!</h3>
              <p className="text-green-700 text-sm">Te vom anunța de îndată ce evaluările devin disponibile.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
