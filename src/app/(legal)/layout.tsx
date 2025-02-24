import { appConfig } from '@/app-config'
import { ReactNode } from 'react'
import NotFound from '../not-found'

export default function Layout({ children }: { children: ReactNode }) {
  if (appConfig.mode === 'comingSoon') {
    return <NotFound />
  }

  return (
    <div className="relative">
      <div className="relative z-20 mx-auto container prose py-12 ">{children}</div>
    </div>
  )
}
