import { database } from '@/db'
import { campaigns } from '@/db/schema'
import { eq } from 'drizzle-orm'
import { getCampaignProgressUseCase } from '@/use-cases/campaign-payments'

export async function GET() {
  try {
    // Get all active campaigns
    const activeCampaigns = await database
      .select()
      .from(campaigns)
      .where(eq(campaigns.status, 'active'))
    
    const inconsistencies = []
    
    for (const campaign of activeCampaigns) {
      // Check if should be expired
      const now = new Date()
      const endDate = new Date(campaign.endDate)
      
      if (endDate <= now) {
        inconsistencies.push({
          campaignId: campaign.campaignId,
          issue: 'should_be_expired',
          currentStatus: 'active',
          expectedStatus: 'expired',
          endDate: campaign.endDate
        })
      }
      
      // Check if should be completed
      try {
        const targetAmountEur = campaign.targetAmountCents / 100
        const progress = await getCampaignProgressUseCase(campaign.campaignId, targetAmountEur)
        
        if (progress && progress.progressPercentage >= 100) {
          inconsistencies.push({
            campaignId: campaign.campaignId,
            issue: 'should_be_completed',
            currentStatus: 'active',
            expectedStatus: 'completed',
            progressPercentage: progress.progressPercentage
          })
        }
      } catch (error) {
        console.error(`Error checking progress for campaign ${campaign.campaignId}:`, error)
        inconsistencies.push({
          campaignId: campaign.campaignId,
          issue: 'progress_check_failed',
          currentStatus: 'active',
          error: error instanceof Error ? error.message : 'Unknown error'
        })
      }
    }
    
    return Response.json({
      healthy: inconsistencies.length === 0,
      inconsistenciesCount: inconsistencies.length,
      totalActiveCampaigns: activeCampaigns.length,
      inconsistencies,
      checkedAt: new Date().toISOString()
    })
    
  } catch (error) {
    console.error('Health check failed:', error)
    return Response.json({ 
      healthy: false, 
      error: 'Failed to check campaign status consistency',
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}