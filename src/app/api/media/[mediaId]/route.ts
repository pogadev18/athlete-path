import { NextRequest, NextResponse } from 'next/server'
import { assertAuthenticated } from '@/lib/session'
import { getAdminSession } from '@/lib/admin-session'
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

    if (!media) {
      return NextResponse.json({ error: 'Media not found' }, { status: 404 })
    }

    // Check if the media belongs to an approved athlete
    const athlete = await database.query.users.findFirst({
      where: and(eq(users.id, media.userId), eq(users.role, 'athlete'), eq(users.profileStatus, 'approved'))
    })

    if (!athlete) {
      // If media doesn't belong to an approved athlete, check for admin session first
      const adminSession = await getAdminSession()
      
      if (!adminSession) {
        // If no admin session, check regular user authentication
        const user = await assertAuthenticated()

        if (user.role !== 'athlete' || user.id !== media.userId) {
          return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
        }
      }
      // Admin session exists - allow access to any media
    }

    if (media.uploadStatus !== 'completed') {
      return NextResponse.json({ error: 'Media not ready' }, { status: 404 })
    }

    // Get the file extension from the original filename
    const extension = media.originalFilename ? getFileExtension(media.originalFilename) : 'jpg'

    // Get the media URL from cloud storage
    const mediaUrl = await getFileUrl({
      key: getMediaPath(media.userId, media.type, media.mediaId, extension)
    })

    // Redirect to the signed URL
    const finalUrl = await streamImageFromUrl(mediaUrl)
    return finalUrl
  } catch (error) {
    console.error('Error serving media:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
