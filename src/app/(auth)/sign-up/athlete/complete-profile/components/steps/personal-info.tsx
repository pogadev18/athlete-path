'use client'

import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { CalendarIcon, ChevronRight } from 'lucide-react'
import { format, subYears } from 'date-fns'
import { ro } from 'date-fns/locale'
import { cn } from '@/lib/utils'
import { ProfileCompletionData } from '../complete-profile-content'
import { useServerAction } from 'zsa-react'
import { updateProfileAction } from '../../actions'
import { LoaderButton } from '@/components/loader-button'
import { useState } from 'react'

const personalInfoSchema = z.object({
  fullName: z
    .string()
    .min(5, 'Numele complet trebuie să aibă cel puțin 5 caractere')
    .regex(/^[a-zA-ZăâîșțĂÂÎȘȚ\s-]+$/, 'Numele poate conține doar litere, spații și cratimă'),
  dateOfBirth: z.date({
    required_error: 'Data nașterii este obligatorie'
  }),
  phone: z
    .string()
    .regex(/^(\+40|0)?[0-9]{9,10}$/, 'Numărul de telefon nu este valid')
    .transform((val) => {
      if (val.startsWith('+40')) return val
      if (val.startsWith('0')) return '+4' + val
      return '+40' + val
    })
})

interface PersonalInfoStepProps {
  data: Partial<ProfileCompletionData>
  updateData: (data: Partial<ProfileCompletionData>) => void
  onNext: () => void
  onBack: () => void
}

export default function PersonalInfoStep({ data, updateData, onNext }: PersonalInfoStepProps) {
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

  const form = useForm<z.infer<typeof personalInfoSchema>>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      fullName: data.fullName || '',
      dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
      phone: data.phone || ''
    }
  })

  async function onSubmit(values: z.infer<typeof personalInfoSchema>) {
    setIsSubmitting(true)
    
    const updates = {
      fullName: values.fullName,
      dateOfBirth: values.dateOfBirth.toISOString(),
      phone: values.phone
    }
    
    updateData(updates)
    await execute(updates)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
          <h3>Informații Personale</h3>

          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nume complet</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Ion Popescu" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid m:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="dateOfBirth"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Data nașterii</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          className={cn('w-full pl-3 text-left font-normal', !field.value && 'text-muted-foreground')}
                        >
                          {field.value ? (
                            format(field.value, 'd MMMM yyyy', { locale: ro })
                          ) : (
                            <span>Selectează data</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 min-w-[300px]" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date > new Date() || date < subYears(new Date(), 100)}
                        initialFocus
                        fromYear={1970}
                        toYear={new Date().getFullYear() - 9}
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Număr de telefon</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="0722123456" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <LoaderButton 
            type="submit" 
            size="lg" 
            isLoading={isSubmitting}
          >
            Continuă
            <ChevronRight className="ml-2 h-4 w-4" />
          </LoaderButton>
        </div>
      </form>
    </Form>
  )
}