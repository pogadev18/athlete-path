import { NextRequest, NextResponse } from 'next/server'
import { getAthleteMediaById } from '@/data-access/media'
import { assertAuthenticated } from '@/lib/session'
import { getFileUrl } from '@/lib/files'
import { getMediaPath, getFileExtension } from '@/lib/media-upload'
import { streamImageFromUrl } from '../../streams'
import { database } from '@/db'
import { athleteMedia, users } from '@/db/schema'
import { eq, and } from 'drizzle-orm'

export async function GET(request: NextRequest, { params }: { params: { mediaId: string } }) {
  try {
    // Extract mediaId from parameter (remove extension if present)
    const mediaId = params.mediaId.includes('.') ? params.mediaId.split('.')[0] : params.mediaId

    // First, try to get the media without user restriction to check if it exists
    const media = await database.query.athleteMedia.findFirst({
      where: eq(athleteMedia.mediaId, mediaId)
    })

    console.log('media!!!', media)

    if (!media) {
      return NextResponse.json({ error: 'Media not found' }, { status: 404 })
    }

    // Check if the media belongs to an approved athlete
    const athlete = await database.query.users.findFirst({
      where: and(eq(users.id, media.userId), eq(users.role, 'athlete'), eq(users.profileStatus, 'approved'))
    })

    console.log('athlete', athlete)

    if (!athlete) {
      // If media doesn't belong to an approved athlete, check authentication
      const user = await assertAuthenticated()

      if (user.role !== 'athlete' || user.id !== media.userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
      }
    }

    if (media.uploadStatus !== 'completed') {
      return NextResponse.json({ error: 'Media not ready' }, { status: 404 })
    }

    // Get the file extension from the original filename
    const extension = media.originalFilename ? getFileExtension(media.originalFilename) : 'jpg'

    console.log('extension!!', extension)

    // Get the media URL from cloud storage
    const mediaUrl = await getFileUrl({
      key: getMediaPath(media.userId, media.type, media.mediaId, extension)
    })

    console.log('media url!', mediaUrl)

    // Redirect to the signed URL
    const finalUrl = await streamImageFromUrl(mediaUrl)
    console.log('final URL', finalUrl)
    return finalUrl
  } catch (error) {
    console.error('Error serving media:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
