'use client'

import { Button } from '@/components/ui/button'
import { useServerAction } from 'zsa-react'
import { sendProfileForApprovalAction } from './actions'
import { useToast } from '@/components/ui/use-toast'
import { LoaderButton } from '@/components/loader-button'

interface SendForApprovalButtonProps {
  isDisabled: boolean
}

export function SendForApprovalButton({ isDisabled }: SendForApprovalButtonProps) {
  const { toast } = useToast()
  
  const { execute: sendForApproval, isPending } = useServerAction(sendProfileForApprovalAction, {
    onSuccess: () => {
      toast({
        title: 'Succes',
        description: 'Profilul tău a fost trimis pentru aprobare.',
      })
    },
    onError: ({ err }) => {
      let errorMessage = err.message
      
      // Handle rate limit errors
      if (err.message === 'Rate limit exceeded') {
        errorMessage = 'Ai atins limita de solicitări. Te rugăm să încerci din nou mai târziu.'
      }
      
      toast({
        title: 'Eroare',
        description: errorMessage || 'Nu s-a putut trimite profilul pentru aprobare.',
        variant: 'destructive',
      })
    },
  })
  
  return (
    <LoaderButton 
      onClick={() => sendForApproval()} 
      disabled={isDisabled}
      isLoading={isPending}
      className="whitespace-nowrap"
    >
      Trimite pentru aprobare
    </LoaderButton>
  )
}