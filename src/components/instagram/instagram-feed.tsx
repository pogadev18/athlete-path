'use client'

import { InstagramEmbed } from 'react-social-media-embed'
import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ExternalLink, Instagram } from 'lucide-react'

interface InstagramFeedProps {
  instagramHandle: string
  className?: string
  maxPosts?: number
}

export function InstagramFeed({ instagramHandle, className, maxPosts = 6 }: InstagramFeedProps) {
  const [failedPosts, setFailedPosts] = useState<Set<string>>(new Set())

  // Sample Instagram post IDs/URLs - in a real implementation, you might want to fetch these
  // For now, we'll show a link to the Instagram profile since we can't fetch posts without API
  const instagramUrl = `https://www.instagram.com/${instagramHandle}`

  const handlePostError = (postId: string) => {
    setFailedPosts(prev => new Set([...prev, postId]))
  }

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
        <CardContent className="space-y-4">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-4">
              Vezi mai multe postări pe profilul Instagram al sportivului
            </p>
            
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 text-white rounded-lg hover:opacity-90 transition-opacity"
            >
              <Instagram className="h-4 w-4" />
              @{instagramHandle}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Note: For actual Instagram post embedding, you would need specific post URLs */}
          <div className="text-xs text-gray-500 text-center mt-4">
            <p>Pentru a afișa postări specifice, sportivul poate partaja link-urile către postările Instagram dorite.</p>
          </div>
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