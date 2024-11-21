'use client'

import React, { FC, useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import { ArrowBigUp } from 'lucide-react'

type BackToTopArrowProps = {
  sectionLink: string
}

export const BackToTopArrow: FC<BackToTopArrowProps> = ({ sectionLink }) => {
  const [hasScrolled, setHasScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!hasScrolled) return null

  return (
    <div
      className={cn('z-40 fixed right-8 bottom-8 transition-all duration-500', {
        'opacity-100': hasScrolled,
        'opacity-0': !hasScrolled
      })}
    >
      <Button
        className="w-[40px] h-[40px] m:w-[60px] m:h-[60px] p-0 rounded-full bg-primary hover:bg-orange-700"
        variant="ghost"
        asChild
      >
        <Link href={sectionLink}>
          <ArrowBigUp className="m:h-11 m:w-11 text-white" />
        </Link>
      </Button>
    </div>
  )
}
