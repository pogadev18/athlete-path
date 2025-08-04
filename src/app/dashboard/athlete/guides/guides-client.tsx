'use client'

import { useState } from 'react'
import { PlayCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

import { VideoPopup } from '@/components/intro-video'

export default function GuidesClientPage() {
  const [isWelcomeVideoOpen, setIsWelcomeVideoOpen] = useState(false)

  return (
    <div>
      {/* Welcome Video Section - Most Prominent */}
      <Card className="mb-8 bg-orange-50 border-primaryOrange">
        <CardHeader>
          <h3 className="flex items-center gap-2">Bine ai venit pe Athlete Path!</h3>
          <p>Urmărește acest video pentru a înțelege care sunt pașii următori.</p>
        </CardHeader>
        <CardContent>
          <div
            className="aspect-video bg-gray-200 rounded-lg overflow-hidden relative group cursor-pointer"
            onClick={() => setIsWelcomeVideoOpen(true)}
          >
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
              <PlayCircle className="h-20 w-20 text-white" />
            </div>
            <img
              src="https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
              alt="Video introductiv Athlete Path"
              className="w-full h-full object-cover"
            />
          </div>
          <Button className="mt-4 w-full s:w-auto" onClick={() => setIsWelcomeVideoOpen(true)}>
            <PlayCircle className="h-4 w-4 mr-2" />
            Vizionează videoclipul introductiv
          </Button>
        </CardContent>
      </Card>


      {/* Video Popup */}
      <VideoPopup isOpen={isWelcomeVideoOpen} onClose={() => setIsWelcomeVideoOpen(false)} videoId="dQw4w9WgXcQ" />
    </div>
  )
}
