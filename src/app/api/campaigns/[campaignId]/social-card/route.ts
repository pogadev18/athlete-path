import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/session'
import { getCampaignForSocialCard } from '@/data-access/campaigns'
import { normalizeToSlug } from '@/lib/string-utils'
import { calculateTimeUntilStart } from '@/util/campaign/campaign-utils'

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

    const { campaign, needs, firstPhoto, stats } = campaignData

    // Debug: Log what we got
    console.log('Campaign data:', { campaign: campaign.campaignId, needsCount: needs.length, hasPhoto: !!firstPhoto })
    if (firstPhoto) {
      console.log('Photo data:', { mediaId: firstPhoto.mediaId, originalFilename: firstPhoto.originalFilename })
    }

    // Calculate days until start using centralized function
    const timeUntilStart = calculateTimeUntilStart(campaign.startDate)
    const daysUntilStart = Math.max(0, timeUntilStart.days)

    // Calculate age from date of birth
    const calculateAge = (dateOfBirth: Date | null) => {
      if (!dateOfBirth) return null
      const today = new Date()
      const age = today.getFullYear() - dateOfBirth.getFullYear()
      const monthDiff = today.getMonth() - dateOfBirth.getMonth()
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dateOfBirth.getDate())) {
        return age - 1
      }
      return age
    }

    // Calculate days remaining for running campaigns using centralized function
    const daysRemaining = campaign.isRunning ? Math.max(0, calculateTimeUntilStart(campaign.endDate).days) : null

    // Format the response
    const response = {
      campaign: {
        id: campaign.campaignId,
        title: campaign.title,
        startDate: campaign.startDate,
        endDate: campaign.endDate,
        daysUntilStart,
        daysRemaining,
        isRunning: campaign.isRunning,
        athleteName: campaign.athleteName,
        athleteSlug: normalizeToSlug(campaign.athleteSlug || `athlete-${user.id}`),
        athleteSport: campaign.athleteSport,
        athleteAge: calculateAge(campaign.athleteDateOfBirth)
      },
      costs: needs.map(need => ({
        title: need.title,
        amount: need.amountCents / 100 // Convert to EUR
      })),
      photo: firstPhoto ? {
        mediaId: firstPhoto.mediaId,
        url: `/api/media-proxy/users/${user.id}/media/photos/${firstPhoto.mediaId}.${firstPhoto.originalFilename?.split('.').pop()?.toLowerCase() || 'jpg'}`
      } : null,
      stats: stats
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