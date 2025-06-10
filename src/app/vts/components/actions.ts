'use server'

import { env } from '@/env'
import { unauthenticatedAction } from '@/lib/safe-action'
import { createVtsWaitingListUseCase } from '@/use-cases/vts-waiting-list'
import { z } from 'zod'

const waitingListSchema = z.object({
  email: z.string().email(),
  phoneNumber: z.string().min(10, 'Numărul de telefon trebuie să aibă cel puțin 10 cifre (ex: 0711222333)').optional(),
  agreedToTerms: z.boolean().refine((val) => val, {
    message: 'Trebuie să accepți termenii și condițiile'
  })
})

export const createVtsWaitingListAction = unauthenticatedAction
  .createServerAction()
  .input(waitingListSchema)
  .handler(async ({ input: { email, phoneNumber, agreedToTerms } }) => {
    console.log('🔍 Server Action Started:', { email, phoneNumber, agreedToTerms })

    if (!email) {
      console.error('❌ Missing email')
      throw new Error('Email is required')
    }

    if (!agreedToTerms) {
      console.error('❌ Terms not agreed')
      throw new Error('You must agree to the terms and conditions')
    }

    try {
      await createVtsWaitingListUseCase({ email, phoneNumber, agreedToTerms })
      console.log('✅ Waiting list entry created successfully')
      return { success: true, message: 'Te-ai înscris cu succes pe lista de așteptare!' }
    } catch (error) {
      console.error('❌ Error during waiting list entry creation:', error)
      throw new Error('A apărut o eroare la crearea înscrierii pe lista de așteptare. Te rugăm să încerci din nou.')
    }
  })
