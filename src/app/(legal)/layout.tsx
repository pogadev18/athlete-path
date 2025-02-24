import { appConfig } from '@/app-config'
import { ReactNode } from 'react'
import { redirect } from 'next/navigation'

export default function Layout({ children }: { children: ReactNode }) {
  if (appConfig.mode === 'comingSoon') redirect('/')

  return (
    <div className="relative">
      <div className="relative z-20 mx-auto container prose py-12 ">{children}</div>
    </div>
  )
}
