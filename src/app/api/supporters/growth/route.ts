import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/session'
import { getSupporterGrowthData } from '@/lib/data/supporters'
import { z } from 'zod'

const querySchema = z.object({
  userId: z.string().optional(),
  range: z.enum(['7days', '30days', '90days', '1year']).default('30days')
})

export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Neautorizat' }, { status: 401 })
    }

    const searchParams = request.nextUrl.searchParams
    const query = querySchema.parse({
      userId: searchParams.get('userId'),
      range: searchParams.get('range') || '30days'
    })

    // Admin can view any athlete's data
    let targetUserId = user.id
    if (query.userId && user.isAdmin) {
      targetUserId = parseInt(query.userId)
    } else if (query.userId && user.id !== parseInt(query.userId)) {
      return NextResponse.json({ error: 'Acces interzis' }, { status: 403 })
    }

    // Calculate date range based on query
    const endDate = new Date()
    const startDate = new Date()
    
    switch (query.range) {
      case '7days':
        startDate.setDate(startDate.getDate() - 7)
        break
      case '30days':
        startDate.setDate(startDate.getDate() - 30)
        break
      case '90days':
        startDate.setDate(startDate.getDate() - 90)
        break
      case '1year':
        startDate.setFullYear(startDate.getFullYear() - 1)
        break
    }

    const growthData = await getSupporterGrowthData(targetUserId, { startDate, endDate })

    return NextResponse.json({
      data: growthData,
      range: query.range,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString()
    })
  } catch (error) {
    console.error('Error fetching supporter growth data:', error)
    return NextResponse.json(
      { error: 'Eroare la preluarea datelor' },
      { status: 500 }
    )
  }
}