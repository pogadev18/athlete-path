import type { Metadata } from 'next'
import { ChevronLeft } from 'lucide-react'
import Link from 'next/link'

import { applicationName } from '@/app-config'
import { Button } from '@/components/ui/button'
import { redirect } from 'next/navigation'
import { CampaignPreview } from '@/components/campaign-preview'
import { getAthleteById } from '@/data-access/athletes'
import { getAllPublicAthleteCampaignsUseCase } from '@/use-cases/campaigns'
import { getCampaignWithDetails } from '@/data-access/campaigns'
import type { Campaing, Athlete } from '@/util/campaign/campaign-utils'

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
    title: `${applicationName} | Campanii ${athlete.fullName || 'Atlet'}`
  }
}

export default async function CampaignsPage(props: { params: { id: string } }) {
  const athleteId = parseInt(props.params.id, 10)

  if (isNaN(athleteId)) {
    redirect('/athletes')
  }

  const athlete = await getAthleteById(athleteId)

  if (!athlete) {
    redirect('/athletes')
  }

  // Get all public campaigns from database (active, completed, expired)
  const campaigns = await getAllPublicAthleteCampaignsUseCase(athleteId)

  console.log('campaigns', campaigns)

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      <Button
        variant="link"
        className="p-0 mb-5 text-primaryOrange rounded-lg hover:text-orange-700 transition-colors font-medium hover:no-underline"
      >
        <Link href={`/athletes/${athleteId}`} className="flex items-center text-[16px]">
          <ChevronLeft />
          Înapoi la profilul principal
        </Link>
      </Button>

      <section>
        <h1 className="mb-5">Campanii {athlete.fullName}</h1>
        <p className="mb-10">
          Aici se pot vedea toate campaniile care au fost create de {athlete.fullName}. Indiferent dacă sunt active sau
          au fost finalizate, ele sunt importante pentru a înțelege parcursul acestui atlet și pentru a aprecia
          eforturile depuse în atingerea visului său. Fiecare campanie reprezintă o etapă în călătoria sa sportivă și
          contribuie la povestea sa unică.
        </p>
        <div className="grid grid-cols-1 2s:grid-cols-2 m:grid-cols-3 gap-4">
          {campaigns.length > 0 &&
            (await Promise.all(
              campaigns.map(async (campaign) => {
                // Get full campaign details including needs
                const fullCampaign = await getCampaignWithDetails(campaign.campaignId)
                if (!fullCampaign) return null

                // Transform database campaign to match CampaignPreview props
                const campaignData: Campaing = {
                  id: campaign.campaignId,
                  createdAt: campaign.createdAt.toISOString(),
                  endDate: campaign.endDate.toISOString(),
                  objective: campaign.objective,
                  title: campaign.title,
                  amountRaised: Number(campaign.stats?.totalAmountCents || 0) / 100,
                  isRunning: campaign.isRunning || false,
                  status: campaign.status as 'active' | 'completed' | 'expired',
                  updatedAt: campaign.updatedAt?.toISOString(),
                  needs: fullCampaign.needs.map((need) => ({
                    title: need.title,
                    amount: need.amountCents / 100
                  }))
                }

                const athleteData: Athlete = {
                  id: athleteId.toString(),
                  name: athlete.fullName || 'Atlet',
                  imageSrc: '',
                  imageAlt: `${athlete.fullName} photo`,
                  age: athlete.dateOfBirth
                    ? String(new Date().getFullYear() - new Date(athlete.dateOfBirth).getFullYear())
                    : '0',
                  sport: athlete.sport || '',
                  dream: '',
                  buttonText: 'Vezi detalii',
                  campaigns: [campaignData]
                }

                return (
                  <CampaignPreview isOnCamapaignsPage key={campaign.id} athlete={athleteData} campaign={campaignData} />
                )
              })
            ))}
        </div>
        {campaigns.length === 0 && (
          <div className="mt-10 flex flex-col items-center justify-center w-full h-full">
            <h3>Nu există campanii disponibile</h3>
            <p className="mt-2">
              Momentan, nu există campanii active pentru acest atlet. Te rugăm să revii mai târziu pentru a verifica
              actualizările.
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
