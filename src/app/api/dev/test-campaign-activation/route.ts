import { NextRequest } from 'next/server'
import { activatePendingCampaigns } from '@/use-cases/campaigns'
import { getCampaignByCampaignId } from '@/data-access/campaigns'

// This endpoint is for development testing only
export async function POST(request: NextRequest) {
  // Only allow in development
  if (process.env.NODE_ENV !== 'development') {
    return new Response('Not available in production', { status: 404 })
  }

  try {
    const body = await request.json()
    const { campaignId } = body

    if (!campaignId) {
      return Response.json({ error: 'Campaign ID required' }, { status: 400 })
    }

    // Get campaign details
    const campaign = await getCampaignByCampaignId(campaignId)
    
    if (!campaign) {
      return Response.json({ error: 'Campaign not found' }, { status: 404 })
    }

    console.log('[DEV] Testing campaign activation for:', campaignId)
    console.log('[DEV] Current status:', campaign.status)
    console.log('[DEV] Start date:', campaign.startDate)
    
    // Run the activation function
    const result = await activatePendingCampaigns()
    
    // Check if our campaign was activated
    const updatedCampaign = await getCampaignByCampaignId(campaignId)
    
    const response = {
      success: true,
      message: 'Campaign activation test completed',
      campaignId,
      previousStatus: campaign.status,
      currentStatus: updatedCampaign?.status,
      isRunning: updatedCampaign?.isRunning,
      totalActivated: result.length,
      activatedCampaigns: result.map(c => c.campaignId)
    }

    console.log('[DEV] Test result:', response)
    
    return Response.json(response)
    
  } catch (error) {
    console.error('[DEV] Error testing campaign activation:', error)
    return Response.json(
      { 
        error: 'Internal server error', 
        message: error instanceof Error ? error.message : 'Unknown error' 
      }, 
      { status: 500 }
    )
  }
}

// GET method to check endpoint status
export async function GET() {
  if (process.env.NODE_ENV !== 'development') {
    return new Response('Not available in production', { status: 404 })
  }
  
  return Response.json({ 
    message: 'Development test endpoint for campaign activation',
    usage: 'POST with { campaignId: "your-campaign-id" }',
    note: 'This only works if the campaign is approved and start date is in the past'
  })
}