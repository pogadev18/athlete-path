/**
 * Migration script to fix existing campaign dates for Romanian timezone
 * This addresses campaigns created before the timezone fix was implemented
 */

import { database } from '@/db'
import { campaigns } from '@/db/schema'
import { eq, and } from 'drizzle-orm'
import { getRomaniaTime, debugDateTimezone } from '@/lib/timezone'

export interface MigrationResult {
  success: boolean
  processed: number
  activated: number
  errors: string[]
  activatedCampaigns: Array<{
    campaignId: string
    title: string
    originalStartDate: Date
    wasAlreadyActive: boolean
  }>
}

/**
 * Fix existing campaign dates and activate campaigns that should be running
 */
export async function fixExistingCampaignDates(): Promise<MigrationResult> {
  const result: MigrationResult = {
    success: false,
    processed: 0,
    activated: 0,
    errors: [],
    activatedCampaigns: []
  }

  try {
    console.log('[MIGRATION] Starting campaign date migration...')
    
    const nowInRomania = getRomaniaTime()
    debugDateTimezone(nowInRomania, 'Current Romania time')

    // Find all approved campaigns that are not yet active
    const campaignsToCheck = await database
      .select({
        id: campaigns.id,
        campaignId: campaigns.campaignId,
        title: campaigns.title,
        startDate: campaigns.startDate,
        endDate: campaigns.endDate,
        status: campaigns.status,
        isRunning: campaigns.isRunning,
        approvedAt: campaigns.approvedAt
      })
      .from(campaigns)
      .where(and(
        eq(campaigns.status, 'approved'),
        eq(campaigns.isRunning, false)
      ))

    console.log(`[MIGRATION] Found ${campaignsToCheck.length} approved campaigns to check`)

    for (const campaign of campaignsToCheck) {
      result.processed++
      
      console.log(`\n[MIGRATION] Processing campaign: ${campaign.campaignId} - ${campaign.title}`)
      console.log(`[MIGRATION] Original start date: ${campaign.startDate.toISOString()}`)
      debugDateTimezone(campaign.startDate, 'Campaign start date (original)')

      // Check if campaign should be active based on Romania timezone
      const shouldBeActive = campaign.startDate <= nowInRomania

      if (shouldBeActive) {
        console.log(`[MIGRATION] Campaign ${campaign.campaignId} should be ACTIVE - activating now`)
        
        try {
          // Activate the campaign
          await database
            .update(campaigns)
            .set({
              status: 'active',
              isRunning: true,
              updatedAt: new Date()
            })
            .where(eq(campaigns.id, campaign.id))

          result.activated++
          result.activatedCampaigns.push({
            campaignId: campaign.campaignId,
            title: campaign.title,
            originalStartDate: campaign.startDate,
            wasAlreadyActive: false
          })

          console.log(`[MIGRATION] ✅ Successfully activated campaign: ${campaign.campaignId}`)
        } catch (error) {
          const errorMsg = `Failed to activate campaign ${campaign.campaignId}: ${error instanceof Error ? error.message : 'Unknown error'}`
          console.error(`[MIGRATION] ❌ ${errorMsg}`)
          result.errors.push(errorMsg)
        }
      } else {
        console.log(`[MIGRATION] Campaign ${campaign.campaignId} is not yet ready to start`)
        
        // Calculate days until start
        const daysUntilStart = Math.ceil((campaign.startDate.getTime() - nowInRomania.getTime()) / (1000 * 60 * 60 * 24))
        console.log(`[MIGRATION] Will start in ${daysUntilStart} days`)
      }
    }

    // Also check if there are already active campaigns that we should report
    const alreadyActiveCampaigns = await database
      .select({
        campaignId: campaigns.campaignId,
        title: campaigns.title,
        startDate: campaigns.startDate,
        isRunning: campaigns.isRunning
      })
      .from(campaigns)
      .where(and(
        eq(campaigns.status, 'active'),
        eq(campaigns.isRunning, true)
      ))

    console.log(`\n[MIGRATION] Found ${alreadyActiveCampaigns.length} campaigns already active`)
    for (const activeCampaign of alreadyActiveCampaigns) {
      result.activatedCampaigns.push({
        campaignId: activeCampaign.campaignId,
        title: activeCampaign.title,
        originalStartDate: activeCampaign.startDate,
        wasAlreadyActive: true
      })
    }

    result.success = result.errors.length === 0
    
    console.log(`\n[MIGRATION] Migration completed!`)
    console.log(`[MIGRATION] Processed: ${result.processed} campaigns`)
    console.log(`[MIGRATION] Activated: ${result.activated} campaigns`)
    console.log(`[MIGRATION] Errors: ${result.errors.length}`)
    
    if (result.errors.length > 0) {
      console.log(`[MIGRATION] Errors encountered:`)
      result.errors.forEach(error => console.log(`  - ${error}`))
    }

    return result

  } catch (error) {
    const errorMsg = `Migration failed with error: ${error instanceof Error ? error.message : 'Unknown error'}`
    console.error(`[MIGRATION] ❌ ${errorMsg}`)
    
    result.errors.push(errorMsg)
    result.success = false
    
    return result
  }
}