import type { Metadata } from 'next'
import { ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import clsx from 'clsx'
import { ChevronRight } from 'lucide-react'

import { applicationName } from '@/app-config'
import { ACTIVE_ATHLETES } from '@/util/athletes'
import { Button } from '@/components/ui/button'
import {
  PAUL_MIRCEA_STORY,
  REMUS_DAICU_STORY,
  BIANCA_BORDEIAU_STORY,
  ANDREI_DUNA_STORY,
  TUDOR_IONESCU_STORY,
  MAXIM_IACOB_STORY,
  ANDREEA_COSTACHE_STORY,
  ALEXIS_LUCA_STAN_STORY
} from '@/util/stories'

import { redirect } from 'next/navigation'
import { AchievementsTab, GeneralInfoTabs, MediaTab, StoryTab } from './components/general-info-tabs'
import { CampaignStoryContent } from './campaigns/components/campaign-story-content'
import { AchievementsTabContent } from './campaigns/components/achievements-tab-content'
import { MediaTabContent } from './campaigns/components/media-tab-content'
import { type Campaing, type Athlete, calculateCampaignDateNotExpired } from '@/util/campaign/campaign-utils'

const athleteStories = {
  'paul-mircea-popoaca': PAUL_MIRCEA_STORY,
  'remus-daicu-florin': REMUS_DAICU_STORY,
  'bianca-bordeianu': BIANCA_BORDEIAU_STORY,
  'duna-andrei': ANDREI_DUNA_STORY,
  'ionescu-tudor-stefan': TUDOR_IONESCU_STORY,
  'iacob-maxim': MAXIM_IACOB_STORY,
  'costache-andreea-elena': ANDREEA_COSTACHE_STORY,
  'alexis-luca-stan': ALEXIS_LUCA_STAN_STORY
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

export default async function AthletePage(props: { params: { id: string } }) {
  const athlete = getMockAthlete(props.params.id)

  if (!athlete) {
    redirect('/athletes')
  }

  const athleteStory = athleteStories[athlete.id as keyof typeof athleteStories]
  const runningCampaigns = athlete.campaigns.filter((campaign: Campaing) => campaign.isRunning)
  const isCampaignExpired = calculateCampaignDateNotExpired(athlete.campaigns[0])
  const hasUrgentCampaign = athlete.campaigns?.some((campaign) => campaign.isUrgent && campaign.isRunning)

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
            {hasUrgentCampaign && (
              <div className="absolute bottom-2 right-2 left-2 text-center font-bold bg-red-500 text-white px-2 py-1 rounded">
                Prioritar - nevoie de mănuși noi
              </div>
            )}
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

            {/* Quick access to active campaing (if exists) or to all campaings */}
            <div className="flex flex-col 2s:flex-row m:items-center">
              {runningCampaigns.length > 0 && !isCampaignExpired && (
                <Button className="w-[200px] bg-primaryOrange hover:bg-orange-700  text-white rounded-md text-center">
                  <Link
                    className="block w-full h-full"
                    href={`/athletes/${athlete.id}/campaigns/${runningCampaigns[0].id}`}
                  >
                    Susține campania activă
                  </Link>
                </Button>
              )}
              <Button variant="link" className={clsx('text-black hover:underline p-0 m-0 w-[200px]', {})}>
                <Link href={`/athletes/${props.params.id}/campaigns/`}>Vezi toate campaniile</Link>{' '}
                <ChevronRight className="inline h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <GeneralInfoTabs defaultTab="story">
        <StoryTab>
          <CampaignStoryContent athleteStory={athleteStory} />
        </StoryTab>
        <AchievementsTab>
          <AchievementsTabContent athleteId={athlete.id} />
        </AchievementsTab>
        <MediaTab>
          <MediaTabContent />
        </MediaTab>
      </GeneralInfoTabs>
    </div>
  )
}
