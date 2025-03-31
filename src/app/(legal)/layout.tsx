import { ReactNode } from 'react'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      <div className="relative z-20 mx-auto">{children}</div>
    </div>
  )
}
