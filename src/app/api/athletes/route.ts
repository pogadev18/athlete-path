import { NextRequest, NextResponse } from 'next/server'
import { getApprovedAthletesWithBasicInfo } from '@/data-access/athletes'

export async function GET(request: NextRequest) {
  try {
    // Get all approved athletes with basic info
    const athletes = await getApprovedAthletesWithBasicInfo()

    // Add cache headers for performance
    const headers = new Headers()
    headers.set('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300')

    return NextResponse.json({ athletes }, { headers })
  } catch (error) {
    console.error('Error fetching athletes:', error)
    return NextResponse.json(
      { error: 'Failed to fetch athletes' },
      { status: 500 }
    )
  }
}