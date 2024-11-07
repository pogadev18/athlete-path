import React, { FC } from 'react'

type SectionProps = {
  children: React.ReactNode
  id?: string
  title: string
  subtitle?: string
  motto?: string
}

export const SectionWrapper: FC<SectionProps> = ({ children, id, title, subtitle, motto }) => {
  return (
    <section id={id} className="relative py-10 text-center flex justify-center items-center">
      <div className="container">
        <div className="h-full">
          <h2 className="text-4xl mb-1 leading-relaxed">{title}</h2>
          <h3 className="text-2xl mb-6">{subtitle}</h3>
          <p>{motto}</p>
          {children}
        </div>
      </div>
    </section>
  )
}
