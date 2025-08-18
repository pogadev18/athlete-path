import { NextRequest, NextResponse } from 'next/server'
import { getAdminSession } from '@/lib/admin-session'
import { getCampaignForSocialCardAdmin } from '@/data-access/campaigns'
import { normalizeToSlug } from '@/lib/string-utils'

export async function GET(
  request: NextRequest,
  { params }: { params: { campaignId: string } }
) {
  try {
    // Check if user has admin session
    const adminSession = await getAdminSession()
    
    if (!adminSession) {
      return NextResponse.json(
        { error: 'Nu ai permisiuni de administrator' },
        { status: 403 }
      )
    }

    const { campaignId } = params

    // Get campaign data for social card (admin version)
    const campaignData = await getCampaignForSocialCardAdmin(campaignId)

    if (!campaignData) {
      return NextResponse.json(
        { error: 'Campania nu a fost găsită' },
        { status: 404 }
      )
    }

    const { campaign, needs, firstPhoto, stats } = campaignData

    // Calculate days until start
    const now = new Date()
    const startDate = new Date(campaign.startDate)
    const diffTime = startDate.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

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

    // Calculate days remaining for running campaigns
    const endDate = new Date(campaign.endDate)
    const daysRemaining = campaign.isRunning ? Math.max(0, Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))) : null

    // Format the response
    const response = {
      campaign: {
        id: campaign.campaignId,
        title: campaign.title,
        startDate: campaign.startDate,
        endDate: campaign.endDate,
        daysUntilStart: Math.max(0, diffDays),
        daysRemaining,
        isRunning: campaign.isRunning,
        athleteName: campaign.athleteName,
        athleteSlug: normalizeToSlug(campaign.athleteSlug || `athlete-${campaign.userId}`),
        athleteSport: campaign.athleteSport,
        athleteAge: calculateAge(campaign.athleteDateOfBirth)
      },
      costs: needs.map(need => ({
        title: need.title,
        amount: need.amountCents / 100 // Convert to EUR
      })),
      photo: firstPhoto ? {
        mediaId: firstPhoto.mediaId,
        url: `/api/media-proxy/users/${campaign.userId}/media/photos/${firstPhoto.mediaId}.${firstPhoto.originalFilename?.split('.').pop()?.toLowerCase() || 'jpg'}`
      } : null,
      stats: stats
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching campaign social card data (admin):', error)
    return NextResponse.json(
      { error: 'A apărut o eroare la încărcarea datelor campaniei' },
      { status: 500 }
    )
  }
}