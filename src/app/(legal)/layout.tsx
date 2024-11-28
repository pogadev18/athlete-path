import { ComingSoonHeader } from '@/app/(coming-soon)/header'
import { appConfig } from '@/app-config'
import { ReactNode } from 'react'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      {appConfig.mode === 'comingSoon' && <ComingSoonHeader />}
      <div className="relative z-20 mx-auto container prose py-12 ">{children}</div>
    </div>
  )
}
