import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/session'
import { getCampaignSupporters } from '@/lib/data/supporters'
import { database } from '@/db'
import { campaigns } from '@/db/schema'
import { eq } from 'drizzle-orm'

export async function GET(
  request: NextRequest,
  { params }: { params: { campaignId: string } }
) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Neautorizat' }, { status: 401 })
    }

    const { campaignId } = params

    // Check if user has access to this campaign
    const campaign = await database
      .select({ userId: campaigns.userId })
      .from(campaigns)
      .where(eq(campaigns.campaignId, campaignId))
      .limit(1)

    if (!campaign[0]) {
      return NextResponse.json({ error: 'Campania nu a fost găsită' }, { status: 404 })
    }

    // Only campaign owner or admin can view supporter data
    if (!user.isAdmin && user.id !== campaign[0].userId) {
      return NextResponse.json({ error: 'Acces interzis' }, { status: 403 })
    }

    const supporterData = await getCampaignSupporters(campaignId)

    if (!supporterData) {
      return NextResponse.json({ error: 'Campania nu a fost găsită' }, { status: 404 })
    }

    return NextResponse.json(supporterData)
  } catch (error) {
    console.error('Error fetching campaign supporters:', error)
    return NextResponse.json(
      { error: 'Eroare la preluarea datelor' },
      { status: 500 }
    )
  }
}