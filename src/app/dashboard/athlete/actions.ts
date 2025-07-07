'use server'

import { sendProfileForApprovalUseCase } from '@/use-cases/profile-completion'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function sendProfileForApprovalAction() {
  try {
    await sendProfileForApprovalUseCase()
    revalidatePath('/dashboard/athlete')
  } catch (error) {
    console.error('Error sending profile for approval:', error)
    throw new Error('Failed to send profile for approval')
  }
}
