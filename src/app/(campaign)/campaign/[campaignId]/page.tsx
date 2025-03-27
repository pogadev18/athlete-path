import { redirect } from 'next/navigation'
import { HeroCampaign } from './components/hero-campaign'
// import { CampaignTabs, StoryTab, ObjectivesTab, ResourcesTab, SupportersTab } from './components/campaign-tabs'
import { ACTIVE_ATHLETES } from '@/util/constants'
import { cachedCampaignProgress } from '@/components/campaign/actions'
import { Athlete } from '@/components/support-flow/steps/athletes-grid'
import { getCampaignState, calculateDaysRemaining } from '@/util/campaign/campaign-utils'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

const getMockCampaignData = (campaignId: string) => {
  return ACTIVE_ATHLETES.find((athlete: Athlete) => athlete.campaign.id === campaignId) as unknown as Athlete
}

export default async function CampaignPage(props: { params: { campaignId: string } }) {
  const campaignAthlete = getMockCampaignData(props.params.campaignId)

  if (!campaignAthlete) {
    redirect('/')
  }

  const { campaign } = campaignAthlete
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

      {/* Additional campaign content can go here */}
      {/* Tabs Navigation */}
      {/* <CampaignTabs campaignId={campaignData.id}> */}
      {/* <StoryTab>
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Povestea noastră</h2>
            <div className="prose max-w-none">
              <p>{campaignData.story}</p>
              <p>
                Suntem doi frați pasionați de tenis și ne dorim să ajungem la un nivel competitiv internațional. Fiecare
                turneu ITF reprezintă o oportunitate de a ne îmbunătăți jocul și de a acumula puncte valoroase pentru
                clasamentele internaționale.
              </p>
              <p>{campaignData.quote}</p>
            </div>
          </div>
        </StoryTab> */}

      {/* <ObjectivesTab>
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Obiectivele noastre</h2>
            <div className="space-y-6">
              {campaignData.objectives.map((objective, index) => (
                <div key={index} className="p-6 border rounded-lg">
                  <h3 className="text-xl font-semibold mb-2">{objective.title}</h3>
                  <p>{objective.description}</p>
                </div>
              ))}

              <h3 className="text-xl font-semibold mt-8">Buget necesar</h3>
              <div className="space-y-4">
                {campaignData.expenses.map((expense, index) => (
                  <div key={index} className="flex justify-between items-center border-b pb-2">
                    <span>{expense.name}</span>
                    <span className="font-semibold">{expense.amount}€</span>
                  </div>
                ))}
                <div className="flex justify-between items-center pt-2 font-bold">
                  <span>Total</span>
                  <span>{campaignData.targetAmount}€</span>
                </div>
              </div>
            </div>
          </div>
        </ObjectivesTab> */}

      {/* <ResourcesTab>
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Resurse</h2>
            <p>Imagini și videoclipuri din activitatea noastră sportivă</p>
            <div className="grid grid-cols-1 m:grid-cols-2 gap-4">
              {campaignData.resources.map((resource, index) => (
                <div key={index} className="relative h-64 rounded-lg overflow-hidden">
                  {resource.type === 'image' && (
                    <div className="relative w-full h-full">
                      <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
                        <p className="text-gray-500">Imagine: {resource.title}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </ResourcesTab> */}

      {/* <SupportersTab>
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Susținători</h2>
            {campaignData.supporters > 0 ? (
              <div className="grid grid-cols-1 m:grid-cols-3 gap-4">
                {/* Supporter cards would go here */}
      {/* <p>Lista susținătorilor</p>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-lg text-gray-500">Fii primul care ne susține!</p>
              </div>
            )}
          </div>
        </SupportersTab> */}
      {/* </CampaignTabs> */}
    </div>
  )
}
