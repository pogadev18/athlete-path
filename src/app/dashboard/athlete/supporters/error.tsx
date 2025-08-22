'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { AlertCircle } from 'lucide-react'

export default function SupportersError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Supporters page error:', error)
  }, [error])

  return (
    <div className="container py-10 sm:max-w-[1000px] m-auto">
      <Card>
        <CardContent className="py-12 text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Oops! Ceva nu a mers bine</h2>
          <p className="text-muted-foreground mb-6">
            Am întâmpinat o problemă la încărcarea datelor despre susținători.
          </p>
          <Button onClick={reset}>Încearcă din nou</Button>
        </CardContent>
      </Card>
    </div>
  )
}