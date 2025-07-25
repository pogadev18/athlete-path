'use client'

import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { ChevronLeft, ChevronRight, Info } from 'lucide-react'
import { ProfileCompletionData } from '../complete-profile-content'
import { useServerAction } from 'zsa-react'
import { updateProfileAction } from '../../actions'
import { LoaderButton } from '@/components/loader-button'
import { useState } from 'react'

const parentInfoSchema = z.object({
  parentEmail: z.string().email('Email-ul părintelui nu este valid'),
  parentPhone: z
    .string()
    .regex(/^(\+40|0)?[0-9]{9,10}$/, 'Numărul de telefon nu este valid')
    .transform((val) => {
      if (!val) return val
      if (val.startsWith('+40')) return val
      if (val.startsWith('0')) return '+4' + val
      return '+40' + val
    })
    .optional()
    .or(z.literal(''))
})

interface ParentInfoStepProps {
  data: Partial<ProfileCompletionData>
  updateData: (data: Partial<ProfileCompletionData>) => void
  onNext: () => void
  onBack: () => void
}

export default function ParentInfoStep({ data, updateData, onNext, onBack }: ParentInfoStepProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const { execute } = useServerAction(updateProfileAction, {
    onSuccess() {
      onNext()
      setIsSubmitting(false)
    },
    onError() {
      setIsSubmitting(false)
    }
  })

  const form = useForm<z.infer<typeof parentInfoSchema>>({
    resolver: zodResolver(parentInfoSchema),
    defaultValues: {
      parentEmail: data.parentEmail || '',
      parentPhone: data.parentPhone || ''
    }
  })

  async function onSubmit(values: z.infer<typeof parentInfoSchema>) {
    setIsSubmitting(true)
    
    const updates = {
      parentEmail: values.parentEmail,
      parentPhone: values.parentPhone
    }
    
    updateData(updates)
    await execute(updates)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
          <h3>Informații Părinte/Tutore</h3>
          
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              Pentru sportivii minori este necesară aprobarea părintelui sau tutorelui legal. 
              Părintele va primi un email pentru a confirma înregistrarea.
            </AlertDescription>
          </Alert>

          <FormField
            control={form.control}
            name="parentEmail"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email părinte/tutore *</FormLabel>
                <FormControl>
                  <Input {...field} type="email" placeholder="parinte@gmail.com" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="parentPhone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Telefon părinte/tutore (opțional)</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="0722123456" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex justify-between">
          <Button 
            type="button" 
            variant="outline" 
            onClick={onBack}
            disabled={isSubmitting}
          >
            <ChevronLeft className="mr-2 h-4 w-4" />
            Înapoi
          </Button>
          <LoaderButton 
            type="submit" 
            size="lg" 
            isLoading={isSubmitting}
          >
            Finalizează
            <ChevronRight className="ml-2 h-4 w-4" />
          </LoaderButton>
        </div>
      </form>
    </Form>
  )
}