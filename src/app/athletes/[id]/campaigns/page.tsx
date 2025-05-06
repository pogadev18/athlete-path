import type { Metadata } from 'next'
import { ChevronLeft } from 'lucide-react'
import Link from 'next/link'

import { applicationName } from '@/app-config'
import { ACTIVE_ATHLETES } from '@/util/athletes'
import { Button } from '@/components/ui/button'

import { redirect } from 'next/navigation'
import { CampaignPreview } from '@/components/campaign-preview'
import { type Campaing, type Athlete, calculateCampaignDateNotExpired } from '@/util/campaign/campaign-utils'
import { at } from 'lodash'

const getMockedAthlete = (id: string): Athlete => {
  return ACTIVE_ATHLETES.find((athlete: Athlete) => athlete.id === id) as unknown as Athlete
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const athlete = getMockedAthlete(params.id)
  const campaigns = athlete.campaigns

  if (campaigns.length === 0) {
    return {
      title: 'Campanie inexistentă'
    }
  }

  return {
    title: `${applicationName} | Campanii ${athlete.name}`
  }
}

export default async function CampaignsPage(props: { params: { id: string } }) {
  const athlete = getMockedAthlete(props.params.id)

  if (!athlete) {
    redirect('/athletes')
  }

  return (
    <div className="container py-10 m:max-w-[1000px] m-auto">
      <Button
        variant="link"
        className="p-0 mb-5 text-primaryOrange rounded-lg hover:text-orange-700 transition-colors font-medium hover:no-underline"
      >
        <Link href={`/athletes/${athlete.id}`} className="flex items-center text-[16px]">
          <ChevronLeft />
          Înapoi la profilul principal
        </Link>
      </Button>

      <section>
        <h1 className="mb-5">Campanii {athlete.name}</h1>
        <p className="mb-10">
          Aici se pot vedea toate campaniile care au fost create de {athlete.name}. Indiferent dacă sunt active sau au
          fost finalizate, ele sunt importante pentru a înțelege parcursul acestui atlet și pentru a aprecia eforturile
          depuse în atingerea visului său. Fiecare campanie reprezintă o etapă în călătoria sa sportivă și contribuie la
          povestea sa unică.
        </p>
        <div className="grid grid-cols-1 2s:grid-cols-2 m:grid-cols-3 gap-4">
          {athlete.campaigns.length > 0 &&
            athlete.campaigns.map((campaign: Campaing) => {
              return <CampaignPreview isOnCamapaignsPage key={campaign.id} athlete={athlete} campaign={campaign} />
            })}
        </div>
        {athlete.campaigns.length === 0 && (
          <div className="mt-10 flex flex-col items-center justify-center w-full h-full">
            <h3>Nu există campanii disponibile</h3>
            <p className="mt-2">
              Momentan, nu există campanii disponibile pentru acest atlet. Te rugăm să revii mai târziu pentru a
              verifica actualizările.
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
