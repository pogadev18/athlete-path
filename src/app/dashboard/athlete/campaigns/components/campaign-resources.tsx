'use client'

import { useState } from 'react'
import { PlayCircle, Download, ChevronDown, ChevronUp, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { VideoPopup } from '@/components/intro-video'

interface CampaignResourcesProps {
  hasCampaigns: boolean
}

export function CampaignResources({ hasCampaigns }: CampaignResourcesProps) {
  const [isOpen, setIsOpen] = useState(!hasCampaigns)
  const [isCampaignVideoOpen, setIsCampaignVideoOpen] = useState(false)

  return (
    <>
      <Card className="mb-8 bg-orange-50 border-primaryOrange">
        <CardHeader className="cursor-pointer select-none" onClick={() => setIsOpen(!isOpen)}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3>Resurse pentru campanii de succes</h3>
            </div>
            {isOpen ? (
              <ChevronUp className="h-5 w-5 text-gray-500" />
            ) : (
              <ChevronDown className="h-5 w-5 text-gray-500" />
            )}
          </div>
          <p className="mt-1">Ghiduri video și materiale pentru a-ți maximiza șansele de succes</p>
        </CardHeader>

        {isOpen && (
          <CardContent className="space-y-6">
            {/* Campaign Video Guide */}
            <div>
              <p className="font-bold mb-3">Ghid video - Crearea unei campanii</p>
              <p className="mb-4">Ghid pas cu pas pentru crearea unei campanii de crowdfunding</p>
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
              <Button variant="outline" className="w-full sm:w-auto" onClick={() => setIsCampaignVideoOpen(true)}>
                <PlayCircle className="h-4 w-4 mr-2" />
                Vezi ghidul video
              </Button>
            </div>

            {/* PDF Guide Section */}
            <div className="border-t pt-6">
              <p className="font-bold mb-3 flex items-center gap-2">
                <Download className="h-5 w-5" />
                Ghid PDF - Bune practici pentru campanii de succes
              </p>
              <p className="mb-4">
                Descarcă ghidul nostru complet cu cele mai bune practici pentru a rula o campanie de crowdfunding de
                succes
              </p>
              <div>
                <Button asChild className="block w-full mb-3 2s:w-[300px]">
                  <a
                    href="/guides/best-practices-campanii.pdf"
                    download
                    className="flex items-center justify-center gap-2"
                  >
                    <Download className="h-4 w-4" />
                    Descarcă ghidul PDF
                  </a>
                </Button>
                <div>
                  <ul className="space-y-2">
                    <li>• Cum să îți prezinți povestea într-un mod captivant</li>
                    <li>• Strategii de promovare și comunicare</li>
                    <li>• Setarea obiectivelor realiste</li>
                    <li>• Menținerea susținătorilor implicați</li>
                    <li>• Exemple de campanii de succes</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Video Popup */}
      <VideoPopup isOpen={isCampaignVideoOpen} onClose={() => setIsCampaignVideoOpen(false)} videoId="dQw4w9WgXcQ" />
    </>
  )
}
