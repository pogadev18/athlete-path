'use client'

import { useScrollToSection } from '@/hooks/use-scroll-to-section'

export function DashboardClientWrapper({ children }: { children: React.ReactNode }) {
  useScrollToSection()
  return <>{children}</>
}