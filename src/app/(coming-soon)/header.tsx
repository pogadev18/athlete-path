import { ModeToggle } from '@/components/mode-toggle'
import { applicationName } from '@/app-config'
import Image from 'next/image'
import Link from 'next/link'

export function ComingSoonHeader() {
  return (
    <div className="relative z-20 container mx-auto py-4">
      <div className="text-center">
        <div className="flex justify-center">
          <Image
            src="/logo_black.svg"
            width="60"
            height="60"
            alt="hero image"
            className="rounded-full w-16 h-16 mr-4"
          />
        </div>
        <div className="flex flex-col mb-10">
          <div className="mb-2 text-3xl">{applicationName}</div>
          <div className="">
            Construim viitorul sportului românesc: de la suport financiar la un <br className="hidden l:block" />
            ecosistem complet de dezvoltare.
          </div>
          <p className="italic mt-5">În curând...</p>
        </div>
      </div>
    </div>
  )
}
