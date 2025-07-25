import { NextRequest } from 'next/server'
import { updateExpiredCampaigns, updateCompletedCampaigns, activatePendingCampaigns } from '@/use-cases/campaigns'

export async function POST(request: NextRequest) {
  // Step 1: Verify the request is from GitHub Actions
  const authHeader = request.headers.get('authorization')
  const expectedAuth = `Bearer ${process.env.CRON_SECRET}`
  
  if (!authHeader || authHeader !== expectedAuth) {
    console.error('[CRON] Unauthorized attempt to call campaign status update')
    return new Response('Unauthorized', { status: 401 })
  }

  console.log('[CRON] Starting campaign status update job...')
  
  try {
    // Step 2: Activate campaigns that have reached their start date
    console.log('[CRON] Checking for campaigns to activate...')
    const activatedResult = await activatePendingCampaigns()
    console.log(`[CRON] Activated ${activatedResult.length} campaigns`)
    
    // Step 3: Update expired campaigns
    console.log('[CRON] Checking for expired campaigns...')
    const expiredResult = await updateExpiredCampaigns()
    console.log(`[CRON] Updated ${expiredResult.length} expired campaigns`)
    
    // Step 4: Update completed campaigns
    console.log('[CRON] Checking for completed campaigns...')
    const completedResult = await updateCompletedCampaigns()
    console.log(`[CRON] Updated ${completedResult.length} completed campaigns`)
    
    // Step 5: Return success response
    const response = {
      success: true,
      timestamp: new Date().toISOString(),
      results: {
        activated: activatedResult.length,
        expired: expiredResult.length,
        completed: completedResult.length,
        activatedCampaigns: activatedResult.map(c => c.campaignId),
        expiredCampaigns: expiredResult.map(c => c.campaignId),
        completedCampaigns: completedResult.map(c => c.campaignId)
      }
    }
    
    console.log('[CRON] Campaign status update completed successfully', response)
    return Response.json(response)
    
  } catch (error) {
    console.error('[CRON] Error updating campaign statuses:', error)
    return new Response(
      JSON.stringify({ 
        error: 'Internal server error', 
        message: error instanceof Error ? error.message : 'Unknown error' 
      }), 
      { status: 500 }
    )
  }
}

// Optional: Add GET method for manual testing
export async function GET() {
  return Response.json({ 
    message: 'Campaign status update endpoint. Use POST with proper authentication.' 
  })
}