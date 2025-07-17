'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { CalendarDays, Target, TrendingUp, Eye, Edit3, Trash2, Send, Plus } from 'lucide-react'
import { useServerAction } from 'zsa-react'
import { format } from 'date-fns'
import { ro } from 'date-fns/locale'
import { toast } from 'sonner'
import Link from 'next/link'
import { Campaign } from '@/db/schema'
import { getAthleteCampaignsAction, deleteCampaignAction, submitCampaignForApprovalAction } from '../actions'

interface CampaignsListProps {
  initialCampaigns: Campaign[]
}

export function CampaignsList({ initialCampaigns }: CampaignsListProps) {
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns)
  const [activeTab, setActiveTab] = useState('all')

  const { execute: getCampaigns } = useServerAction(getAthleteCampaignsAction, {
    onSuccess: ({ data }) => setCampaigns(data)
  })

  const { execute: deleteCampaign } = useServerAction(deleteCampaignAction, {
    onSuccess: () => {
      toast.success('Campania a fost ștearsă cu succes')
      getCampaigns({})
    },
    onError: ({ err }) => toast.error(err.message)
  })

  const { execute: submitForApproval } = useServerAction(submitCampaignForApprovalAction, {
    onSuccess: () => {
      toast.success('Campania a fost trimisă pentru aprobare')
      getCampaigns({})
    },
    onError: ({ err }) => toast.error(err.message)
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'draft':
        return <Badge variant="secondary">Draft</Badge>
      case 'pending_approval':
        return <Badge variant="outline">În aprobare</Badge>
      case 'approved':
        return <Badge variant="default">Aprobată</Badge>
      case 'rejected':
        return <Badge variant="destructive">Respinsă</Badge>
      case 'active':
        return (
          <Badge variant="default" className="bg-green-500">
            Activă
          </Badge>
        )
      case 'completed':
        return (
          <Badge variant="outline" className="bg-blue-500 text-white">
            Finalizată
          </Badge>
        )
      case 'expired':
        return <Badge variant="outline">Expirată</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const filteredCampaigns = campaigns.filter((campaign) => {
    switch (activeTab) {
      case 'draft':
        return campaign.status === 'draft'
      case 'pending':
        return campaign.status === 'pending_approval'
      case 'active':
        return campaign.status === 'active'
      case 'completed':
        return campaign.status === 'completed'
      default:
        return true
    }
  })

  const campaignCounts = {
    all: campaigns.length,
    draft: campaigns.filter((c) => c.status === 'draft').length,
    pending: campaigns.filter((c) => c.status === 'pending_approval').length,
    active: campaigns.filter((c) => c.status === 'active').length,
    completed: campaigns.filter((c) => c.status === 'completed').length
  }

  if (campaigns.length === 0) {
    return (
      <div className="text-center py-12">
        <Target className="h-16 w-16 mx-auto text-gray-400 mb-4" />
        <h3 className="text-lg font-semibold mb-2">Încă nu ai campaniile</h3>
        <p className="text-muted-foreground mb-6">Creează prima ta campanie de strângere de fonduri</p>
        <Button asChild>
          <Link href="/dashboard/athlete/campaigns/new">
            <Plus className="h-4 w-4 mr-2" />
            Creează campanie
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-4 2s:space-y-6">
      <div className="flex justify-center m:justify-end items-center">
        <Button asChild className="w-full 2s:w-auto">
          <Link href="/dashboard/athlete/campaigns/new">
            <Plus className="h-4 w-4 mr-2" />
            <span className="text-sm 2s:text-base">Campanie nouă</span>
          </Link>
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-1 2s:grid-cols-2 m:grid-cols-3 l:grid-cols-5 gap-1">
          <TabsTrigger value="all" className="text-xs 2s:text-sm">Toate ({campaignCounts.all})</TabsTrigger>
          <TabsTrigger value="draft" className="text-xs 2s:text-sm">Draft ({campaignCounts.draft})</TabsTrigger>
          <TabsTrigger value="pending" className="text-xs 2s:text-sm">În aprobare ({campaignCounts.pending})</TabsTrigger>
          <TabsTrigger value="active" className="text-xs 2s:text-sm">Active ({campaignCounts.active})</TabsTrigger>
          <TabsTrigger value="completed" className="text-xs 2s:text-sm">Finalizate ({campaignCounts.completed})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-3 2s:space-y-4 mt-4 2s:mt-6">
          {filteredCampaigns.map((campaign) => (
            <Card key={campaign.id} className="overflow-hidden">
              <CardHeader className="p-4 2s:p-6">
                <div className="flex flex-col l:flex-row l:justify-between l:items-start gap-4">
                  <div className="flex-1">
                    <h3 className="flex flex-col 2s:flex-row 2s:items-center gap-2">
                      <span className="text-sm 2s:text-base">{campaign.objective}</span>
                      {getStatusBadge(campaign.status || 'draft')}
                    </h3>
                    <CardDescription className="flex flex-col 2s:flex-row 2s:items-center gap-2 2s:gap-4 mt-2">
                      <span className="flex items-center gap-1">
                        <CalendarDays className="h-4 w-4" />
                        <span className="text-xs 2s:text-sm">
                          {format(new Date(campaign.startDate), 'PPP', { locale: ro })} -{' '}
                          {format(new Date(campaign.endDate), 'PPP', { locale: ro })}
                        </span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Target className="h-4 w-4" />
                        <span className="text-xs 2s:text-sm">
                          {(campaign.targetAmountCents / 100).toFixed(2)} EUR
                        </span>
                      </span>
                    </CardDescription>
                  </div>
                  <div className="flex flex-col 2s:flex-row gap-2 2s:flex-wrap">
                    {campaign.status === 'draft' && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full 2s:w-auto justify-center 2s:justify-start"
                          onClick={() => submitForApproval({ campaignId: campaign.campaignId })}
                        >
                          <Send className="h-4 w-4 mr-2" />
                          <span className="text-xs 2s:text-sm">Trimite pentru aprobare</span>
                        </Button>
                        <Button variant="outline" size="sm" className="w-full 2s:w-auto justify-center 2s:justify-start" asChild>
                          <Link href={`/dashboard/athlete/campaigns/${campaign.campaignId}/edit`}>
                            <Edit3 className="h-4 w-4 mr-2" />
                            <span className="text-xs 2s:text-sm">Editează</span>
                          </Link>
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full 2s:w-auto justify-center 2s:justify-start"
                          onClick={() => deleteCampaign({ campaignId: campaign.campaignId })}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          <span className="text-xs 2s:text-sm">Șterge</span>
                        </Button>
                      </>
                    )}

                    {campaign.status === 'pending_approval' && (
                      <Button variant="outline" size="sm" className="w-full 2s:w-auto justify-center 2s:justify-start" disabled>
                        <span className="text-xs 2s:text-sm">În curs de aprobare...</span>
                      </Button>
                    )}

                    {campaign.status === 'active' && (
                      <Button variant="outline" size="sm" className="w-full 2s:w-auto justify-center 2s:justify-start" asChild>
                        <Link href={`/athletes/${campaign.campaignId}`}>
                          <Eye className="h-4 w-4 mr-2" />
                          <span className="text-xs 2s:text-sm">Vezi campania</span>
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>

              {campaign.status === 'rejected' && campaign.rejectionReason && (
                <CardContent className="p-4 2s:p-6 pt-0">
                  <div className="bg-red-50 p-3 2s:p-4 rounded-lg">
                    <p className="text-xs 2s:text-sm font-medium text-red-800">Motiv respingere:</p>
                    <p className="text-xs 2s:text-sm text-red-700 mt-1">{campaign.rejectionReason}</p>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
