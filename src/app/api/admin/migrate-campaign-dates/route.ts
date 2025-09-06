import { NextRequest } from 'next/server'
import { fixExistingCampaignDates } from '@/scripts/fix-existing-campaign-dates'
import { revalidateTag } from 'next/cache'

/**
 * Admin endpoint to migrate existing campaign dates to Romanian timezone
 * This is a one-time fix for campaigns created before the timezone system was implemented
 */
export async function POST(request: NextRequest) {
  // Verify the request is from an admin (using same auth as cron jobs)
  const authHeader = request.headers.get('authorization')
  const expectedAuth = `Bearer ${process.env.CRON_SECRET}`
  
  if (!authHeader || authHeader !== expectedAuth) {
    console.error('[MIGRATION] Unauthorized attempt to call migration endpoint')
    return new Response('Unauthorized', { status: 401 })
  }

  console.log('[MIGRATION] Starting campaign date migration via API...')
  
  try {
    // Run the migration
    const result = await fixExistingCampaignDates()
    
    // Revalidate cache for platform stats since campaign counts may have changed
    if (result.activated > 0) {
      console.log('[MIGRATION] Revalidating platform stats cache...')
      revalidateTag('platform-stats')
    }
    
    const response = {
      success: result.success,
      timestamp: new Date().toISOString(),
      summary: {
        processed: result.processed,
        activated: result.activated,
        errors: result.errors.length,
        alreadyActive: result.activatedCampaigns.filter(c => c.wasAlreadyActive).length
      },
      activatedCampaigns: result.activatedCampaigns,
      errors: result.errors
    }
    
    console.log('[MIGRATION] Migration completed successfully:', {
      processed: result.processed,
      activated: result.activated,
      errors: result.errors.length
    })
    
    return Response.json(response)
    
  } catch (error) {
    console.error('[MIGRATION] Error during migration:', error)
    return Response.json(
      { 
        success: false,
        timestamp: new Date().toISOString(),
        error: 'Internal server error', 
        message: error instanceof Error ? error.message : 'Unknown error' 
      }, 
      { status: 500 }
    )
  }
}

// GET method to check endpoint status
export async function GET() {
  return Response.json({ 
    message: 'Campaign date migration endpoint',
    usage: 'POST with Authorization: Bearer [CRON_SECRET]',
    note: 'This endpoint migrates existing campaign dates to Romanian timezone and activates campaigns that should be running'
  })
}