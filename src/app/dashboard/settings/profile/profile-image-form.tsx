'use client'

import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { z } from 'zod'
import { useRef } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { LoaderButton } from '@/components/loader-button'
import { useToast } from '@/components/ui/use-toast'
import { updateProfileImageAction } from './actions'
import { MAX_UPLOAD_IMAGE_SIZE, MAX_UPLOAD_IMAGE_SIZE_IN_MB } from '@/app-config'
import { useServerAction } from 'zsa-react'

const uploadImageSchema = z.object({
  file: z.instanceof(File).refine((file) => file.size < MAX_UPLOAD_IMAGE_SIZE, {
    message: `Imaginea ta trebuie să aibă o dimensiune mai mică de ${MAX_UPLOAD_IMAGE_SIZE_IN_MB}MB.`
  })
})

export function ProfileImageForm() {
  const { toast } = useToast()
  const formRef = useRef<HTMLFormElement>(null)

  const form = useForm<z.infer<typeof uploadImageSchema>>({
    resolver: zodResolver(uploadImageSchema),
    defaultValues: {}
  })

  const { execute: uploadImage, isPending } = useServerAction(updateProfileImageAction, {
    onError: ({ err }) => {
      toast({
        title: 'Error',
        description: err.message || 'Ceva nu a funcționat. Încearcă din nou.',
        variant: 'destructive'
      })
    },
    onSuccess: () => {
      toast({
        title: 'Imagine încărcată',
        description: 'Imaginea ta a fost încărcată cu succes!'
      })
      formRef.current?.reset()
    }
  })

  const onSubmit: SubmitHandler<z.infer<typeof uploadImageSchema>> = (values) => {
    const formData = new FormData()
    formData.append('file', values.file!)
    uploadImage({ fileWrapper: formData })
  }

  return (
    <Form {...form}>
      <form ref={formRef} onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 flex gap-2">
        <FormField
          control={form.control}
          name="file"
          render={({ field: { value, onChange, ...fieldProps } }) => (
            <FormItem>
              <FormLabel>Imagine</FormLabel>
              <FormControl>
                <Input
                  {...fieldProps}
                  type="file"
                  accept="image/*"
                  onChange={(event) => {
                    const file = event.target.files && event.target.files[0]
                    onChange(file)
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <LoaderButton isLoading={isPending}>Încarcă</LoaderButton>
      </form>
    </Form>
  )
}
