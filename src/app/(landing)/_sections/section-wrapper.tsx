import { cn } from '@/lib/utils'
import React, { FC } from 'react'

type SectionProps = {
  children: React.ReactNode
  id?: string
  title: string
  subtitle?: string
  motto?: string
  bgGradient?: boolean
  fullHeightOnDesktop?: boolean
}

export const SectionWrapper: FC<SectionProps> = ({
  children,
  id,
  title,
  subtitle,
  motto,
  bgGradient,
  fullHeightOnDesktop
}) => {
  return (
    <section
      id={id}
      className={cn('relative py-10 text-center flex justify-center items-center', {
        'bg-gradient-to-r from-slate-50 to-slate-200': bgGradient,
        'h-auto m:h-screen': fullHeightOnDesktop
      })}
    >
      <div className="container">
        <div className="h-full">
          <h2 className="text-4xl mb-4 leading-snug">{title}</h2>
          <h3 className="text-2xl mb-6">{subtitle}</h3>
          <p className="m:w-[700px] mx-auto mb-10">{motto}</p>
          {children}
        </div>
      </div>
    </section>
  )
}
