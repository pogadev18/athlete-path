import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/session'
import { getAthleteSupporterMetrics, getSupporterStatsByPeriod } from '@/lib/data/supporters'
import { z } from 'zod'

const querySchema = z.object({
  userId: z.string().optional(),
  includeTrends: z.string().optional()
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
      includeTrends: searchParams.get('includeTrends')
    })

    // Admin can view any athlete's data
    let targetUserId = user.id
    if (query.userId && user.isAdmin) {
      targetUserId = parseInt(query.userId)
    } else if (query.userId && user.id !== parseInt(query.userId)) {
      return NextResponse.json({ error: 'Acces interzis' }, { status: 403 })
    }

    const metrics = await getAthleteSupporterMetrics(targetUserId)

    let trends = null
    if (query.includeTrends === 'true') {
      const currentPeriodEnd = new Date()
      const currentPeriodStart = new Date()
      currentPeriodStart.setDate(currentPeriodStart.getDate() - 30)
      
      const previousPeriodEnd = new Date(currentPeriodStart)
      previousPeriodEnd.setDate(previousPeriodEnd.getDate() - 1)
      const previousPeriodStart = new Date(previousPeriodEnd)
      previousPeriodStart.setDate(previousPeriodStart.getDate() - 30)

      const periodComparison = await getSupporterStatsByPeriod(
        targetUserId,
        { startDate: currentPeriodStart, endDate: currentPeriodEnd },
        { startDate: previousPeriodStart, endDate: previousPeriodEnd }
      )
      
      trends = periodComparison.changes
    }

    return NextResponse.json({
      metrics,
      trends
    })
  } catch (error) {
    console.error('Error fetching supporter metrics:', error)
    return NextResponse.json(
      { error: 'Eroare la preluarea datelor' },
      { status: 500 }
    )
  }
}