import React from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

import { Badge } from '@/components/ui/badge'
import { ArrowRight, ExternalLink, Heart } from 'lucide-react'

type WeSupportProjectsCardProps = {
  title: string
  subtitle: string
  content: string
  imageSrc: string
  tags?: string[]
  benefits?: string[]
  ctaText?: string
  ctaLink?: string
  visitText?: string
  visitLink?: string
}

export const WeSupportProjectsCard = ({
  title,
  subtitle,
  content,
  imageSrc,
  tags = [],
  benefits = [],
  ctaText = 'Descoperă inițiativa',
  ctaLink = '#',
  visitText = 'Vizitează',
  visitLink = '#'
}: WeSupportProjectsCardProps) => {
  // Split content into paragraphs
  const paragraphs = content.split('  ').filter((p) => p.trim().length > 0)

  // Split the title for display on mobile vs desktop if needed
  const displayTitle = title.includes('-') ? title.split('-')[0].trim() : title
  const displaySubtitle = subtitle || (title.includes('-') ? title.split('-').slice(1).join('-').trim() : '')

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="overflow-hidden border border-gray-200 shadow-xl bg-white">
        <div className="grid m:grid-cols-2 gap-0">
          {/* Left side - Image */}
          <div className="relative h-[300px] m:h-full w-full overflow-hidden bg-amber-50">
            <div className="absolute inset-0 flex items-center justify-center bg-gray-800/10">
              <Image src={imageSrc} alt={title} fill className="object-cover w-full h-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent m:bg-gradient-to-r"></div>

              <div className="absolute bottom-0 left-0 p-6 m:hidden">
                <h3 className="text-2xl font-bold text-white mb-2">{displayTitle}</h3>
                <p className="text-white/90 text-sm">{displaySubtitle}</p>
              </div>
            </div>

            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              {tags.map((tag, index) => (
                <Badge key={index} className="bg-orange-700 text-white border-0">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Right side - Content */}
          <div className="p-6 flex flex-col">
            <div className="hidden m:block mb-4">
              <h3 className="text-2xl font-bold mb-2">{displayTitle}</h3>
              <p className="text-orange-700 font-medium">{displaySubtitle}</p>
            </div>

            <div className="space-y-4 flex-grow overflow-auto max-h-[400px] pr-2 leading-relaxed">
              {paragraphs.length > 0 && <p>{paragraphs[0]}</p>}
              {paragraphs.length > 1 && <p>{paragraphs[1]}</p>}

              {benefits.length > 0 && (
                <div className="bg-orange-100 p-4 rounded-lg border">
                  <p className="font-bold text-orange-700 mb-2">Impact direct:</p>
                  <ul className="space-y-2">
                    {benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Heart className="h-5 w-5 text-orange-700 mt-0.5 flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {paragraphs.slice(2).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex justify-between items-center">
              <Button variant="outline" className="gap-2" asChild>
                <a href={visitLink}>
                  <ExternalLink className="h-4 w-4" /> {visitText}
                </a>
              </Button>
              <Button className="gap-2 bg-orange-700 hover:bg-amber-500 border-0" asChild>
                <a href={ctaLink}>
                  {ctaText} <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
