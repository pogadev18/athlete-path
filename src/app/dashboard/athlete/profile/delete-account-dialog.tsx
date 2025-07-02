'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { LoaderButton } from '@/components/loader-button'
import { useToast } from '@/components/ui/use-toast'
import { deleteAccountAction } from './actions'
import { AlertTriangle, Eye, EyeOff } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useServerAction } from 'zsa-react'

const deleteAccountSchema = z.object({
  password: z.string().min(1, 'Parola este obligatorie pentru ștergerea contului'),
  confirmation: z.boolean().refine((val) => val === true, {
    message: 'Trebuie să confirmi că înțelegi consecințele'
  })
})

export function DeleteAccountDialog() {
  const { toast } = useToast()
  const [open, setOpen] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const form = useForm<z.infer<typeof deleteAccountSchema>>({
    resolver: zodResolver(deleteAccountSchema),
    defaultValues: {
      password: '',
      confirmation: false
    }
  })

  const { execute: deleteAccount, isPending } = useServerAction(deleteAccountAction, {
    onError: ({ err }) => {
      toast({
        title: 'Eroare',
        description: err.message || 'Nu s-a putut șterge contul.',
        variant: 'destructive'
      })
    },
    onSuccess: () => {
      toast({
        title: 'Cont șters',
        description: 'Contul tău a fost șters cu succes.'
      })
      // User will be redirected after account deletion
    }
  })

  const onSubmit = (values: z.infer<typeof deleteAccountSchema>) => {
    deleteAccount({ password: values.password })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="destructive">Șterge contul</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-red-600">
                <AlertTriangle className="h-5 w-5" />
                Șterge permanent contul
              </DialogTitle>
              <DialogDescription>
                Această acțiune este ireversibilă. Toate datele tale vor fi șterse definitiv și nu vor putea fi recuperate.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <Alert className="border-red-200 bg-red-50">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800">
                  <strong>Ce se va întâmpla când îți ștergi contul:</strong>
                  <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
                    <li>Profilul tău va fi șters definitiv și imediat</li>
                    <li>Toate campaniile tale vor fi închise permanent</li>
                    <li>Toate datele personale vor fi eliminate din sistem</li>
                    <li>Contul nu va mai putea fi accesat niciodată</li>
                    <li>Va trebui să creezi un cont complet nou pentru a folosi din nou platforma</li>
                  </ul>
                </AlertDescription>
              </Alert>

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirmă parola pentru a continua</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          {...field}
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Introdu parola curentă"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7 p-0"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="confirmation"
                render={({ field }) => (
                  <FormItem className="flex items-start space-x-3 space-y-0">
                    <FormControl>
                      <input
                        type="checkbox"
                        checked={field.value}
                        onChange={field.onChange}
                        className="mt-1"
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="font-normal">
                        Înțeleg că ștergerea contului meu este definitivă și nu poate fi anulată
                      </FormLabel>
                      <FormMessage />
                    </div>
                  </FormItem>
                )}
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setOpen(false)
                  form.reset()
                }}
              >
                Anulează
              </Button>
              <LoaderButton
                type="submit"
                variant="destructive"
                isLoading={isPending}
                disabled={!form.watch('confirmation')}
              >
                Șterge contul definitiv
              </LoaderButton>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}