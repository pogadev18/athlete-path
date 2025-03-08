'use client'

import { AlignJustify } from 'lucide-react'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { MVP_LINKS, PAGE_LINKS } from './header-links'

export const MobileMvpNavigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="block 3l:hidden">
      <Button onClick={() => setIsMenuOpen(true)} variant="ghost" size="icon" className="hover:bg-transparent ">
        <AlignJustify className={cn('h-10 w-8 text-black hover:text-primary block', {})} />
      </Button>

      <Sheet open={isMenuOpen} onOpenChange={() => setIsMenuOpen(false)}>
        <SheetContent className="w-[85%]" side="left">
          <div className="flex flex-col h-full">
            <div className="links-wrapper flex-1">
              <SheetHeader>
                <SheetTitle className="text-left mb-5">Meniu</SheetTitle>
                <SheetDescription asChild>
                  <>
                    <ul className="flex flex-col justify-start items-start gap-0">
                      {MVP_LINKS.map((link, index) => (
                        <Button
                          key={index}
                          onClick={() => setIsMenuOpen(false)}
                          variant="link"
                          asChild
                          className="p-0 text-black hover:text-primary text-[18px]"
                        >
                          <Link href={link.href || ''}>{link.title}</Link>
                        </Button>
                      ))}
                    </ul>
                    <hr />
                    <ul className="flex flex-col justify-start items-start gap-0">
                      {PAGE_LINKS.map((link, index) => (
                        <Button
                          key={index}
                          onClick={() => setIsMenuOpen(false)}
                          variant="link"
                          asChild
                          className="p-0 text-black hover:text-primary text-[18px]"
                        >
                          <Link href={link.href || ''}>{link.title}</Link>
                        </Button>
                      ))}
                    </ul>
                  </>
                </SheetDescription>
              </SheetHeader>
            </div>
            <div className="footer-wrapper text-center">
              <div>
                <hr />
                <Image
                  className="relative rounded-t-md m-auto my-3"
                  src="/logo_black.svg"
                  alt="Logo Image"
                  width={60}
                  height={100}
                  priority
                />
                <div className="italic">Construim viitorul sportului românesc.</div>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
