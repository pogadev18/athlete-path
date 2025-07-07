'use client'

import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { cn } from '@/lib/utils'
import { Upload, FileImage, FileVideo, X, AlertCircle } from 'lucide-react'
import { extractVideoThumbnail, createThumbnailFile } from '@/lib/video-thumbnail'

interface FileWithMetadata {
  file: File
  mediaType: 'photo' | 'video'
  metadata: {
    width?: number
    height?: number
    duration?: number
  }
  thumbnailFile?: File
}

interface MediaUploadZoneProps {
  onUpload: (files: FileWithMetadata[]) => Promise<void>
  limits: {
    photos: { current: number; max: number }
    videos: { current: number; max: number }
  }
  isUploading: boolean
  className?: string
}

interface FileWithPreview extends File {
  preview: string
  mediaType: 'photo' | 'video'
}

export function MediaUploadZone({ onUpload, limits, isUploading, className }: MediaUploadZoneProps) {
  const [selectedFiles, setSelectedFiles] = useState<FileWithPreview[]>([])
  const [uploadProgress, setUploadProgress] = useState(0)
  const [errors, setErrors] = useState<string[]>([])

  const validateFile = useCallback(
    (file: File): { isValid: boolean; error?: string; mediaType?: 'photo' | 'video' } => {
      const maxPhotoSize = 10 * 1024 * 1024 // 10MB
      const maxVideoSize = 30 * 1024 * 1024 // 30MB

      const isPhoto = file.type.startsWith('image/')
      const isVideo = file.type.startsWith('video/')

      if (!isPhoto && !isVideo) {
        return { isValid: false, error: 'Fișierul trebuie să fie o imagine sau un video' }
      }

      if (isPhoto) {
        if (file.size > maxPhotoSize) {
          return { isValid: false, error: 'Imaginea trebuie să fie mai mică de 10MB' }
        }
        if (limits.photos.current >= limits.photos.max) {
          return { isValid: false, error: 'Ai atins limita de fotografii (3 maxim)' }
        }
        return { isValid: true, mediaType: 'photo' }
      }

      if (isVideo) {
        if (file.size > maxVideoSize) {
          return { isValid: false, error: 'Video-ul trebuie să fie mai mic de 30MB' }
        }
        if (limits.videos.current >= limits.videos.max) {
          return { isValid: false, error: 'Ai atins limita de video-uri (1 maxim)' }
        }
        return { isValid: true, mediaType: 'video' }
      }

      return { isValid: false, error: 'Tip de fișier necunoscut' }
    },
    [limits]
  )

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const validFiles: FileWithPreview[] = []
      const newErrors: string[] = []

      for (const file of acceptedFiles) {
        const validation = validateFile(file)

        if (!validation.isValid) {
          newErrors.push(`${file.name}: ${validation.error}`)
          continue
        }

        const fileWithPreview = Object.assign(file, {
          preview: URL.createObjectURL(file),
          mediaType: validation.mediaType!
        }) as FileWithPreview

        validFiles.push(fileWithPreview)
      }

      setSelectedFiles((prev) => [...prev, ...validFiles])
      setErrors(newErrors)
    },
    [validateFile]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp'],
      'video/mp4': ['.mp4'],
      'video/mov': ['.mov']
    },
    maxFiles: 4,
    disabled: isUploading
  })

  const removeFile = (fileToRemove: FileWithPreview) => {
    setSelectedFiles((prev) => prev.filter((file) => file !== fileToRemove))
    URL.revokeObjectURL(fileToRemove.preview)
  }

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return

    setUploadProgress(0)

    try {
      // Extract metadata for each file before upload
      const filesWithMetadata = await Promise.all(
        selectedFiles.map(async (file) => {
          let metadata: { width?: number; height?: number; duration?: number } = {}

          if (file.mediaType === 'photo') {
            try {
              const dimensions = await getImageDimensions(file)
              metadata.width = dimensions.width
              metadata.height = dimensions.height
            } catch (error) {
              console.warn('Could not get image dimensions:', error)
            }
          } else if (file.mediaType === 'video') {
            try {
              const duration = await getVideoDuration(file)
              metadata.duration = Math.round(duration)
              
              // Extract thumbnail for video
              try {
                const { blob, width, height } = await extractVideoThumbnail(file, {
                  seekTime: 1, // Extract at 1 second
                  maxWidth: 800,
                  maxHeight: 600,
                  quality: 0.8
                })
                
                const thumbnailFile = createThumbnailFile(blob, file.name)
                
                return {
                  file,
                  mediaType: file.mediaType,
                  metadata,
                  thumbnailFile
                }
              } catch (thumbnailError) {
                console.warn('Could not extract video thumbnail:', thumbnailError)
                // Continue without thumbnail
              }
            } catch (error) {
              console.warn('Could not get video duration:', error)
            }
          }

          // Create a plain object with file data and metadata
          return {
            file,
            mediaType: file.mediaType,
            metadata
          }
        })
      )

      await onUpload(filesWithMetadata)

      // Clean up previews
      selectedFiles.forEach((file) => URL.revokeObjectURL(file.preview))
      setSelectedFiles([])
      setUploadProgress(100)
    } catch (error) {
      console.error('Upload failed:', error)
      setErrors([error instanceof Error ? error.message : 'Încărcarea a eșuat'])
    }
  }

  // Helper functions for metadata extraction
  const getImageDimensions = (file: File): Promise<{ width: number; height: number }> => {
    return new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => {
        resolve({ width: img.width, height: img.height })
      }
      img.onerror = reject
      img.src = URL.createObjectURL(file)
    })
  }

  const getVideoDuration = (file: File): Promise<number> => {
    return new Promise((resolve, reject) => {
      const video = document.createElement('video')
      video.onloadedmetadata = () => {
        resolve(video.duration)
      }
      video.onerror = reject
      video.src = URL.createObjectURL(file)
    })
  }

  const canUpload = selectedFiles.length > 0 && !isUploading

  return (
    <div className={cn('space-y-6', className)}>
      {/* Upload Limits */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Fotografii</span>
                <Badge variant="secondary">
                  {limits.photos.current}/{limits.photos.max}
                </Badge>
              </div>
              <Progress value={(limits.photos.current / limits.photos.max) * 100} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Video-uri</span>
                <Badge variant="secondary">
                  {limits.videos.current}/{limits.videos.max}
                </Badge>
              </div>
              <Progress value={(limits.videos.current / limits.videos.max) * 100} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Drop Zone */}
      <Card>
        <CardContent className="p-6">
          <div
            {...getRootProps()}
            className={cn(
              'border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors',
              isDragActive ? 'border-primaryOrange bg-orange-50' : 'border-gray-300 hover:border-gray-400',
              isUploading && 'pointer-events-none opacity-50'
            )}
          >
            <input {...getInputProps()} />
            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />

            {isDragActive ? (
              <p className="text-lg font-medium text-primaryOrange">Eliberează fișierele aici...</p>
            ) : (
              <div className="space-y-2">
                <p className="text-lg font-medium">Trage fișierele aici sau fă clic pentru a selecta</p>
                <p className="text-sm text-gray-600">Fotografii: JPG, PNG, WebP (max 10MB, min 800x600px)</p>
                <p className="text-sm text-gray-600">Video-uri: MP4, MOV (max 30MB, max 60 secunde)</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Selected Files */}
      {selectedFiles.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <h3 className="font-medium mb-3">Fișiere selectate ({selectedFiles.length})</h3>
            <div className="space-y-2">
              {selectedFiles.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {file.mediaType === 'photo' ? (
                      <FileImage className="h-5 w-5 text-blue-500" />
                    ) : (
                      <FileVideo className="h-5 w-5 text-purple-500" />
                    )}
                    <div>
                      <p className="text-sm font-medium">{file.name}</p>
                      <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(1)} MB</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removeFile(file)} disabled={isUploading}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Upload Progress */}
      {isUploading && (
        <Card>
          <CardContent className="p-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Încărcare în progres...</span>
                <span>{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} className="h-2" />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Errors */}
      {errors.length > 0 && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            <ul className="list-disc list-inside space-y-1">
              {errors.map((error, index) => (
                <li key={index} className="text-sm">
                  {error}
                </li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      )}

      {/* Upload Button */}
      <div className="flex justify-center">
        <Button onClick={handleUpload} disabled={!canUpload} className="px-8" size="lg">
          {isUploading
            ? 'Încărcare...'
            : `Încarcă ${selectedFiles.length} fișier${selectedFiles.length !== 1 ? 'e' : ''}`}
        </Button>
      </div>
    </div>
  )
}
