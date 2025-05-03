import type { Metadata } from 'next'
import { ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

import { applicationName } from '@/app-config'
import { ACTIVE_ATHLETES } from '@/util/constants'
import type { Athlete } from '@/components/support-flow/steps/athletes-grid'
import { Button } from '@/components/ui/button'
import { PAUL_MIRCEA_STORY } from '@/util/constants'

import { redirect } from 'next/navigation'
import { CampaignPreview } from '@/components/campaign-preview'
import { AchievementsTab, GeneralInfoTabs, MediaTab, StoryTab } from './components/general-info-tabs'
import { CampaignStoryContent } from './campaigns/components/campaign-story-content'
import { AchievementsTabContent } from './campaigns/components/achievements-tab-content'
import { MediaTabContent } from './campaigns/components/media-tab-content'

const athleteStories = {
  'paul-mircea-popoaca': PAUL_MIRCEA_STORY
}

const getMockAthlete = (id: string): Athlete => {
  return ACTIVE_ATHLETES.find((athlete: Athlete) => athlete.id === id) as unknown as Athlete
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const campaignAthlete = getMockAthlete(params.id)

  if (!campaignAthlete) {
    return {
      title: 'Campanie inexistentă'
    }
  }

  return {
    title: `${applicationName} | ${campaignAthlete.name}`,
    description: `Atlet ${campaignAthlete.name} - ${campaignAthlete.dream}`
  }
}

export default async function AthletesPage(props: { params: { id: string } }) {
  const athlete = getMockAthlete(props.params.id)

  if (!athlete) {
    redirect('/athletes')
  }

  const athleteStory = athleteStories[athlete.id as keyof typeof athleteStories]
  const runningCampaigns = athlete.campaign.filter((campaign) => campaign.isRunning)

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      <Button
        variant="link"
        className="p-0 mb-5 text-primaryOrange rounded-lg hover:text-orange-700 transition-colors font-medium hover:no-underline"
      >
        <Link href="/athletes" className="flex items-center text-[16px]">
          <ChevronLeft />
          Înapoi la atleți
        </Link>
      </Button>

      {/* Hero Section */}
      <div className="bg-white rounded-md shadow-md overflow-hidden mb-8">
        <div className="flex flex-col gap-5 m:gap-0 m:flex-row">
          {/* Image Container - Fixed height on mobile, responsive on larger screens */}
          <div className="relative w-full m:w-2/5 h-80 m:h-auto">
            <Image
              src={athlete.imageSrc}
              alt={athlete.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>

          {/* Athlete Info */}
          <div className="p-6 pt-0 m:w-3/5">
            <h1 className="">{athlete.name}</h1>
            <div className="flex flex-wrap gap-2 my-4">
              <span className="bg-primaryOrange px-3 py-1 rounded-full text-sm text-white">{athlete.age} ani</span>
              <span className="bg-primaryOrange px-3 py-1 rounded-full text-sm text-white">{athlete.sport}</span>
              {athlete.specialty && (
                <span className="bg-primaryOrange px-3 py-1 rounded-full text-sm text-white">{athlete.specialty}</span>
              )}
              <span className="bg-primaryOrange px-3 py-1 rounded-full text-sm text-white">Club: {athlete.club}</span>
            </div>

            <blockquote className="border-l-4 border-primaryOrange pl-4 mb-6">{athlete.dream}</blockquote>

            {/* Campaign Preview Card (if exists) */}
            {runningCampaigns.length > 0 &&
              runningCampaigns.map((campaing) => (
                <div>
                  <h3 className="mb-2">Campanie activă</h3>
                  <CampaignPreview {...athlete} />
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <GeneralInfoTabs defaultTab="story" campaignId={runningCampaigns[0]?.id}>
        <StoryTab>
          <CampaignStoryContent athleteStory={athleteStory} />
        </StoryTab>
        <AchievementsTab>
          <AchievementsTabContent />
        </AchievementsTab>
        <MediaTab>
          <MediaTabContent campaignId={runningCampaigns[0]?.id} />
        </MediaTab>
      </GeneralInfoTabs>
    </div>
  )
}
