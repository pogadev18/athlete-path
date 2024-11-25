'use client'

import { useState } from 'react'
import { ChevronRight, MailIcon } from 'lucide-react'
import React from 'react'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

export const JoinAsAthleteButton = () => {
  const [isOpen, setIsOpen] = useState(false)

  const dialogTitle = 'Îți mulțumim pentru interesul arătat de a te alătura ca sportiv'
  const dialogDescription =
    'Cel mai simplu mod de a intra în contact cu noi este să ne trimiți un email la adresa de mai jos. Îndată ce primim mesajul tău, un reprezentant al echipei noastre va lua legătura cu tine pentru a discuta mai multe detalii.'
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          onClick={() => setIsOpen(true)}
          className="p-0 w-full bg-white transition-colors group flex items-center justify-center gap-2 hover:no-underline"
          variant="outline"
        >
          Alătură-te ca sportiv
          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="pt-5 text-2xl">{dialogTitle}</DialogTitle>
        </DialogHeader>
        <DialogDescription className="text-[18px] mt-3 text-black">
          {dialogDescription}
          <a href="mailto:contact@athletepath.pro" className="underline text-primary flex items-center gap-2 mt-4">
            <MailIcon className="text-primary" />
            contact@athletepath.pro
          </a>
        </DialogDescription>
      </DialogContent>
    </Dialog>
  )
}
