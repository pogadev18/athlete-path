import { MediaGallery, type MediaItem } from '@/components/campaign/media'

import { env } from '@/env'

import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export const MediaTabContent: React.FC<{ campaignId: string }> = ({ campaignId }) => {
  // In a real implementation, you would fetch these from your backend based on the campaignId
  const images: MediaItem[] = [
    {
      id: '1',
      type: 'image',
      src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/1.jpeg`,
      thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/1.jpeg`,
      alt: 'Paul și Mircea jucând tenis',
      title: 'Turneu U18 București'
    },
    {
      id: '2',
      type: 'image',
      src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/2.jpeg`,
      thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/2.jpeg`,
      alt: 'Paul și Mircea jucând tenis',
      title: 'Turneu U18 București'
    },
    {
      id: '3',
      type: 'image',
      src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/3.jpeg`,
      thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/3.jpeg`,
      alt: 'Paul și Mircea jucând tenis',
      title: 'Turneu U18 București'
    },
    {
      id: '4',
      type: 'image',
      src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/4.jpeg`,
      thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/4.jpeg`,
      alt: 'Paul și Mircea jucând tenis',
      title: 'Turneu U18 București'
    },
    {
      id: '5',
      type: 'image',
      src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/5.jpeg`,
      thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/5.jpeg`,
      alt: 'Paul și Mircea jucând tenis',
      title: 'Turneu U18 București'
    },
    {
      id: '6',
      type: 'image',
      src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/6.jpeg`,
      thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/6.jpeg`,
      alt: 'Paul și Mircea jucând tenis',
      title: 'Turneu U18 București'
    },
    {
      id: '7',
      type: 'image',
      src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/7.jpeg`,
      thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/7.jpeg`,
      alt: 'Paul și Mircea jucând tenis',
      title: 'Turneu U18 București'
    },
    {
      id: '8',
      type: 'image',
      src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/8.jpeg`,
      thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/8.jpeg`,
      alt: 'Paul și Mircea jucând tenis',
      title: 'Turneu U18 București'
    }
  ]

  const videos: MediaItem[] = [
    {
      id: '1',
      type: 'video',
      src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/paul-mircea/video_1.mp4`,
      thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/2.jpeg`,
      alt: 'Moment din turneul ITF J30, Subotica, Serbia',
      title: 'ITF J30, Subotica, Serbia',
      description: 'Moment din turneul din Serbia'
    },
    {
      id: '2',
      type: 'video',
      src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/paul-mircea/video_2.mp4`,
      thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/1.jpeg`,
      alt: 'Moment din turneul ITF J30, Subotica, Serbia',
      title: 'ITF J30, Subotica, Serbia',
      description: 'Moment din turneul din Serbia'
    },
    {
      id: '3',
      type: 'video',
      src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/paul-mircea/video_3.mp4`,
      thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/3.jpeg`,
      alt: 'Moment din turneul ITF J30, Subotica, Serbia',
      title: 'ITF J30, Subotica, Serbia',
      description: 'Moment din turneul din Serbia'
    },
    {
      id: '4',
      type: 'video',
      src: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/videos/paul-mircea/video_4.mp4`,
      thumbnail: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/athletes/paul_mircea/4.jpeg`,
      alt: 'Moment din turneul ITF J30, Subotica, Serbia',
      title: 'ITF J30, Subotica, Serbia',
      description: 'Moment din turneul din Serbia'
    }
  ]

  const demoImages: MediaItem[] = images.map((img, index) => ({
    ...img
  }))

  const demoVideos: MediaItem[] = videos.map((vid, index) => ({
    ...vid
  }))

  return (
    <div>
      <h3 className="mb-2">Media</h3>
      <p className="mb-2">Imagini și videoclipuri din activitatea noastră sportivă.</p>
      <p className="mb-2">
        Pe lângă conținutul de aici, poți vedea extra imagini și filmulețe pe pagina de Instagram&nbsp;
        <a href="https://www.instagram.com/athletepath.pro/" className="text-primaryOrange underline" target="_blank">
          @athletepath.pro
        </a>
      </p>

      <Tabs defaultValue="photos" className="w-full mt-10">
        <TabsList className="mb-6">
          <TabsTrigger value="photos" className="px-6">
            Fotografii ({demoImages.length})
          </TabsTrigger>
          <TabsTrigger value="videos" className="px-6">
            Videoclipuri ({demoVideos.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="photos">
          <MediaGallery items={demoImages} columns={{ sm: 1, md: 2, lg: 3 }} className="mt-6" />
        </TabsContent>

        <TabsContent value="videos">
          <MediaGallery items={demoVideos} columns={{ sm: 1, md: 2 }} className="mt-6" />
        </TabsContent>
      </Tabs>
    </div>
  )
}
