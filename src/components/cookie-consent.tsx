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
      <DialogContent className="m:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Cookie Consent Required</DialogTitle>
          <DialogDescription className="text-black text-[16px] mt-3 block">
            Before you continue to AthletePath.pro
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <p className="text-[16px] text-sm leading-relaxed">
            This website stores cookies on your computer. These cookies are used to collect information about how you
            interact with our website and allow us to remember you. We use this information in order to improve and
            customize your browsing experience and for analytics and metrics about our visitors both on this website and
            other media. To find out more about the cookies we use, see our Privacy Policy.
          </p>
          <p className="text-[16px] leading-relaxed mt-5">
            If you decline, your information won't be tracked when you visit this website. A single cookie will be used
            in your browser to remember your preference not to be tracked.
          </p>
        </div>

        <DialogFooter className="flex gap-2 sm:gap-0">
          <Button variant="outline" onClick={onDecline}>
            Decline All
          </Button>
          <Button className="bg-primary" onClick={onAccept}>
            Accept All
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
