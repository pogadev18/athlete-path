import React from 'react'
import Image from 'next/image'

import { SubstackSubscribe } from '@/components/substack-subscribe'

// Define TypeScript types for our content structure
type QuoteContent = {
  type: 'quote'
  text: string
  author: string
}

type HighlightContent = {
  type: 'highlight'
  text: string
}

type ParagraphContent = {
  type: 'paragraph'
  text: string
}

type ImageContent = {
  type: 'image'
  src: string
  alt: string
  caption?: string
}

type DividerContent = {
  type: 'divider'
}

type SectionContent = {
  title: string
  content: (QuoteContent | HighlightContent | ParagraphContent | ImageContent | DividerContent)[]
}

export type AthleteStoryData = {
  id: string
  name: string
  title: string
  sections: SectionContent[]
}

// Styled quote component for impactful quotes
const Quote = ({ children, author }: { children: React.ReactNode; author: string }) => (
  <div className="my-6 pl-4 border-l-4 border-primaryOrange">
    <p>{children}</p>
    {author && <p className="text-sm font-medium mt-1">— {author}</p>}
  </div>
)

// Highlight component for key moments
const Highlight = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-orange-50/50 p-4 rounded my-6">
    <p className="font-medium">{children}</p>
  </div>
)

// Section divider component
const Divider = () => <div className="border-t border-gray-200 my-8"></div>

// Enhanced section header
const SectionHeader = ({ children }: { children: React.ReactNode }) => <h3 className="mb-4">{children}</h3>

const StoryImage = ({ src, alt, caption }: { src: string; alt: string; caption?: string }) => (
  <div className="my-8 mx-auto flex justify-center">
    <div className="rounded-lg overflow-hidden">
      <div className="relative mx-auto">
        <Image src={src} alt={alt} width={500} height={200} className="object-cover" priority />
      </div>
      {caption && <div className="p-3 text-sm text-gray-600 italic bg-orange-50/50">{caption}</div>}
    </div>
  </div>
)

// Helper function to render rich text with formatting
const renderRichText = (text: string) => {
  // Split by highlight markers
  const parts = text.split(/(\*\*.*?\*\*)/g)

  return parts.map((part, index) => {
    // If part is highlighted (wrapped in **)
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <span key={index} className="text-primaryOrange font-semibold">
          {part.slice(2, -2)}
        </span>
      )
    }
    return <React.Fragment key={index}>{part}</React.Fragment>
  })
}

// Content renderer for each content block
const ContentBlock = ({
  content
}: {
  content: QuoteContent | HighlightContent | ParagraphContent | ImageContent | DividerContent
}) => {
  switch (content.type) {
    case 'quote':
      return <Quote author={content.author}>{renderRichText(content.text)}</Quote>
    case 'highlight':
      return <Highlight>{renderRichText(content.text)}</Highlight>
    case 'paragraph':
      return <p className="mb-4">{renderRichText(content.text)}</p>
    case 'image':
      return <StoryImage src={content.src} alt={content.alt} caption={content.caption} />
    case 'divider':
      return <Divider />
    default:
      return null
  }
}

interface CampaignStoryContentProps {
  athleteStory: AthleteStoryData
}

export const CampaignStoryContent = ({ athleteStory }: CampaignStoryContentProps) => {
  if (!athleteStory) {
    return <div className="text-center">Nu există detalii despre această campanie.</div>
  }
  return (
    <div className="space-y-6">
      <h3 className="text-center mb-8">{athleteStory.title}</h3>

      {athleteStory.sections.map((section, sectionIndex) => (
        <div key={sectionIndex}>
          <SectionHeader>{section.title}</SectionHeader>
          {section.content.map((contentItem, contentIndex) => (
            <ContentBlock key={contentIndex} content={contentItem} />
          ))}
        </div>
      ))}

      <div className="bg-orange-50/50 p-6 rounded-md border border-primaryOrange mt-8">
        <SectionHeader>Susținerea ta poate face diferența</SectionHeader>
        <p>
          {athleteStory.name} {athleteStory.name.includes(' și ') ? 'sunt' : 'este'}{' '}
          {athleteStory.name.includes(' și ') ? 'sportivi talentați' : 'un sportiv talentat'},
          {athleteStory.name.includes(' și ') ? ' hotărâți' : ' hotărât'} și
          {athleteStory.name.includes(' și ') ? ' ambițioși' : ' ambițios'}, însă drumul către performanță necesită
          resurse constante.
        </p>
        <p className="my-6">
          Rămâi conectat cu povestea și progresul {athleteStory.name.includes(' și ') ? 'lor' : 'lui/ei'}. Abonează-te
          la newsletter-ul nostru pentru a fi la curent cu noutățile și pentru a{' '}
          {athleteStory.name.includes(' și ') ? '-i' : '-l/o'} susține în drumul{' '}
          {athleteStory.name.includes(' și ') ? 'lor' : 'lui/ei'} spre succes.
        </p>
        <p className="font-bold mb-6">Hai să construim împreună viitorul sportului românesc!</p>

        <SubstackSubscribe />
      </div>
    </div>
  )
}
