'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import { Play, Trash2, GripVertical, Image as ImageIcon, Video } from 'lucide-react'
import { AthleteMedia } from '@/db/schema'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
  useSortable
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import useMediaQuery from '@/hooks/use-media-query'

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
  isMobile?: boolean
}

interface SortableMediaItemProps extends MediaItemProps {
  id: string
}

function SortableMediaItem({ id, item, onDelete, onView, isLoading, isMobile }: SortableMediaItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1
  }

  return (
    <div ref={setNodeRef} style={style}>
      <MediaItem
        item={item}
        onDelete={onDelete}
        onView={onView}
        isLoading={isLoading}
        isMobile={isMobile}
        dragAttributes={attributes}
        dragListeners={listeners}
      />
    </div>
  )
}

function MediaItem({
  item,
  onDelete,
  onView,
  isLoading,
  isMobile,
  dragAttributes,
  dragListeners
}: MediaItemProps & {
  dragAttributes?: any
  dragListeners?: any
}) {
  const [imageError, setImageError] = useState(false)

  const handleDelete = () => {
    if (confirm('Ești sigur că vrei să ștergi acest fișier?')) {
      onDelete(item.mediaId)
    }
  }

  const getMediaUrl = () => {
    // Use the API route which handles authentication and proper user-specific paths
    const extension = item.originalFilename?.split('.').pop()?.toLowerCase() || 'jpg'
    return `/api/media/${item.mediaId}.${extension}`
  }

  const mediaUrl = getMediaUrl()

  return (
    <Card className="group relative overflow-hidden">
      <CardContent className="p-0">
        <div className="aspect-square relative bg-gray-100">
          {item.type === 'photo' ? (
            <>
              {!imageError ? (
                <Image
                  src={mediaUrl}
                  alt={item.originalFilename || 'Media'}
                  fill
                  className="object-cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <ImageIcon className="h-12 w-12 text-gray-400" />
                </div>
              )}
            </>
          ) : (
            <div className="flex items-center justify-center h-full bg-gray-200 relative">
              {item.thumbnailId ? (
                <>
                  {!imageError ? (
                    <Image
                      src={`/api/thumbnail/${item.thumbnailId}.jpg`}
                      alt={item.originalFilename || 'Video thumbnail'}
                      fill
                      className="object-cover"
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    <div className="text-center">
                      <Video className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Video</p>
                    </div>
                  )}
                  {/* Video duration overlay */}
                  {item.durationSeconds && (
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      {Math.floor(item.durationSeconds / 60)}:{(item.durationSeconds % 60).toString().padStart(2, '0')}
                    </div>
                  )}
                  {/* Play icon overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-black/50 rounded-full p-3">
                      <Play className="h-8 w-8 text-white fill-white" />
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center">
                  <Video className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Video</p>
                  {item.durationSeconds && (
                    <p className="text-xs text-gray-500">
                      {Math.floor(item.durationSeconds / 60)}:{(item.durationSeconds % 60).toString().padStart(2, '0')}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/50 opacity-100 m:opacity-0 m:group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="flex space-x-2">
              {item.type === 'video' && (
                <Button variant="secondary" size="sm" onClick={() => onView(item)} disabled={isLoading}>
                  <Play className="h-4 w-4" />
                </Button>
              )}
              <Button variant="secondary" size="sm" onClick={() => onView(item)} disabled={isLoading}>
                <ImageIcon className="h-4 w-4" />
              </Button>
              <Button variant="destructive" size="sm" onClick={handleDelete} disabled={isLoading}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Status Badge */}
          <div className="absolute top-2 right-2">
            <Badge
              variant={
                item.uploadStatus === 'completed'
                  ? 'default'
                  : item.uploadStatus === 'uploading'
                    ? 'secondary'
                    : item.uploadStatus === 'processing'
                      ? 'secondary'
                      : 'destructive'
              }
              className="text-xs"
            >
              {item.uploadStatus === 'completed'
                ? 'Gata'
                : item.uploadStatus === 'uploading'
                  ? 'Încărcare'
                  : item.uploadStatus === 'processing'
                    ? 'Procesare'
                    : 'Eroare'}
            </Badge>
          </div>

          {/* Drag Handle */}
          <div 
            className={cn(
              "absolute transition-all cursor-move",
              "hover:opacity-80 active:scale-110", // Visual feedback
              isMobile ? "top-1 left-1 p-3" : "top-2 left-2 p-1" // Increased padding for better touch target
            )}
            style={{
              touchAction: 'none' // Prevent browser gestures during drag
            }}
            {...dragAttributes} 
            {...dragListeners}
          >
            <GripVertical 
              className={cn(
                "text-white drop-shadow-lg transition-all",
                isMobile ? "h-8 w-8" : "h-5 w-5" // Larger icon for mobile
              )} 
            />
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
  const { isMobile } = useMediaQuery()

  // Initialize sorted media state
  const [sortedMedia, setSortedMedia] = useState<AthleteMedia[]>([])

  // Update sorted media when media changes
  React.useEffect(() => {
    const sorted = [...media].sort((a, b) => {
      if (a.orderIndex !== b.orderIndex) {
        return (a.orderIndex || 0) - (b.orderIndex || 0)
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })
    setSortedMedia(sorted)
  }, [media])

  const sensors = useSensors(
    // Use different sensors based on device type to avoid conflicts
    ...(isMobile ? [
      useSensor(TouchSensor, {
        activationConstraint: {
          delay: 100, // Reduced from 200ms for quicker response
          tolerance: 10, // Increased from 5px for better touch accuracy
        },
      })
    ] : [
      useSensor(PointerSensor, {
        activationConstraint: {
          distance: 5,
        },
      })
    ]),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  )

  const handleView = (item: AthleteMedia) => {
    setViewingMedia(item)
  }

  const closeViewer = () => {
    setViewingMedia(null)
  }

  const getMediaUrl = (item: AthleteMedia) => {
    // Use the API route which handles authentication and proper user-specific paths
    const extension = item.originalFilename?.split('.').pop()?.toLowerCase() || 'jpg'
    return `/api/media/${item.mediaId}.${extension}`
  }

  const getThumbnailUrl = (item: AthleteMedia) => {
    // Use the thumbnail API route for videos
    if (item.type === 'video' && item.thumbnailId) {
      return `/api/thumbnail/${item.thumbnailId}.jpg`
    }
    return null
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (!over || active.id === over.id) {
      return
    }

    const oldIndex = sortedMedia.findIndex((item) => item.mediaId === active.id)
    const newIndex = sortedMedia.findIndex((item) => item.mediaId === over.id)

    if (oldIndex === -1 || newIndex === -1) {
      return
    }

    const newSortedMedia = arrayMove(sortedMedia, oldIndex, newIndex)
    setSortedMedia(newSortedMedia)

    // Create media orders array for server action
    const mediaOrders = newSortedMedia.map((item, index) => ({
      mediaId: item.mediaId,
      orderIndex: index
    }))

    // Call the reorder function
    if (onReorder) {
      onReorder(mediaOrders)
    }
  }

  if (media.length === 0) {
    return (
      <div className={cn('text-center py-12', className)}>
        <div className="max-w-sm mx-auto">
          <ImageIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <p className="font-bold mb-2">Niciun fișier încărcat</p>
          <p className="text-sm ">Încarcă fotografii și video-uri pentru a-ți prezenta parcursul sportiv</p>
        </div>
      </div>
    )
  }

  return (
    <div className={cn('space-y-6', className)}>
      {/* Media Grid */}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={sortedMedia.map((item) => item.mediaId)} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-1 m:grid-cols-2 l:grid-cols-3 gap-4">
            {sortedMedia.map((item) => (
              <SortableMediaItem
                key={item.mediaId}
                id={item.mediaId}
                item={item}
                onDelete={onDelete}
                onView={handleView}
                isLoading={isLoading}
                isMobile={isMobile}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {/* Media Viewer Dialog */}
      <Dialog open={!!viewingMedia} onOpenChange={closeViewer}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>{viewingMedia?.originalFilename || 'Media'}</DialogTitle>
          </DialogHeader>

          {viewingMedia && (
            <div className="space-y-4">
              <div className="relative bg-gray-100 rounded-lg overflow-hidden">
                {viewingMedia.type === 'photo' ? (
                  <div className="aspect-video relative">
                    <Image
                      src={getMediaUrl(viewingMedia)}
                      alt={viewingMedia.originalFilename || 'Media'}
                      fill
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <div className="aspect-video">
                    <video controls className="w-full h-full" src={getMediaUrl(viewingMedia)}>
                      Browser-ul tău nu suportă redarea video.
                    </video>
                  </div>
                )}
              </div>

              {/* Media Details */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-medium">Tip:</p>
                  <p className="text-gray-600">{viewingMedia.type === 'photo' ? 'Fotografie' : 'Video'}</p>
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
                      {Math.floor(viewingMedia.durationSeconds / 60)}:
                      {(viewingMedia.durationSeconds % 60).toString().padStart(2, '0')}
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
