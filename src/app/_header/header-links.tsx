'use client'

import { Button } from '@/components/ui/button'
import useMediaQuery from '@/hooks/use-media-query'
import { BookIcon, SearchIcon, UsersIcon } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export const MVP_LINKS = [
  {
    title: 'Atleți',
    href: '/athletes'
  },
  {
    title: 'Cum funcționează',
    href: '/#howItWorks'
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

export const PAGE_LINKS = [
  // {
  //   title: 'Evaluări psihologice',
  //   href: '/vts'
  // },
  {
    title: 'Despre noi',
    href: '/about'
  },
  {
    title: 'Echipă',
    href: '/team'
  },
  {
    title: 'Manifest',
    href: '/manifest'
  },
  {
    title: 'Inițiative susținute',
    href: '/initiative-sustinute'
  },
  {
    title: 'Contact',
    href: '/contact'
  },
  {
    title: 'Susține Athlete Path',
    href: '/suport',
    isCTA: true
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
        <div className="hidden items-center gap-10">
          <div className="hidden l:flex gap-4">
            {MVP_LINKS.map((link, index) => (
              <Button key={index} variant="link" asChild className="p-0 text-black hover:text-primary">
                <Link href={link.href || ''}>{link.title}</Link>
              </Button>
            ))}
          </div>
          <div className="relative after:h-[20px] after:w-[1px] after:bg-black after:absolute after:left-[-15px] after:top-[10px] border-black hidden l:flex gap-4">
            {PAGE_LINKS.map((link, index) => (
              <Button key={index} variant="link" asChild className="p-0 text-black hover:text-primary">
                <Link href={link.href || ''}>{link.title}</Link>
              </Button>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
