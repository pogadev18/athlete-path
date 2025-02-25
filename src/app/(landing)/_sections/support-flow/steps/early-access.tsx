import { motion, AnimatePresence } from 'framer-motion'
import { Check, PartyPopper, User } from 'lucide-react'
import type { Athlete } from './athletes-grid'

import type { SupportOption } from '../components/support-option-card'
import { NewsletterForm } from '@/app/(coming-soon)/newsletter-form'

type EarlyAccessProps = {
  athlete: Athlete
  supportDetails: {
    option: SupportOption | null
    amount: number
  }
  onReset: () => void
}

const TRUST_POINTS = [
  'Vei primi notificare exclusivă la lansare',
  'Beneficiile selectate rămân garantate',
  'Zero obligații financiare până la lansare',
  'Email-ul tău este în siguranță'
]

const EARLY_ACCESS_BENEFITS = [
  'Acces prioritar la platformă ',
  'Badge special "Founding Supporter"',
  'Beneficii exclusive permanente'
]

export const EarlyAccess = ({ athlete, supportDetails, onReset }: EarlyAccessProps) => {
  return (
    <div className="flex flex-col h-full">
      {/* Fixed Header */}
      <div className="sticky top-0 bg-white py-0 m:py-5 border-b">
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="mb-8"
        >
          <div className="hidden m:flex w-20 h-20 mx-auto bg-orange-100 rounded-full items-center justify-center">
            <PartyPopper className="w-10 h-10 text-orange-500" />
          </div>
          <p className="hidden m:block text-center mt-4 font-bold">
            Felicitări! Ești printre pionierii care modelează viitorul sportului românesc!
          </p>
          <p className="block m:hidden text-center mt-4 font-bold">
            Felicitări! Ești printre pionierii care modelează viitorul sportului românesc! 🎉
          </p>
        </motion.div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto py-6">
        {/* We launch soon */}
        <div className="mb-5 px-2 text-center w-full m:w-[450px] m-auto flex justify-center flex-col gap-3 items-center">
          <h3 className="mt-4 text-2xl">Lansăm în curând!</h3>
          <p>
            Suntem în etapa de testare a platformei și lucrăm la înființarea oficială a ONG-ului Athlete Path pentru a
            asigura transparență totală și conformitate legală.
          </p>
        </div>

        {/* Email Collection */}
        <div className="mb-5 px-2 text-center w-full m:w-[450px] m-auto flex justify-center flex-col gap-3 items-center">
          <h3 className="mt-4 text-2xl">Vrei să fii la curent cu evoluția și să știi când donațiile se pot accepta?</h3>
          <p>
            Tot ce trebuie să faci este să îți lași adresa de email și vei fi notificat imediat ce platforma este gata
            de utilizare.
          </p>
          <ul className="flex flex-col gap-2">
            {TRUST_POINTS.map((point, index) => (
              <li key={index} className="flex items-center gap-2">
                <div className="rounded-full bg-orange-100 p-1">
                  <Check className="w-4 h-4 text-orange-600" />
                </div>
                <span className="text-sm block text-left">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Program Fondator */}
        <div className="px-2 text-center w-full m:w-[450px] m-auto flex justify-center flex-col gap-3 items-center">
          <h3 className="mt-4 text-2xl">Vei fi înscris în programul fondator</h3>
          <ul className="flex flex-col gap-2">
            {EARLY_ACCESS_BENEFITS.map((point, index) => (
              <li key={index} className="flex items-center gap-2">
                <div className="rounded-full bg-orange-100 p-1">
                  <Check className="w-4 h-4 text-orange-600" />
                </div>
                <span className="text-sm block text-left">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="sticky bottom-0 px-6 pt-5 pb-2 m:py-5 bg-white border-t border-gray-300">
        <AnimatePresence mode="wait">
          <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
            <NewsletterForm addSupportEvent />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
