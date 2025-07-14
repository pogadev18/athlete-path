import { NextRequest, NextResponse } from 'next/server'
import { getAthleteById } from '@/data-access/athletes'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const athleteId = parseInt(params.id, 10)
    
    if (isNaN(athleteId)) {
      return NextResponse.json(
        { error: 'Invalid athlete ID' },
        { status: 400 }
      )
    }

    // Get athlete with all related data
    const athlete = await getAthleteById(athleteId)

    if (!athlete) {
      return NextResponse.json(
        { error: 'Athlete not found' },
        { status: 404 }
      )
    }

    // Add cache headers for performance
    const headers = new Headers()
    headers.set('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300')

    return NextResponse.json({ athlete }, { headers })
  } catch (error) {
    console.error('Error fetching athlete:', error)
    return NextResponse.json(
      { error: 'Failed to fetch athlete' },
      { status: 500 }
    )
  }
}