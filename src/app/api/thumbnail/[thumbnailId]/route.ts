import { NextRequest, NextResponse } from 'next/server'
import { assertAuthenticated } from '@/lib/session'
import { getFileUrl } from '@/lib/files'
import { getMediaPath, getFileExtension } from '@/lib/media-upload'
import { streamImageFromUrl } from '../../streams'

export async function GET(request: NextRequest, { params }: { params: { thumbnailId: string } }) {
  try {
    const user = await assertAuthenticated()

    if (user.role !== 'athlete') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    // Extract thumbnailId from parameter (remove extension if present)
    const thumbnailId = params.thumbnailId.includes('.') ? params.thumbnailId.split('.')[0] : params.thumbnailId

    // Get the thumbnail URL from cloud storage
    // Thumbnails are stored as photos
    const thumbnailUrl = await getFileUrl({
      key: getMediaPath(user.id, 'photo', thumbnailId, 'jpg')
    })

    // Stream the thumbnail
    return streamImageFromUrl(thumbnailUrl)
  } catch (error) {
    console.error('Error serving thumbnail:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}