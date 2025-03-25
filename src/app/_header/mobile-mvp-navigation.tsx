'use client'

import { AlignJustify } from 'lucide-react'
import clsx from 'clsx'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { MVP_LINKS, PAGE_LINKS } from './header-links'
import { MenuIcon } from '@/components/menu-icon'

export const MobileMvpNavigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div>
      <Button
        onClick={() => setIsMenuOpen(true)}
        variant="ghost"
        size="icon"
        className="hover:bg-transparent hover:text-orange-700 w-full "
      >
        <MenuIcon className="text-black hover:text-orange-700" size="lg" strokeWidth={2} variant="minimal" />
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
                          className={clsx('p-0 text-black hover:text-primary text-[18px]', {
                            'bg-primary text-white px-4 hover:bg-orange-700 hover:text-white hover:no-underline mt-2':
                              link.isCTA
                          })}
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
