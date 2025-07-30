'use client'

import { Alert } from '@/components/ui/alert'
import { Info } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { CampaignInfoComponent } from './campaign-info'

interface Campaign {
  id: number
  campaignId: string
  title: string | null
  objective: string
  status: string | null
  [key: string]: any
}

interface CampaignDetails {
  id: number
  campaignId: string
  title: string
  objective: string
  targetAmountCents: number
  startDate: Date
  endDate: Date
  status: string | null
  isRunning: boolean | null
  createdAt: Date
  completedAt: Date | null
  needs: Array<{
    id: number
    title: string
    amountCents: number
    orderIndex: number | null
    campaignId: number
    createdAt: Date
  }>
  stats: {
    totalAmountCents: unknown
    supporterCount: unknown
    averageAmountCents: unknown
  }
  [key: string]: any
}

interface CampaignSelectionProps {
  relevantCampaigns: Campaign[]
  selectedCampaignId: string | undefined
  campaignDetails: CampaignDetails | null
}

export function CampaignSelection({ relevantCampaigns, selectedCampaignId, campaignDetails }: CampaignSelectionProps) {
  const router = useRouter()

  const handleCampaignChange = (campaignId: string) => {
    router.push(`/dashboard/athlete/supporters?campaignId=${campaignId}`)
  }

  if (relevantCampaigns.length === 0) {
    return (
      <Alert>
        <Info className="h-4 w-4" />
        <div>
          <p>Nu ai campanii active, expirate sau finalizate momentan.</p>
          <p className="text-sm text-muted-foreground mt-1">
            Informațiile despre campaniile tale vor apărea aici după ce vor fi activate.
          </p>
        </div>
      </Alert>
    )
  }

  return (
    <>
      {relevantCampaigns.length > 1 && (
        <div className="mb-4">
          <label className="text-sm font-medium">Selectează campania:</label>
          <select
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
            value={selectedCampaignId || ''}
            onChange={(e) => handleCampaignChange(e.target.value)}
          >
            {relevantCampaigns.map((campaign) => (
              <option key={campaign.campaignId} value={campaign.campaignId}>
                {campaign.title || campaign.objective} -{' '}
                {campaign.status === 'active' ? 'Activă' : campaign.status === 'completed' ? 'Finalizată' : 'Expirată'}
              </option>
            ))}
          </select>
        </div>
      )}
      {campaignDetails && <CampaignInfoComponent campaign={campaignDetails} />}
    </>
  )
}
