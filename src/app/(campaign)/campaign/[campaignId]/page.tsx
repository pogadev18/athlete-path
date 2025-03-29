import { redirect } from 'next/navigation'
import { HeroCampaign } from './components/hero-campaign'
import { CampaignTabs, StoryTab, AchievementsTab, MediaTab } from './components/campaign-tabs'
import { ACTIVE_ATHLETES } from '@/util/constants'
import { cachedCampaignProgress } from '@/components/campaign/actions'
import { Athlete } from '@/components/support-flow/steps/athletes-grid'
import { getCampaignState, calculateDaysRemaining } from '@/util/campaign/campaign-utils'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AchievementsTabContent } from './components/achievements-tab-content'

const getMockCampaignData = (campaignId: string) => {
  return ACTIVE_ATHLETES.find((athlete: Athlete) => athlete.campaign.id === campaignId) as unknown as Athlete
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
        className="p-0 mb-5 text-primary rounded-lg hover:text-orange-700 transition-colors font-medium hover:no-underline"
      >
        <Link href="/#athletes" className="flex items-center text-[16px]">
          <ChevronLeft />
          Înapoi
        </Link>
      </Button>
      <h1 className="text-4xl font-bold mb-6">Campanie {campaignAthlete.name}</h1>

      <HeroCampaign
        athlete={campaignAthlete}
        totalNeeded={totalNeeded}
        campaignProgressData={campaignProgressData}
        daysRemaining={daysRemaining}
      />

      {/* Tabs Navigation */}
      <CampaignTabs campaignId={campaign.id}>
        <StoryTab>
          <div className="space-y-6">
            <p>
              Suntem doi frați pasionați de tenis și ne dorim să ajungem la un nivel competitiv internațional. Fiecare
              turneu ITF reprezintă o oportunitate de a ne îmbunătăți jocul și de a acumula puncte valoroase pentru
              clasamentele internaționale.
            </p>
            <p>{dream}</p>
          </div>
        </StoryTab>
        <AchievementsTab>
          <AchievementsTabContent />
        </AchievementsTab>
        <MediaTab>
          <div>
            <h3 className="text-2xl mb-6">Media</h3>
            <p>Imagini și videoclipuri din activitatea noastră sportivă</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="relative h-64 rounded-lg overflow-hidden bg-gray-100">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-gray-500">Fotografie din competiție {item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </MediaTab>
      </CampaignTabs>
    </div>
  )
}
