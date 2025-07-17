import type { Metadata } from 'next'
import { ChevronLeft } from 'lucide-react'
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
import { AthleteMediaGallery } from './components/athlete-media-gallery'
import { AthleteAchievements } from './components/athlete-achievements'
import { getPublicAthleteCampaignsUseCase } from '@/use-cases/campaigns'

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

  // Get active campaigns for this athlete
  const activeCampaigns = await getPublicAthleteCampaignsUseCase(athleteId)

  // Get first photo for display if available
  const profilePhoto = athlete.media.find((m) => m.type === 'photo')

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
          <div className="relative w-full m:w-2/5 h-80 m:h-[400px]">
            {profilePhoto ? (
              <Image
                src={`https://assets.athletepath.pro/users/${athlete.id}/media/photos/${profilePhoto.mediaId}.${profilePhoto.originalFilename?.split('.').pop()?.toLowerCase() || 'jpg'}`}
                alt={`${athlete.fullName} photo`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400 text-6xl font-bold">
                  {athlete.fullName?.charAt(0).toUpperCase() || 'A'}
                </span>
              </div>
            )}
          </div>

          {/* Athlete Info */}
          <div className="p-6 pt-0 m:w-3/5">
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

            {/* Quick access to campaigns */}
            <div className="flex flex-col 2s:flex-row m:items-center">
              {activeCampaigns.length > 0 && (
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium mb-3">
                  {activeCampaigns.length} {activeCampaigns.length === 1 ? 'campanie activă' : 'campanii active'}
                </div>
              )}
              <Button variant="link" className={clsx('text-black hover:underline p-0 m-0 w-[200px]', {})}>
                <Link href={`/athletes/${props.params.id}/campaigns/`}>Vezi campaniile</Link>{' '}
                <ChevronRight className="inline h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <GeneralInfoTabs defaultTab="story">
        <StoryTab>
          <AthleteStory storyAnswers={athlete.story} />
        </StoryTab>
        <AchievementsTab>
          <AthleteAchievements achievements={athlete.achievements} />
        </AchievementsTab>
        <MediaTab>
          <AthleteMediaGallery media={athlete.media} athleteId={athlete.id} />
        </MediaTab>
      </GeneralInfoTabs>
    </div>
  )
}
