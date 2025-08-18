import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/session'
import { getCampaignForSocialCard } from '@/data-access/campaigns'
import { normalizeToSlug } from '@/lib/string-utils'

export async function GET(
  request: NextRequest,
  { params }: { params: { campaignId: string } }
) {
  try {
    const user = await getCurrentUser()
    
    if (!user) {
      return NextResponse.json(
        { error: 'Nu ești autentificat' },
        { status: 401 }
      )
    }

    const { campaignId } = params

    // Get campaign data for social card
    const campaignData = await getCampaignForSocialCard(campaignId, user.id)

    if (!campaignData) {
      return NextResponse.json(
        { error: 'Campania nu a fost găsită sau nu este aprobată' },
        { status: 404 }
      )
    }

    const { campaign, needs, firstPhoto } = campaignData

    // Debug: Log what we got
    console.log('Campaign data:', { campaign: campaign.campaignId, needsCount: needs.length, hasPhoto: !!firstPhoto })
    if (firstPhoto) {
      console.log('Photo data:', { mediaId: firstPhoto.mediaId, originalFilename: firstPhoto.originalFilename })
    }

    // Calculate days until start
    const now = new Date()
    const startDate = new Date(campaign.startDate)
    const diffTime = startDate.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    // Format the response
    const response = {
      campaign: {
        id: campaign.campaignId,
        title: campaign.title,
        startDate: campaign.startDate,
        daysUntilStart: Math.max(0, diffDays),
        athleteName: campaign.athleteName,
        athleteSlug: normalizeToSlug(campaign.athleteSlug || `athlete-${user.id}`)
      },
      costs: needs.map(need => ({
        title: need.title,
        amount: need.amountCents / 100 // Convert to EUR
      })),
      photo: firstPhoto ? {
        mediaId: firstPhoto.mediaId,
        url: `/api/media-proxy/users/${user.id}/media/photos/${firstPhoto.mediaId}.${firstPhoto.originalFilename?.split('.').pop()?.toLowerCase() || 'jpg'}`
      } : null
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching campaign social card data:', error)
    return NextResponse.json(
      { error: 'A apărut o eroare la încărcarea datelor campaniei' },
      { status: 500 }
    )
  }
}