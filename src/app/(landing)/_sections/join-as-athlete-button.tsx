'use client'

import { useState } from 'react'
import { ChevronRight, ChevronRightIcon } from 'lucide-react'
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

  const dialogTitle = 'Îți mulțumim pentru interesul de a face parte din comunitatea Athlete Path!'
  const dialogDescription =
    'Completează formularul de mai jos pentru a face primul pas în dezvoltarea carierei tale sportive. Durează mai puțin de 2 minute, iar noi te vom contacta în maxim 48 de ore.'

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
          <a href="https://forms.gle/AQrafQpCb5KPoSzH7" target="_blank" className="block underline text-primary mt-4">
            Vreau să devin sportiv Athlete Path
            <ChevronRightIcon className="w-4 h-4 inline-block" />
          </a>
        </DialogDescription>
      </DialogContent>
    </Dialog>
  )
}
