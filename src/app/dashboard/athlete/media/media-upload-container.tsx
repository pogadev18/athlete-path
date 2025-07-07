'use client'

import { useState, useEffect, useTransition } from 'react'
import { useServerAction } from 'zsa-react'
import { useToast } from '@/components/ui/use-toast'
import { MediaUploadZone } from './components/media-upload-zone'
import { MediaGrid } from './components/media-grid'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  uploadMediaAction,
  deleteMediaAction,
  reorderMediaAction,
  getMediaAction,
  getMediaLimitsAction
} from './actions'
import { AthleteMedia } from '@/db/schema'

export function MediaUploadContainer() {
  const [media, setMedia] = useState<AthleteMedia[]>([])
  const [limits, setLimits] = useState({
    photos: { current: 0, max: 3 },
    videos: { current: 0, max: 1 }
  })
  const [isLoading, setIsLoading] = useState(true)
  const [isPending, startTransition] = useTransition()
  const { toast } = useToast()

  // Delete action
  const { execute: executeDelete, isPending: isDeleting } = useServerAction(deleteMediaAction, {
    onSuccess: ({ data }) => {
      if (data?.success) {
        toast({
          title: 'Succes',
          description: 'Fișierul a fost șters cu succes'
        })
        loadMedia()
        loadLimits()
      }
    },
    onError: ({ err }) => {
      toast({
        title: 'Eroare la ștergere',
        description: err.message || 'Eroare necunoscută',
        variant: 'destructive'
      })
    }
  })

  // Reorder action
  const { execute: executeReorder, isPending: isReordering } = useServerAction(reorderMediaAction, {
    onSuccess: ({ data }) => {
      if (data?.success) {
        toast({
          title: 'Succes',
          description: 'Ordinea fișierelor a fost actualizată'
        })
        loadMedia()
      }
    },
    onError: ({ err }) => {
      toast({
        title: 'Eroare la reordonare',
        description: err.message || 'Eroare necunoscută',
        variant: 'destructive'
      })
    }
  })

  // Load media
  const loadMedia = async () => {
    try {
      const mediaData = await getMediaAction()
      setMedia(mediaData)
    } catch (error) {
      console.error('Error loading media:', error)
      toast({
        title: 'Eroare',
        description: 'Eroare la încărcarea media',
        variant: 'destructive'
      })
    }
  }

  // Load limits
  const loadLimits = async () => {
    try {
      const limitsData = await getMediaLimitsAction()
      setLimits(limitsData)
    } catch (error) {
      console.error('Error loading limits:', error)
    }
  }

  // Initial load
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true)
      await Promise.all([loadMedia(), loadLimits()])
      setIsLoading(false)
    }

    loadData()
  }, [])

  const handleUpload = async (
    filesWithMetadata: Array<{
      file: File
      mediaType: 'photo' | 'video'
      metadata: { width?: number; height?: number; duration?: number }
      thumbnailFile?: File
    }>
  ) => {
    startTransition(async () => {
      try {
        // Create FormData with files and metadata
        const formData = new FormData()
        filesWithMetadata.forEach((fileData, index) => {
          formData.append(`file-${index}`, fileData.file)
          formData.append(
            `metadata-${index}`,
            JSON.stringify({
              width: fileData.metadata.width,
              height: fileData.metadata.height,
              duration: fileData.metadata.duration,
              mediaType: fileData.mediaType
            })
          )
          // Add thumbnail file if it exists (for videos)
          if (fileData.thumbnailFile) {
            formData.append(`thumbnail-${index}`, fileData.thumbnailFile)
          }
        })

        const result = await uploadMediaAction(formData)

        if (result?.success) {
          toast({
            title: 'Încărcare reușită!',
            description: `${result.results.length} fișier${result.results.length !== 1 ? 'e' : ''} încărcat${result.results.length !== 1 ? 'e' : ''}.`
          })
          loadMedia()
          loadLimits()
        }

        if (result?.errors && result.errors.length > 0) {
          result.errors.forEach((error) => {
            toast({
              title: 'Eroare încărcare',
              description: `${error.filename}: ${error.error}`,
              variant: 'destructive'
            })
          })
        }
      } catch (error) {
        toast({
          title: 'Eroare la încărcare',
          description: error instanceof Error ? error.message : 'Eroare necunoscută',
          variant: 'destructive'
        })
      }
    })
  }

  const handleDelete = async (mediaId: string) => {
    await executeDelete({ mediaId })
  }

  const handleReorder = async (mediaOrders: Array<{ mediaId: string; orderIndex: number }>) => {
    await executeReorder({ mediaOrders })
  }

  const completedMedia = media.filter((m) => m.uploadStatus === 'completed')
  const hasMedia = completedMedia.length > 0

  return (
    <div className="space-y-8">
      {/* Overview Card */}
      <Card>
        <CardHeader>
          <CardTitle>Prezentare generală</CardTitle>
          <CardDescription>Starea actuală a fișierelor media</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-primaryOrange">{limits.photos.current}</p>
              <p className="text-sm text-gray-600">Fotografii</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-primaryOrange">{limits.videos.current}</p>
              <p className="text-sm text-gray-600">Video-uri</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-600">{completedMedia.length}</p>
              <p className="text-sm text-gray-600">Total completate</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">
                {(
                  ((limits.photos.current + limits.videos.current) / (limits.photos.max + limits.videos.max)) *
                  100
                ).toFixed(0)}
                %
              </p>
              <p className="text-sm text-gray-600">Utilizate</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Media Management Tabs */}
      <Tabs defaultValue="upload" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="upload">Încărcare</TabsTrigger>
          <TabsTrigger value="gallery">Galerie ({completedMedia.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Încărcare fișiere</CardTitle>
              <CardDescription>Încarcă fotografii și video-uri pentru a-ți prezenta parcursul sportiv</CardDescription>
            </CardHeader>
            <CardContent>
              <MediaUploadZone onUpload={handleUpload} limits={limits} isUploading={isPending} />
            </CardContent>
          </Card>

          {/* Upload Guidelines */}
          <Card>
            <CardHeader>
              <CardTitle>Ghid de încărcare</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Fotografii</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Maximum 3 fotografii</li>
                  <li>• Formate acceptate: JPG, PNG, WebP</li>
                  <li>• Dimensiune maximă: 10MB per fișier</li>
                  <li>• Rezoluție minimă: 800x600 pixeli</li>
                  <li>• Rezoluție maximă: 4000x4000 pixeli</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">Video-uri</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Maximum 1 video</li>
                  <li>• Formate acceptate: MP4, MOV</li>
                  <li>• Dimensiune maximă: 30MB</li>
                  <li>• Durată maximă: 60 secunde</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="gallery" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Galeria ta</CardTitle>
              <CardDescription>
                {hasMedia
                  ? `Ai ${completedMedia.length} fișier${completedMedia.length !== 1 ? 'e' : ''} în galerie`
                  : 'Nu ai încărcat încă niciun fișier'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <MediaGrid
                media={completedMedia}
                onDelete={handleDelete}
                onReorder={handleReorder}
                isLoading={isDeleting || isLoading || isReordering}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
