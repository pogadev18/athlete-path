'use client'

import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { z } from 'zod'
import { useRef, useState } from 'react'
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
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [selectedFileName, setSelectedFileName] = useState<string>('')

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
      setSelectedFileName('')
    }
  })

  const onSubmit: SubmitHandler<z.infer<typeof uploadImageSchema>> = (values) => {
    const formData = new FormData()
    formData.append('file', values.file!)
    uploadImage({ fileWrapper: formData })
  }

  return (
    <Form {...form}>
      <form ref={formRef} onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 gap-2">
        <FormField
          control={form.control}
          name="file"
          render={({ field: { value, onChange, ...fieldProps } }) => (
            <FormItem>
              <FormLabel>Imagine</FormLabel>
              <FormControl>
                <div className="flex items-center gap-3">
                  <input
                    {...fieldProps}
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(event) => {
                      const file = event.target.files && event.target.files[0]
                      if (file) {
                        setSelectedFileName(file.name)
                        onChange(file)
                      } else {
                        setSelectedFileName('')
                        onChange(null)
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primaryOrange hover:bg-primaryOrange/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primaryOrange"
                  >
                    Alege fișier
                  </button>
                  <span className="text-sm text-gray-600">{selectedFileName || 'Niciun fișier selectat'}</span>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <LoaderButton
          isLoading={isPending}
          className="bg-white border border-primaryOrange text-black hover:text-white hover:bg-orange-700"
        >
          Încarcă
        </LoaderButton>
        <p className="text-sm">După ce încarci fotografia, apasă pe butonul "Încarcă"</p>
      </form>
    </Form>
  )
}
