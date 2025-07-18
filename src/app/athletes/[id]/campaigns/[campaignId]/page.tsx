import { redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { applicationName } from '@/app-config'
import Image from 'next/image'

import { HeroCampaign } from '../components/hero-campaign'
import { cachedCampaignProgress } from '@/components/campaign/actions'
import { calculateDaysRemaining } from '@/util/campaign/campaign-utils'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

import { CampaignCostsContent } from '../components/campaign-costs-content'
import { getCampaignWithDetails } from '@/data-access/campaigns'

import { formatRomanianDate } from '@/lib/utils'
import { getAthleteById } from '@/data-access/athletes'

const getCampaignData = async (campaignId: string) => {
  // First, check database campaigns
  const dbCampaign = await getCampaignWithDetails(campaignId)
  if (dbCampaign && dbCampaign.status === 'active' && dbCampaign.isRunning) {
    // Get athlete information
    const athlete = await getAthleteById(dbCampaign.userId)

    // Get first photo for display if available
    const profilePhoto = athlete?.media.find((m) => m.type === 'photo')

    if (athlete) {
      return {
        ...dbCampaign,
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
        // Add required fields for compatibility
        amountRaised: (Number(dbCampaign.stats.totalAmountCents) || 0) / 100,
        id: dbCampaign.campaignId,
        isRunning: dbCampaign.isRunning || false,
        tournaments: undefined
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

      {/* Athlete photo and campaign header section */}
      <div className="mb-8 flex flex-col m:flex-row gap-6 items-start">
        {/* Athlete photo */}
        <div className="relative w-full m:w-[320px] h-48 m:h-[320px] rounded-md overflow-hidden shadow-lg flex-shrink-0">
          <Image src={campaign.athleteImageSrc} alt={campaign.athleteImageAlt} fill className="object-cover" priority />
        </div>

        {/* Campaign header info */}
        <div className="flex-1">
          <h2 className="text-2xl m:text-3xl font-bold mb-3">{campaign.objective}</h2>
          <div className="flex flex-wrap gap-4 text-gray-600 mb-4">
            <p className="font-medium">{campaign.athleteName}</p>
            <p>{campaign.athleteSport}</p>
            <p>{campaign.athleteAge} ani</p>
            <p>{campaign.athleteClub}</p>
          </div>
          <div className="mb-6 flex flex-col gap-2 p-4 text-gray-600 m:w-[400px] rounded-md shadow-md">
            <p>Campanie creată în data de {formattedStartDate}</p>
            <p>Se va finaliza în data de {formattedEndDate}</p>
          </div>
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
    </div>
  )
}
