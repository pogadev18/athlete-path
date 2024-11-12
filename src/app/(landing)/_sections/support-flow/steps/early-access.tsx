import { motion, AnimatePresence } from 'framer-motion'
import { Check, PartyPopper, User, ArrowLeft } from 'lucide-react'
import type { Athlete } from './athletes-grid'

import type { SupportOption } from '../components/support-option-card'
import { NewsletterForm } from '@/app/(coming-soon)/newsletter-form'
import { Button } from '@/components/ui/button'

type EarlyAccessProps = {
  athlete: Athlete
  supportDetails: {
    option: SupportOption | null
    amount: number
  }
  onReset: () => void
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

export const EarlyAccess = ({ athlete, supportDetails, onReset }: EarlyAccessProps) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      console.log('Submitting email:', email)
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto py-6">
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="mb-8"
        >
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
            <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleSubmit} className="space-y-6">
              <NewsletterForm />
            </motion.div>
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
    </div>
  )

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
          <motion.form
            key="email-form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <NewsletterForm />
          </motion.form>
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
        <div>
          <Button
            onClick={onReset}
            variant="ghost"
            className="mt-4 text-gray-600 hover:text-gray-800 flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Vezi și alți sportivi
          </Button>
        </div>
      </div>
    </div>
  )
}
