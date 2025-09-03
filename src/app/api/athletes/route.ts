import { NextRequest, NextResponse } from 'next/server'
import { getApprovedAthletesWithCampaignData } from '@/data-access/athletes'

export async function GET(request: NextRequest) {
  try {
    // Get all approved athletes with campaign data (eliminates N+1 queries)
    const athletes = await getApprovedAthletesWithCampaignData()

    // Add aggressive cache headers for better performance
    const headers = new Headers()
    headers.set('Cache-Control', 'public, s-maxage=120, stale-while-revalidate=600')
    
    return NextResponse.json({ athletes }, { headers })
  } catch (error) {
    console.error('Error fetching athletes:', error)
    return NextResponse.json(
      { error: 'Failed to fetch athletes' },
      { status: 500 }
    )
  }
}