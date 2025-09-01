'use client'

import React, { FC, ReactNode } from 'react'
import { useRouter } from 'next/navigation'

type MiniAthleteCardWrapperProps = {
  children: ReactNode
  athleteId: number
}

export const MiniAthleteCardWrapper: FC<MiniAthleteCardWrapperProps> = ({ children, athleteId }) => {
  const router = useRouter()

  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement
    const isButton = target.closest('button') || target.closest('a')
    
    if (!isButton) {
      router.push(`/athletes/${athleteId}`)
    }
  }

  return (
    <div onClick={handleCardClick} className="h-full cursor-pointer">
      {children}
    </div>
  )
}