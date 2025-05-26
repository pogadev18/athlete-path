import { redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { applicationName } from '@/app-config'

import { HeroCampaign } from '../components/hero-campaign'
import { ACTIVE_ATHLETES } from '@/util/athletes'
import { cachedCampaignProgress } from '@/components/campaign/actions'
import { getCampaignState, calculateDaysRemaining, Campaing } from '@/util/campaign/campaign-utils'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

import { CampaignCostsContent } from '../components/campaign-costs-content'

import { formatRomanianDate } from '@/lib/utils'

const getMockCampaignData = (campaignId: string) => {
  // Look through all athletes to find matching campaign
  for (const athlete of ACTIVE_ATHLETES) {
    // Find the specific running campaign with matching ID
    const matchingCampaign = athlete.campaigns.find((campaign) => campaign.id === campaignId) as Campaing

    // If found, return the campaign with athlete info
    if (matchingCampaign) {
      return {
        ...matchingCampaign,
        athleteName: athlete.name,
        athleteId: athlete.id,
        athleteSport: athlete.sport,
        athleteClub: athlete.club,
        athleteAge: athlete.age,
        athleteImageSrc: athlete.imageSrc,
        athleteImageAlt: athlete.imageAlt,
        dream: athlete.dream
      }
    }
  }

  // Return null if no matching campaign is found
  return null
}

export async function generateMetadata({ params }: { params: { campaignId: string } }): Promise<Metadata> {
  const campaign = getMockCampaignData(params.campaignId)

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
  const campaign = getMockCampaignData(props.params.campaignId)

  if (!campaign) {
    redirect('/athletes')
  }
  // Calculate total needed amount
  const totalNeeded = campaign.needs.reduce((sum, need) => sum + need.amount, 0)

  // Fetch campaign progress data
  const campaignProgressFromDB = await cachedCampaignProgress({
    campaignId: campaign.id,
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
      <h2 className="mb-2"> {campaign.objective}</h2>
      {campaign.tournaments && campaign.tournaments.length > 0 && (
        <ul className="my-4 list-disc pl-6 flex flex-col gap-2">
          {campaign.tournaments.map((tournament, index) => (
            <li key={index} className="">
              {tournament}
            </li>
          ))}
        </ul>
      )}

      <div className="mb-6 flex flex-col gap-2  p-4 text-gray-600 m:w-[400px] rounded-md shadow-md">
        <p>Campanie creată în data de {formattedStartDate}</p>
        <p>Se va finaliza în data de {formattedEndDate}</p>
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
