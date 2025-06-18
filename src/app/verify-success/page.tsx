import { Button } from '@/components/ui/button'
import Link from 'next/link'

const textVerificatSuccess = 'Email-ul a fost verificat cu succes. Acum poți să folosesti contul tău Athlete Path.'

export default function VerifySuccess() {
  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      <h2>Email-ul a fost verificat cu succes</h2>
      <p>{textVerificatSuccess}</p>

      <Button asChild>
        <Link href="/dashboard">Profilul meu</Link>
      </Button>
    </div>
  )
}
