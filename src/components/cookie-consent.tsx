'use client'

import React, { useEffect, useState, FC } from 'react'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { Button } from './ui/button'

type CookieConsentProps = {
  onAccept: () => void
  onDecline: () => void
}

export const CookieConsent: FC<CookieConsentProps> = ({ onAccept, onDecline }) => {
  const [isVisibile, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  if (!isVisibile) return null

  // Always open, can't be closed except by making a choice
  return (
    <Dialog open={true} modal={true}>
      <DialogContent className="m:max-w-[425px] [&>button]:hidden">
        <DialogHeader>
          <DialogTitle>Setări de confidențialitate</DialogTitle>
          <DialogDescription className="text-black text-[16px] mt-3 block">
            Înainte să continui pe AthletePath.pro
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <p className="text-[16px] leading-relaxed">
            Folosim tehnologii precum cookie-urile pentru a-ți oferi cea mai bună experiență și pentru a înțelege cum
            interacționezi cu platforma noastră. Aceste informații ne ajută să construim o comunitate mai puternică
            pentru sportivi și susținătorii lor. Datele colectate ne permit să îmbunătățim experiența ta pe platformă și
            să măsurăm impactul pe care îl avem în comunitatea sportivă.
          </p>
          <p className="text-[16px] leading-relaxed mt-5">
            Dacă refuzi, nu vom urmări modul în care folosești platforma. Vom salva doar un cookie pentru a reține
            preferința ta de a nu fi urmărit.
          </p>
        </div>

        <DialogFooter className="flex gap-2 sm:gap-0">
          <Button variant="outline" onClick={onDecline}>
            Nu sunt de acord
          </Button>
          <Button className="bg-primary hover:bg-primaryOrange" onClick={onAccept}>
            Sunt de acord
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
