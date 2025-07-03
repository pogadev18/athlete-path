import { NextRequest, NextResponse } from 'next/server'
import { getAthleteMediaById } from '@/data-access/media'
import { assertAuthenticated } from '@/lib/session'
import { getFileUrl } from '@/lib/files'
import { getMediaPath, getFileExtension } from '@/lib/media-upload'

export async function GET(
  request: NextRequest,
  { params }: { params: { mediaId: string } }
) {
  try {
    const user = await assertAuthenticated()
    
    if (user.role !== 'athlete') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const media = await getAthleteMediaById(params.mediaId, user.id)
    
    if (!media) {
      return NextResponse.json({ error: 'Media not found' }, { status: 404 })
    }

    if (media.uploadStatus !== 'completed') {
      return NextResponse.json({ error: 'Media not ready' }, { status: 404 })
    }

    // Get the file extension from the original filename
    const extension = media.originalFilename 
      ? getFileExtension(media.originalFilename)
      : 'jpg'

    // Get the media URL from cloud storage
    const mediaUrl = await getFileUrl({ 
      key: getMediaPath(user.id, media.type, media.mediaId, extension)
    })

    // Redirect to the signed URL
    return NextResponse.redirect(mediaUrl)

  } catch (error) {
    console.error('Error serving media:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}