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
  const findBenefitsBasedOnAmount = (amount: number) => {
    // amount is between 10 and 29
    if (amount >= 10 && amount < 30) {
      return [
        '1 Share în Prize Pool',
        'Certificat digital de suporter',
        'Updates despre progresul atletului',
        'Mulțumiri pe social media',
        'Câștiguri lunare potențiale din Prize Pool'
      ]
    }

    // amount is between 30 and 49
    if (amount >= 30 && amount < 50) {
      return [
        '3 Shares în Prize Pool',
        'Certificat digital de suporter',
        'Updates despre progresul atletului',
        'Mulțumiri pe social media',
        'Video personalizat de mulțumire',
        'Invitație la următoarea competiție',
        'Câștiguri lunare triple din Prize Pool'
      ]
    }

    // amount is 50 or above
    if (amount >= 50) {
      const numberOfShares = Math.floor(amount / 10)

      return [
        `${numberOfShares} Shares în Prize Pool`,
        'Certificat digital de suporter',
        'Updates despre progresul atletului',
        'Mulțumiri pe social media',
        'Video personalizat de mulțumire',
        'Invitație la următoarea competiție',
        'Meet & Greet cu atletul',
        'Tricou / echipament oficial semnat',
        'Câștiguri lunare maxime din Prize Pool'
      ]
    }

    // amount is below 10
    if (amount < 10) {
      return ['Certificat digital de suporter']
    }
  }

  const benefitsToDisplay = findBenefitsBasedOnAmount(supportDetails.amount)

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
        {/* Athlete Info */}
        <div className="athlete-box mb-5 py-10 px-2 w-full m:w-[450px] m-auto border flex justify-center flex-col gap-5 items-center rounded-md shadow-md">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-gray-400" />
            </div>
            <div className="text-left">
              <p className="font-bold">{athlete.name}</p>
              <p>Suma aleasă: {supportDetails.amount.toLocaleString()}€</p>
            </div>
          </div>

          <div>
            <p className="font-bold mb-3">Beneficii viitoare</p>
            <ul className="flex flex-col gap-2">
              {benefitsToDisplay &&
                benefitsToDisplay.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <div className="rounded-full bg-orange-100 p-1">
                      <Check className="w-4 h-4 text-orange-600" />
                    </div>
                    <span className="text-sm block text-left">{benefit}</span>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        {/* We launch soon */}
        <div className="mb-5 px-2 text-center w-full m:w-[450px] m-auto flex justify-center flex-col gap-3 items-center">
          <h3 className="mt-4 text-2xl">Lansăm în curând!</h3>
          <p>
            Suntem în etapa finală de dezvoltare și implementare a sistemului de plăți pentru a asigura tranzacții
            sigure.
          </p>
        </div>

        {/* Email Collection */}
        <div className="mb-5 px-2 text-center w-full m:w-[450px] m-auto flex justify-center flex-col gap-3 items-center">
          <h3 className="mt-4 text-2xl">Vrei să fii primul care află când lansăm?</h3>
          <p>
            Tot ce trebuie să faci este să îți lași adresa de email și vei fi notificat imediat ce platforma este live.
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
            <NewsletterForm />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
