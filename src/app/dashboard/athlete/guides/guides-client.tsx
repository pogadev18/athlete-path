'use client'

import { useState } from 'react'
import { PlayCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

import { VideoPopup } from '@/components/intro-video'

export default function GuidesClientPage() {
  const [isWelcomeVideoOpen, setIsWelcomeVideoOpen] = useState(false)
  const [isProfileVideoOpen, setIsProfileVideoOpen] = useState(false)
  const [isCampaignVideoOpen, setIsCampaignVideoOpen] = useState(false)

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

      {/* Video Guides Grid */}
      {/* <div className="grid md:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <h3 className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primaryTurcoaz" />
              Completarea profilului
            </h3>
            <p>Ghid pas cu pas pentru completarea profilului și trimiterea spre aprobare</p>
          </CardHeader>
          <CardContent>
            <div
              className="aspect-video bg-gray-200 rounded-lg overflow-hidden relative group cursor-pointer mb-4"
              onClick={() => setIsProfileVideoOpen(true)}
            >
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
                <PlayCircle className="h-16 w-16 text-white" />
              </div>
              <img
                src="https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
                alt="Ghid completare profil"
                className="w-full h-full object-cover"
              />
            </div>
            <Button variant="outline" className="w-full" onClick={() => setIsProfileVideoOpen(true)}>
              <PlayCircle className="h-4 w-4 mr-2" />
              Vezi ghidul
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primaryTurcoaz" />
              Crearea unei campanii
            </h3>
            <p>Ghid pas cu pas pentru crearea unei campanii de crowdfunding</p>
          </CardHeader>
          <CardContent>
            <div
              className="aspect-video bg-gray-200 rounded-lg overflow-hidden relative group cursor-pointer mb-4"
              onClick={() => setIsCampaignVideoOpen(true)}
            >
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
                <PlayCircle className="h-16 w-16 text-white" />
              </div>
              <img
                src="https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
                alt="Ghid creare campanie"
                className="w-full h-full object-cover"
              />
            </div>
            <Button variant="outline" className="w-full" onClick={() => setIsCampaignVideoOpen(true)}>
              <PlayCircle className="h-4 w-4 mr-2" />
              Vezi ghidul
            </Button>
          </CardContent>
        </Card>
      </div> */}

      {/* <Card className="mb-6 bg-orange-50 border-primaryOrange">
        <CardHeader>
          <h3 className="flex items-center gap-2">
            <Download className="h-6 w-6" />
            Ghid PDF - Bune practici pentru campanii de succes
          </h3>
          <p>
            Descarcă ghidul nostru complet cu cele mai bune practici pentru a rula o campanie de crowdfunding de succes
          </p>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <div className="flex-1">
              <ul className="space-y-2">
                <li>• Cum să îți prezinți povestea într-un mod captivant</li>
                <li>• Strategii de promovare și comunicare</li>
                <li>• Setarea obiectivelor realiste</li>
                <li>• Menținerea susținătorilor implicați</li>
                <li>• Exemple de campanii de succes</li>
              </ul>
            </div>
            <Button asChild className="w-full sm:w-auto">
              <a href="/guides/best-practices-campanii.pdf" download className="flex items-center justify-center gap-2">
                <Download className="h-4 w-4" />
                Descarcă ghidul PDF
              </a>
            </Button>
          </div>
        </CardContent>
      </Card> */}

      {/* Video Popups */}
      <VideoPopup isOpen={isWelcomeVideoOpen} onClose={() => setIsWelcomeVideoOpen(false)} videoId="dQw4w9WgXcQ" />
      <VideoPopup isOpen={isProfileVideoOpen} onClose={() => setIsProfileVideoOpen(false)} videoId="dQw4w9WgXcQ" />
      <VideoPopup isOpen={isCampaignVideoOpen} onClose={() => setIsCampaignVideoOpen(false)} videoId="dQw4w9WgXcQ" />
    </div>
  )
}
