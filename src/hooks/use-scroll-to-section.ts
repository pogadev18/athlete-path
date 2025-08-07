'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export function useScrollToSection() {
  const pathname = usePathname()

  useEffect(() => {
    // Only run on the dashboard page
    if (pathname !== '/dashboard/athlete') return

    // Check if there's a hash in the URL
    const hash = window.location.hash
    if (!hash) return

    // Small delay to ensure the page has rendered
    const timeoutId = setTimeout(() => {
      const element = document.querySelector(hash)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 100)

    return () => clearTimeout(timeoutId)
  }, [pathname])
}