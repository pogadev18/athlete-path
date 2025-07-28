'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function SignedOutPage() {
  const router = useRouter()
  useEffect(() => {
    router.refresh()
  }, [])

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      <h1 className="text-center mb-3">Deconectare reușită</h1>
      <h3 className="text-center">
        Ai fost deconectat cu succes. Te poți conecta din nou în contul tău oricând dorești.
      </h3>

      <div className="mx-auto text-center mt-5">
        <Button asChild className="w-[250px]">
          <Link href="/sign-in">Conectează-te</Link>
        </Button>
      </div>
    </div>
  )
}
