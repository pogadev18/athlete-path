'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useToast } from '@/components/ui/use-toast'
import { useServerAction } from 'zsa-react'
import { adminLoginAction } from './actions'

export default function AdminLogin() {
  const router = useRouter()
  const { toast } = useToast()
  
  const { execute, isPending, error } = useServerAction(adminLoginAction, {
    onSuccess() {
      toast({
        title: 'Autentificare reușită',
        description: 'Bine ai venit în panoul de administrare!'
      })
      router.refresh()
    }
  })
  
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    const formData = new FormData(e.currentTarget)
    const username = formData.get('username') as string
    const password = formData.get('password') as string
    const pin = formData.get('pin') as string
    
    execute({ username, password, pin })
  }
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Autentificare Admin</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error.message}</AlertDescription>
              </Alert>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="username">Nume utilizator</Label>
              <Input
                id="username"
                name="username"
                type="text"
                required
                disabled={isPending}
                autoComplete="username"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Parolă</Label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                disabled={isPending}
                autoComplete="current-password"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="pin">Cod PIN (4 cifre)</Label>
              <Input
                id="pin"
                name="pin"
                type="text"
                pattern="[0-9]{4}"
                maxLength={4}
                required
                disabled={isPending}
                placeholder="0000"
                autoComplete="off"
              />
            </div>
            
            <Button
              type="submit"
              className="w-full"
              disabled={isPending}
            >
              {isPending ? 'Autentificare...' : 'Autentificare'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}