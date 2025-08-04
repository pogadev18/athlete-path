'use client'

import { ChevronRight } from 'lucide-react'
import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export const JoinAsAthleteButton = () => {
  return (
    <div className="flex justify-end">
      <Button variant="outline" asChild>
        <Link href="/athlete/create-account" className="inline-flex items-center gap-1 w-full">
          Creează cont
          <ChevronRight className="w-[16px]" />
        </Link>
      </Button>
    </div>
  )
}
