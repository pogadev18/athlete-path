import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, PartyPopper, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Athlete } from './athletes-grid'
import type { SupportOption } from '../components/support-option-card'

type EarlyAccessProps = {
  athlete: Athlete
  supportDetails: {
    option: SupportOption | null
    amount: number
  }
}

const successVariants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 20
    }
  }
}

export const EarlyAccess = ({ athlete, supportDetails }: EarlyAccessProps) => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      // Here you would typically send the email to your backend
      console.log('Submitting email:', email)
    }
  }

  return (
    <div className="max-w-xl mx-auto text-center">
      {/* Success Animation */}
      <motion.div initial="hidden" animate="visible" variants={successVariants} className="mb-8">
        <div className="w-20 h-20 mx-auto bg-orange-100 rounded-full flex items-center justify-center">
          <PartyPopper className="w-10 h-10 text-orange-500" />
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="bg-white rounded-xl p-8 shadow-md">
        <h2 className="text-2xl font-bold mb-2">Ești printre primii susținători!</h2>

        {/* Athlete Info */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-gray-400" />
          </div>
          <div className="text-left">
            <p className="font-medium">{athlete.name}</p>
            <p className="text-sm text-gray-600">Suma aleasă: {supportDetails.amount}€</p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="email-form"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div>
                <label htmlFor="email" className="sr-only">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Introdu adresa ta de email"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-medium"
              >
                Obține acces prioritar
              </Button>
            </motion.form>
          ) : (
            <motion.div
              key="success-message"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
                <Check className="w-8 h-8 text-green-500" />
              </div>
              <p className="text-green-600 font-medium">Vei fi notificat(ă) când începe campania!</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Trust Indicators */}
        <div className="mt-8 space-y-2">
          {['Notificare la lansare', 'Beneficii garantate', 'Zero obligații'].map((text, index) => (
            <div key={index} className="flex items-center justify-center gap-2 text-sm text-gray-600">
              <Check className="w-4 h-4 text-orange-500" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
