'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import { Play, Trash2, GripVertical, Image as ImageIcon, Video } from 'lucide-react'
import { AthleteMedia } from '@/db/schema'

interface MediaGridProps {
  media: AthleteMedia[]
  onDelete: (mediaId: string) => void
  onReorder?: (mediaOrders: Array<{ mediaId: string; orderIndex: number }>) => void
  isLoading?: boolean
  className?: string
}

interface MediaItemProps {
  item: AthleteMedia
  onDelete: (mediaId: string) => void
  onView: (item: AthleteMedia) => void
  isLoading?: boolean
}

function MediaItem({ item, onDelete, onView, isLoading }: MediaItemProps) {
  const [imageError, setImageError] = useState(false)

  const handleDelete = () => {
    if (confirm('Ești sigur că vrei să ștergi acest fișier?')) {
      onDelete(item.mediaId)
    }
  }

  const getMediaUrl = () => {
    // This would use the actual media URL from cloud storage
    // For now, we'll use a placeholder
    return `/api/media/${item.mediaId}`
  }

  return (
    <Card className="group relative overflow-hidden">
      <CardContent className="p-0">
        <div className="aspect-square relative bg-gray-100">
          {item.type === 'photo' ? (
            <>
              {!imageError ? (
                <Image
                  src={getMediaUrl()}
                  alt={item.originalFilename || 'Media'}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <ImageIcon className="h-12 w-12 text-gray-400" />
                </div>
              )}
            </>
          ) : (
            <div className="flex items-center justify-center h-full bg-gray-200">
              <div className="text-center">
                <Video className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Video</p>
                {item.durationSeconds && (
                  <p className="text-xs text-gray-500">
                    {Math.floor(item.durationSeconds / 60)}:{(item.durationSeconds % 60).toString().padStart(2, '0')}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="flex space-x-2">
              {item.type === 'video' && (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onView(item)}
                  disabled={isLoading}
                >
                  <Play className="h-4 w-4" />
                </Button>
              )}
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onView(item)}
                disabled={isLoading}
              >
                <ImageIcon className="h-4 w-4" />
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleDelete}
                disabled={isLoading}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Status Badge */}
          <div className="absolute top-2 right-2">
            <Badge 
              variant={
                item.uploadStatus === 'completed' ? 'default' :
                item.uploadStatus === 'uploading' ? 'secondary' :
                item.uploadStatus === 'processing' ? 'secondary' : 'destructive'
              }
              className="text-xs"
            >
              {item.uploadStatus === 'completed' ? 'Gata' :
               item.uploadStatus === 'uploading' ? 'Încărcare' :
               item.uploadStatus === 'processing' ? 'Procesare' : 'Eroare'}
            </Badge>
          </div>

          {/* Drag Handle */}
          <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <GripVertical className="h-5 w-5 text-white drop-shadow-lg cursor-move" />
          </div>

          {/* Media Type Icon */}
          <div className="absolute bottom-2 left-2">
            {item.type === 'photo' ? (
              <ImageIcon className="h-5 w-5 text-white drop-shadow-lg" />
            ) : (
              <Video className="h-5 w-5 text-white drop-shadow-lg" />
            )}
          </div>
        </div>

        {/* Media Info */}
        <div className="p-3">
          <p className="text-sm font-medium truncate" title={item.originalFilename || 'Media'}>
            {item.originalFilename || 'Media'}
          </p>
          <div className="flex items-center justify-between mt-1">
            <p className="text-xs text-gray-500">
              {item.fileSizeBytes && (item.fileSizeBytes / 1024 / 1024).toFixed(1)} MB
            </p>
            {item.width && item.height && (
              <p className="text-xs text-gray-500">
                {item.width}x{item.height}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function MediaGrid({ media, onDelete, onReorder, isLoading, className }: MediaGridProps) {
  const [viewingMedia, setViewingMedia] = useState<AthleteMedia | null>(null)

  const handleView = (item: AthleteMedia) => {
    setViewingMedia(item)
  }

  const closeViewer = () => {
    setViewingMedia(null)
  }

  const sortedMedia = [...media].sort((a, b) => {
    if (a.orderIndex !== b.orderIndex) {
      return (a.orderIndex || 0) - (b.orderIndex || 0)
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  if (media.length === 0) {
    return (
      <div className={cn('text-center py-12', className)}>
        <div className="max-w-sm mx-auto">
          <ImageIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Niciun fișier încărcat
          </h3>
          <p className="text-sm text-gray-500">
            Încarcă fotografii și video-uri pentru a-ți prezenta parcursul sportiv
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={cn('space-y-6', className)}>
      {/* Media Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedMedia.map((item) => (
          <MediaItem
            key={item.mediaId}
            item={item}
            onDelete={onDelete}
            onView={handleView}
            isLoading={isLoading}
          />
        ))}
      </div>

      {/* Media Viewer Dialog */}
      <Dialog open={!!viewingMedia} onOpenChange={closeViewer}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>
              {viewingMedia?.originalFilename || 'Media'}
            </DialogTitle>
          </DialogHeader>
          
          {viewingMedia && (
            <div className="space-y-4">
              <div className="relative bg-gray-100 rounded-lg overflow-hidden">
                {viewingMedia.type === 'photo' ? (
                  <div className="aspect-video relative">
                    <Image
                      src={`/api/media/${viewingMedia.mediaId}`}
                      alt={viewingMedia.originalFilename || 'Media'}
                      fill
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <div className="aspect-video">
                    <video
                      controls
                      className="w-full h-full"
                      src={`/api/media/${viewingMedia.mediaId}`}
                    >
                      Browser-ul tău nu suportă redarea video.
                    </video>
                  </div>
                )}
              </div>

              {/* Media Details */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-medium">Tip:</p>
                  <p className="text-gray-600">
                    {viewingMedia.type === 'photo' ? 'Fotografie' : 'Video'}
                  </p>
                </div>
                <div>
                  <p className="font-medium">Dimensiune:</p>
                  <p className="text-gray-600">
                    {viewingMedia.fileSizeBytes && (viewingMedia.fileSizeBytes / 1024 / 1024).toFixed(1)} MB
                  </p>
                </div>
                {viewingMedia.width && viewingMedia.height && (
                  <div>
                    <p className="font-medium">Rezoluție:</p>
                    <p className="text-gray-600">
                      {viewingMedia.width}x{viewingMedia.height}
                    </p>
                  </div>
                )}
                {viewingMedia.durationSeconds && (
                  <div>
                    <p className="font-medium">Durată:</p>
                    <p className="text-gray-600">
                      {Math.floor(viewingMedia.durationSeconds / 60)}:{(viewingMedia.durationSeconds % 60).toString().padStart(2, '0')}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}