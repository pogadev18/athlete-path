'use client'

import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MediaGallery, MediaItem } from '@/components/campaign/media'
import { useParams } from 'next/navigation'
import { getAthleteMediaById } from '@/util/athletes'

interface MediaTabContentProps {
  athleteId?: string // Optional prop to override the ID from URL params
}

export const MediaTabContent: React.FC<MediaTabContentProps> = ({ athleteId }) => {
  // Get athleteId from props or URL params
  const params = useParams<{ id: string }>()
  console.log('params', params)
  const id = athleteId || params.id

  // Get athlete media data
  const { photos, videos, name } = getAthleteMediaById(id)

  return (
    <div>
      <h3 className="mb-2">Media</h3>
      <p className="mb-2">Imagini și videoclipuri din activitatea sportivă {name ? `a lui ${name}` : ''}.</p>

      <p className="mb-2">
        Pe lângă conținutul de aici, poți vedea extra imagini și filmulețe pe pagina de Instagram&nbsp;
        <a
          href="https://www.instagram.com/athletepath.pro/"
          className="text-primaryOrange underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          @athletepath.pro
        </a>
      </p>

      <Tabs defaultValue="photos" className="w-full mt-10">
        <TabsList className="mb-6">
          <TabsTrigger value="photos" className="px-6">
            Fotografii ({photos.length})
          </TabsTrigger>
          <TabsTrigger value="videos" className="px-6">
            Videoclipuri ({videos.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="photos">
          {photos.length > 0 ? (
            // @ts-ignore
            <MediaGallery items={photos} columns={{ sm: 1, md: 2, lg: 3 }} className="mt-6" />
          ) : (
            <p className="text-gray-500 italic mt-4">Nu există fotografii disponibile momentan.</p>
          )}
        </TabsContent>

        <TabsContent value="videos">
          {videos.length > 0 ? (
            // @ts-ignore
            <MediaGallery items={videos} columns={{ sm: 1, md: 2 }} className="mt-6" />
          ) : (
            <p className="text-gray-500 italic mt-4">Nu există videoclipuri disponibile momentan.</p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
