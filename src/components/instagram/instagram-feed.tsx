'use client'

import { InstagramEmbed } from 'react-social-media-embed'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ExternalLink, Instagram } from 'lucide-react'

interface InstagramFeedProps {
  instagramHandle: string
  className?: string
  maxPosts?: number
  postUrls?: string[]
}

export function InstagramFeed({ instagramHandle, className, maxPosts = 3, postUrls }: InstagramFeedProps) {
  const instagramUrl = `https://www.instagram.com/${instagramHandle}`

  if (!instagramHandle) {
    return null
  }

  return (
    <div className={className}>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Instagram className="h-5 w-5" />
            Instagram
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Instagram Profile Link */}
          <div className="text-center">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 text-white rounded-lg hover:opacity-90 transition-opacity"
            >
              <Instagram className="h-4 w-4" />@{instagramHandle}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <InstagramEmbed url={instagramUrl} width="100%" />
        </CardContent>
      </Card>
    </div>
  )
}

// Component for embedding specific Instagram posts when URLs are available
interface InstagramPostEmbedProps {
  postUrl: string
  onError?: () => void
}

export function InstagramPostEmbed({ postUrl, onError }: InstagramPostEmbedProps) {
  return (
    <div className="w-full">
      <InstagramEmbed
        url={postUrl}
        width="100%"
        height={400}
        style={{ maxWidth: '400px', margin: '0 auto' }}
        onError={onError}
      />
    </div>
  )
}
