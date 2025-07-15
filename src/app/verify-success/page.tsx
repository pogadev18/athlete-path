import { Button } from '@/components/ui/button'
import { getCurrentUser } from '@/lib/session'
import Link from 'next/link'

const textVerificatSuccess = 'Email-ul a fost verificat cu succes. Acum poți să folosesti contul tău Athlete Path.'

export default async function VerifySuccess() {
  const user = await getCurrentUser()
  const userRole = user?.role

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      <h1 className="mb-3">Email-ul a fost verificat cu succes</h1>
      <h3>{textVerificatSuccess}</h3>

      <Button asChild className="inline-block mt-10">
        <Link href={`/dashboard/${userRole}`}>Profilul meu</Link>
      </Button>
    </div>
  )
}
