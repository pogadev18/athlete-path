'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import { ChevronDown, ChevronUp, Users, Target } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { ro } from 'date-fns/locale'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import type { CampaignSupporterData } from '@/lib/data/supporters'

interface CampaignSupportersListProps {
  campaigns: Array<CampaignSupporterData & { status: string | null }>
}

export const CampaignSupportersList: React.FC<CampaignSupportersListProps> = ({ campaigns }) => {
  const [expandedCampaigns, setExpandedCampaigns] = useState<Set<string>>(new Set())

  const toggleCampaign = (campaignId: string) => {
    const newExpanded = new Set(expandedCampaigns)
    if (newExpanded.has(campaignId)) {
      newExpanded.delete(campaignId)
    } else {
      newExpanded.add(campaignId)
    }
    setExpandedCampaigns(newExpanded)
  }

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('ro-RO', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(cents / 100)
  }

  const getStatusBadge = (status: string | null) => {
    const statusConfig = {
      active: { label: 'Activă', variant: 'default' as const },
      completed: { label: 'Finalizată', variant: 'secondary' as const },
      expired: { label: 'Expirată', variant: 'outline' as const },
      draft: { label: 'Ciornă', variant: 'outline' as const },
      pending_approval: { label: 'În așteptare', variant: 'outline' as const },
      approved: { label: 'Aprobată', variant: 'default' as const },
      rejected: { label: 'Respinsă', variant: 'destructive' as const }
    }

    const config = status ? statusConfig[status as keyof typeof statusConfig] : null
    if (!config) return null

    return <Badge variant={config.variant}>{config.label}</Badge>
  }

  if (campaigns.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <Target className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="mb-2">Nu ai campanii încă</h3>
          <p className="text-sm text-muted-foreground">
            Creează prima ta campanie pentru a începe să primești susținere
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {campaigns.map((campaign) => (
        <Card key={campaign.campaignId}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <CardTitle className="text-lg">{campaign.campaignTitle}</CardTitle>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {campaign.uniqueSupporters} susținători
                  </span>
                  <span>{campaign.totalDonations} donații</span>
                  {getStatusBadge(campaign.status)}
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">
                  {formatCurrency(campaign.totalRaisedCents)}
                </div>
                <div className="text-sm text-muted-foreground">
                  din {formatCurrency(campaign.targetAmountCents)}
                </div>
              </div>
            </div>
            <Progress value={campaign.percentageReached} className="mt-4" />
          </CardHeader>
          
          {campaign.donations.length > 0 && (
            <Collapsible>
              <CollapsibleTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-between"
                  onClick={() => toggleCampaign(campaign.campaignId)}
                >
                  Vezi donațiile ({campaign.donations.length})
                  {expandedCampaigns.has(campaign.campaignId) ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <CardContent className="pt-0">
                  <div className="divide-y">
                    {campaign.donations.map((donation) => (
                      <div key={donation.id} className="py-3 flex items-start justify-between">
                        <div className="space-y-1">
                          <div className="font-medium">
                            {donation.isAnonymous ? 'Susținător Anonim' : donation.donorDisplayName || 'Susținător'}
                          </div>
                          {donation.supportMessage && (
                            <p className="text-sm text-muted-foreground italic">
                              "{donation.supportMessage}"
                            </p>
                          )}
                          <div className="text-xs text-muted-foreground">
                            {formatDistanceToNow(new Date(donation.paidAt), {
                              addSuffix: true,
                              locale: ro
                            })}
                          </div>
                        </div>
                        <div className="font-semibold">
                          {formatCurrency(donation.amountCents)}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          )}
        </Card>
      ))}
    </div>
  )
}