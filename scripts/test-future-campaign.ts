import { database } from '@/db'
import { campaigns } from '@/db/schema'
import { eq } from 'drizzle-orm'

/**
 * Script to temporarily modify campaign dates for testing
 * Usage: npx tsx scripts/test-future-campaign.ts
 */

async function testFutureCampaign() {
  const campaignId = process.argv[2]
  
  if (!campaignId) {
    console.error('Please provide a campaign ID as argument')
    console.log('Usage: npx tsx scripts/test-future-campaign.ts <campaignId>')
    process.exit(1)
  }

  try {
    // Get current campaign
    const [campaign] = await database
      .select()
      .from(campaigns)
      .where(eq(campaigns.campaignId, campaignId))
      .limit(1)

    if (!campaign) {
      console.error('Campaign not found:', campaignId)
      process.exit(1)
    }

    console.log('Current campaign status:', {
      campaignId: campaign.campaignId,
      status: campaign.status,
      isRunning: campaign.isRunning,
      startDate: campaign.startDate,
      endDate: campaign.endDate
    })

    // Update start date to yesterday for testing
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)

    console.log('Updating start date to:', yesterday)

    await database
      .update(campaigns)
      .set({
        startDate: yesterday,
        updatedAt: new Date()
      })
      .where(eq(campaigns.campaignId, campaignId))

    console.log('✅ Campaign start date updated. Now run the cron job to activate it.')
    console.log('You can run: ./test-campaign-activation.sh')
    
  } catch (error) {
    console.error('Error:', error)
    process.exit(1)
  }
}

// Run the script
testFutureCampaign()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Unhandled error:', error)
    process.exit(1)
  })