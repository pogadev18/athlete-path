import type { Metadata } from 'next'
import { ChevronLeft, Clock } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import clsx from 'clsx'
import { ChevronRight } from 'lucide-react'

import { applicationName } from '@/app-config'
import { getAthleteById } from '@/data-access/athletes'
import { Button } from '@/components/ui/button'
import { redirect } from 'next/navigation'
import { AchievementsTab, GeneralInfoTabs, MediaTab, StoryTab } from './components/general-info-tabs'
import { AthleteStory } from './components/athlete-story'
import { AthleteAchievements } from './components/athlete-achievements'
import { InstagramFeed } from '@/components/instagram/instagram-feed'
import { getPublicAthleteCampaignsUseCase } from '@/use-cases/campaigns'
import { getUpcomingCampaignsByAthleteId } from '@/data-access/campaigns'
import { formatCampaignTimeMessage } from '@/util/campaign/campaign-utils'
import { CampaignMediaCarousel } from './campaigns/components/campaign-media-carousel'

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const athleteId = parseInt(params.id, 10)

  if (isNaN(athleteId)) {
    return {
      title: 'Atlet inexistent'
    }
  }

  const athlete = await getAthleteById(athleteId)

  if (!athlete) {
    return {
      title: 'Atlet inexistent'
    }
  }

  return {
    title: `${applicationName} | ${athlete.fullName || 'Atlet'}`,
    description: `Atlet ${athlete.fullName} - ${athlete.sport}`
  }
}

export default async function AthletePage(props: { params: { id: string } }) {
  const athleteId = parseInt(props.params.id, 10)

  if (isNaN(athleteId)) {
    redirect('/athletes')
  }

  const athlete = await getAthleteById(athleteId)

  if (!athlete) {
    redirect('/athletes')
  }

  // Get active campaigns for this athlete (only 1 can be active)
  const activeCampaigns = await getPublicAthleteCampaignsUseCase(athleteId)

  // Get upcoming campaigns if no active campaigns
  const upcomingCampaigns = activeCampaigns.length === 0 ? await getUpcomingCampaignsByAthleteId(athleteId) : []

  // Calculate countdown for upcoming campaigns
  const countdownInfo =
    upcomingCampaigns.length > 0 ? formatCampaignTimeMessage(upcomingCampaigns[0].startDate, 'start') : null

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

      {/* Top Section */}
      <h1 className="">{athlete.fullName || 'Atlet'}</h1>
      <div className="flex flex-wrap gap-2 my-4">
        {athlete.dateOfBirth && (
          <span className="bg-primaryOrange px-3 py-1 rounded-full text-sm text-white">
            {new Date().getFullYear() - new Date(athlete.dateOfBirth).getFullYear()} ani
          </span>
        )}
        {athlete.sport && (
          <span className="bg-primaryOrange px-3 py-1 rounded-full text-sm text-white">{athlete.sport}</span>
        )}
        {athlete.city && (
          <span className="bg-primaryOrange px-3 py-1 rounded-full text-sm text-white">{athlete.city}</span>
        )}
        {athlete.clubAffiliation && (
          <span className="bg-primaryOrange px-3 py-1 rounded-full text-sm text-white">
            Club: {athlete.clubAffiliation}
          </span>
        )}
      </div>

      {/* Quick brief about campaigns */}
      <div className="my-5">
        <div className="flex flex-col 2s:flex-row items-start 2s:items-center gap-4">
          {activeCampaigns.length > 0 && (
            <Button variant="default" className={clsx('', {})}>
              <Link href={`/athletes/${props.params.id}/campaigns/${activeCampaigns[0].campaignId}`}>
                Susține-i campania activă
              </Link>
              <ChevronRight className="inline h-4 w-4" />
            </Button>
          )}
          {!activeCampaigns.length && upcomingCampaigns.length > 0 && (
            <Button variant="outline" className={clsx('text-blue-700 border-blue-200 hover:bg-blue-50', {})}>
              <Link href={`/athletes/${props.params.id}/campaigns/${upcomingCampaigns[0].campaignId}`}>
                <div className="flex items-center">
                  <Clock className="inline h-4 w-4 mr-2" />
                  <div className="flex flex-col items-start">
                    <span>Vezi campania viitoare</span>
                    {countdownInfo && (
                      <span className="text-xs opacity-80">
                        {countdownInfo.formattedMessage}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
              <ChevronRight className="inline h-4 w-4 ml-2" />
            </Button>
          )}
          <Button variant="outline" className={clsx('text-black p-2 m-0', {})}>
            <Link href={`/athletes/${props.params.id}/campaigns/`}>Vezi toate campaniile</Link>
            <ChevronRight className="inline h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Media Carousel */}
      <CampaignMediaCarousel media={athlete.media} athleteId={athlete.id} athleteName={athlete.fullName || ''} />

      {/* Instagram Feed */}
      {athlete.instagramHandle && <InstagramFeed instagramHandle={athlete.instagramHandle} className="mt-8 mb-6" />}

      {/* Tabs Navigation */}
      <GeneralInfoTabs defaultTab="story">
        <StoryTab>
          <AthleteStory storyAnswers={athlete.story} />
        </StoryTab>
        <AchievementsTab>
          <AthleteAchievements achievements={athlete.achievements} />
        </AchievementsTab>
      </GeneralInfoTabs>
    </div>
  )
}
