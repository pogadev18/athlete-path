import { redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { applicationName } from '@/app-config'

import { HeroCampaign } from '../components/hero-campaign'
import { cachedCampaignProgress } from '@/components/campaign/actions'
import { calculateDaysRemaining } from '@/util/campaign/campaign-utils'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

import { CampaignCostsContent } from '../components/campaign-costs-content'
import { CampaignMediaCarousel } from '../components/campaign-media-carousel'
import { getCampaignWithDetails } from '@/data-access/campaigns'
import { getCampaignSupporters } from '@/data-access/campaign-payments'

import { formatRomanianDate } from '@/lib/utils'
import { getAthleteById } from '@/data-access/athletes'
import { DonationSidebar } from '../components/donation-sidebar'

const getCampaignData = async (campaignId: string) => {
  // First, check database campaigns
  const dbCampaign = await getCampaignWithDetails(campaignId)
  if (
    dbCampaign &&
    (dbCampaign.status === 'active' || dbCampaign.status === 'completed' || dbCampaign.status === 'expired')
  ) {
    // Get athlete information
    const athlete = await getAthleteById(dbCampaign.userId)

    // Get first photo for display if available
    const profilePhoto = athlete?.media.find((m) => m.type === 'photo')

    if (athlete) {
      return {
        ...dbCampaign,
        title: dbCampaign.title,
        athleteName: athlete.fullName || 'Unknown',
        athleteId: athlete.id.toString(),
        athleteSport: athlete.sport || 'Unknown',
        athleteClub: athlete.clubAffiliation || 'Unknown',
        athleteAge: athlete.dateOfBirth
          ? Math.floor(
              (Date.now() - new Date(athlete.dateOfBirth).getTime()) / (1000 * 60 * 60 * 24 * 365.25)
            ).toString()
          : 'Unknown',
        athleteImageSrc: `https://assets.athletepath.pro/users/${athlete.id}/media/photos/${profilePhoto?.mediaId}.${profilePhoto?.originalFilename?.split('.').pop()?.toLowerCase() || 'jpg'}`, // TODO: implement athlete images
        athleteImageAlt: athlete.fullName || 'Poza atlet',
        dream: 'Placeholder dream', // TODO: implement athlete dreams
        // Convert needs format for compatibility
        needs: dbCampaign.needs.map((need) => ({
          title: need.title,
          amount: need.amountCents / 100
        })),
        // Convert dates for compatibility
        createdAt: dbCampaign.createdAt.toISOString().split('T')[0],
        endDate: dbCampaign.endDate.toISOString().split('T')[0],
        // Add campaign status information
        status: dbCampaign.status,
        completedAt:
          dbCampaign.status === 'completed' || dbCampaign.status === 'expired'
            ? dbCampaign.updatedAt?.toISOString().split('T')[0]
            : undefined,
        updatedAt: dbCampaign.updatedAt?.toISOString().split('T')[0],
        // Add required fields for compatibility
        amountRaised: (Number(dbCampaign.stats.totalAmountCents) || 0) / 100,
        supporterCount: Number(dbCampaign.stats.supporterCount) || 0,
        id: dbCampaign.campaignId,
        isRunning: dbCampaign.isRunning || false,
        tournaments: undefined,
        // Include athlete media for the carousel
        athleteMedia: athlete.media || []
      }
    }
  }
}

export async function generateMetadata({ params }: { params: { campaignId: string } }): Promise<Metadata> {
  const campaign = await getCampaignData(params.campaignId)

  if (!campaign) {
    return {
      title: 'Campanie inexistentă'
    }
  }

  return {
    title: `${applicationName} | Campanie ${campaign.athleteName}`
  }
}

export default async function CampaignPage(props: { params: { campaignId: string } }) {
  const campaign = await getCampaignData(props.params.campaignId)

  if (!campaign) {
    redirect('/athletes')
  }
  // Calculate total needed amount
  const totalNeeded = campaign.needs.reduce((sum, need) => sum + need.amount, 0)

  // Fetch campaign progress data
  const campaignProgressFromDB = await cachedCampaignProgress({
    campaignId: props.params.campaignId,
    totalNeeded
  })

  const campaignProgressData = campaignProgressFromDB[0]

  // Calculate days remaining for this campaign
  const daysRemaining = calculateDaysRemaining(campaign)

  // Fetch recent supporters for the sidebar
  const supporters = await getCampaignSupporters(props.params.campaignId, 10)

  const formattedStartDate = formatRomanianDate(campaign.createdAt)
  const formattedEndDate = formatRomanianDate(campaign.endDate)

  return (
    <div className="container py-10 m:max-w-[1000px] mx-auto">
      <Button
        variant="link"
        className="p-0 mb-5 text-primaryOrange rounded-lg hover:text-orange-700 transition-colors font-medium hover:no-underline"
      >
        <Link href={`/athletes/${campaign.athleteId}`} className="flex items-center text-[16px]">
          <ChevronLeft />
          Înapoi
        </Link>
      </Button>

      {/* Campaign header info */}
      <div className="grid grid-cols-1 l:grid-cols-10 gap-5">
        <div className="title-media-and-objective l:col-span-6">
          <h2 className="mb-5">{campaign.title}</h2>

          {/* Athlete media carousel */}
          {campaign.athleteMedia && campaign.athleteMedia.length > 0 && (
            <CampaignMediaCarousel
              media={campaign.athleteMedia}
              athleteId={parseInt(campaign.athleteId)}
              athleteName={campaign.athleteName}
            />
          )}
          <hr className="mb-6 block" />
          <p className="mb-4">{campaign.objective}</p>
        </div>
        <div className="supporters-list l:col-span-4">
          <DonationSidebar
            campaign={campaign}
            totalNeeded={totalNeeded}
            campaignProgressData={campaignProgressData}
            daysRemaining={daysRemaining}
            supporters={supporters}
          />
        </div>
      </div>

      <HeroCampaign
        campaign={campaign} // athlete and campaing info in the same object
        totalNeeded={totalNeeded}
        campaignProgressData={campaignProgressData}
        daysRemaining={daysRemaining}
      />

      <div className="mt-10">
        <CampaignCostsContent needs={campaign.needs} objective={campaign.objective} />
      </div>

      <div className="mb-6 flex flex-col gap-2 p-4 rounded-md shadow-md">
        <p>Campanie creată în data de {formattedStartDate}</p>
        <p>Se va finaliza în data de {formattedEndDate}</p>
      </div>
    </div>
  )
}
