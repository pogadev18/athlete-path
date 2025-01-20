'use client'

import { Button } from '@/components/ui/button'
import useMediaQuery from '@/hooks/use-media-query'
import { BookIcon, SearchIcon, UsersIcon } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export const MVP_LINKS = [
  {
    title: 'Cum funcționează',
    href: '/#howItWorks'
  },
  {
    title: 'Prize Pool',
    href: '/#prizePool'
  },
  {
    title: 'Atleți',
    href: '/#athletes'
  },
  {
    title: 'Misiunea noastră',
    href: '/#roadmap'
  },
  {
    title: 'Distribuția veniturilor',
    href: '/#revenueChart'
  },
  {
    title: 'Întrebări frecvente',
    href: '/#faq'
  }
]

export function HeaderLinks({ isAuthenticated }: { isAuthenticated: boolean }) {
  const path = usePathname()
  const { isMobile } = useMediaQuery()
  const isLandingPage = path === '/'

  if (isMobile) return null

  return (
    <>
      {!isLandingPage && isAuthenticated && (
        <div className="hidden md:flex items-center gap-2">
          <Button variant={'link'} asChild className="flex items-center justify-center gap-2">
            <Link href={'/dashboard'}>
              <UsersIcon className="w-4 h-4" /> Your Groups
            </Link>
          </Button>

          <Button variant={'link'} asChild className="flex items-center justify-center gap-2">
            <Link href={'/browse'}>
              <SearchIcon className="w-4 h-4" /> Browse Groups
            </Link>
          </Button>

          <Button variant={'link'} asChild className="flex items-center justify-center gap-2">
            <Link href={'/docs'}>
              <BookIcon className="w-4 h-4" /> API Docs
            </Link>
          </Button>
        </div>
      )}

      {(isLandingPage || !isAuthenticated) && (
        <div className="hidden m:flex gap-4">
          {MVP_LINKS.map((link, index) => (
            <Button key={index} variant="link" asChild className="p-0 text-black hover:text-primary">
              <Link href={link.href || ''}>{link.title}</Link>
            </Button>
          ))}
        </div>
      )}
    </>
  )
}
