import { redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { applicationName } from '@/app-config'

import { HeroCampaign } from './components/hero-campaign'
import { CampaignTabs, StoryTab, AchievementsTab, MediaTab, CostsTab } from './components/campaign-tabs'
import { ACTIVE_ATHLETES } from '@/util/constants'
import { cachedCampaignProgress } from '@/components/campaign/actions'
import { Athlete } from '@/components/support-flow/steps/athletes-grid'
import { getCampaignState, calculateDaysRemaining } from '@/util/campaign/campaign-utils'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AchievementsTabContent } from './components/achievements-tab-content'
import { MediaTabContent } from './components/media-tab-content'
import { CampaignCostsContent } from './components/campaign-costs-content'
import { CampaignStoryContent } from './components/campaign-story-content'

const getMockCampaignData = (campaignId: string) => {
  return ACTIVE_ATHLETES.find((athlete: Athlete) => athlete.campaign.id === campaignId) as unknown as Athlete
}

export async function generateMetadata({ params }: { params: { campaignId: string } }): Promise<Metadata> {
  const campaignAthlete = getMockCampaignData(params.campaignId)

  if (!campaignAthlete) {
    return {
      title: 'Campanie inexistentă'
    }
  }

  return {
    title: `${applicationName} | Campanie ${campaignAthlete.name}`,
    description: `Campania ${campaignAthlete.name} - ${campaignAthlete.dream}`
  }
}

export default async function CampaignPage(props: { params: { campaignId: string } }) {
  const campaignAthlete = getMockCampaignData(props.params.campaignId)

  if (!campaignAthlete) {
    redirect('/')
  }

  const { campaign, dream } = campaignAthlete
  // Calculate total needed amount
  const totalNeeded = campaign.needs.reduce((sum, need) => sum + need.amount, 0)

  // Fetch campaign progress data
  const campaignProgressFromDB = await cachedCampaignProgress({
    campaignId: campaign.id,
    totalNeeded
  })

  const campaignProgressData = campaignProgressFromDB[0]

  // Calculate days remaining for this campaign
  const daysRemaining = calculateDaysRemaining(campaignAthlete.campaign)

  // Determine if campaign should be shown based on its state
  const campaignState = getCampaignState(campaignProgressData, daysRemaining)

  // If campaign is marked as not running and it's not a completed campaign, redirect
  if (campaign.isRunning === false && !campaignState.isCompleted) {
    redirect('/')
  }

  return (
    <div className="container py-10 m:py-16 m:max-w-[1000px] mx-auto">
      <Button
        variant="link"
        className="p-0 mb-5 text-primaryOrange rounded-lg hover:text-orange-700 transition-colors font-medium hover:no-underline"
      >
        <Link href="/#athletes" className="flex items-center text-[16px]">
          <ChevronLeft />
          Înapoi
        </Link>
      </Button>
      <h1 className="mb-6">Campanie {campaignAthlete.name}</h1>

      <HeroCampaign
        athlete={campaignAthlete}
        totalNeeded={totalNeeded}
        campaignProgressData={campaignProgressData}
        daysRemaining={daysRemaining}
      />

      {/* Tabs Navigation */}
      <CampaignTabs campaignId={campaign.id}>
        <StoryTab>
          <CampaignStoryContent />
        </StoryTab>
        <AchievementsTab>
          <AchievementsTabContent />
        </AchievementsTab>
        <CostsTab>
          <CampaignCostsContent needs={campaign.needs} objective={campaign.objective} />
        </CostsTab>
        <MediaTab>
          <MediaTabContent campaignId={campaign.id} />
        </MediaTab>
      </CampaignTabs>
    </div>
  )
}
