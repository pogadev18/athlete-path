'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { 
  CalendarDays, 
  Target, 
  TrendingUp, 
  Eye, 
  Edit3, 
  Trash2,
  Send,
  Plus
} from 'lucide-react'
import { useServerAction } from 'zsa-react'
import { format } from 'date-fns'
import { ro } from 'date-fns/locale'
import { toast } from 'sonner'
import Link from 'next/link'
import { Campaign } from '@/db/schema'
import { 
  getAthleteCampaignsAction, 
  deleteCampaignAction, 
  submitCampaignForApprovalAction 
} from '../actions'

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
        return <Badge variant="default" className="bg-green-500">Activă</Badge>
      case 'completed':
        return <Badge variant="outline" className="bg-blue-500 text-white">Finalizată</Badge>
      case 'expired':
        return <Badge variant="outline">Expirată</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const filteredCampaigns = campaigns.filter(campaign => {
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
    draft: campaigns.filter(c => c.status === 'draft').length,
    pending: campaigns.filter(c => c.status === 'pending_approval').length,
    active: campaigns.filter(c => c.status === 'active').length,
    completed: campaigns.filter(c => c.status === 'completed').length
  }

  if (campaigns.length === 0) {
    return (
      <div className="text-center py-12">
        <Target className="h-16 w-16 mx-auto text-gray-400 mb-4" />
        <h3 className="text-lg font-semibold mb-2">Încă nu ai campaniile</h3>
        <p className="text-muted-foreground mb-6">
          Creează prima ta campanie de strângere de fonduri
        </p>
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
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Campaniile Mele</h2>
        <Button asChild>
          <Link href="/dashboard/athlete/campaigns/new">
            <Plus className="h-4 w-4 mr-2" />
            Campanie nouă
          </Link>
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">Toate ({campaignCounts.all})</TabsTrigger>
          <TabsTrigger value="draft">Draft ({campaignCounts.draft})</TabsTrigger>
          <TabsTrigger value="pending">În aprobare ({campaignCounts.pending})</TabsTrigger>
          <TabsTrigger value="active">Active ({campaignCounts.active})</TabsTrigger>
          <TabsTrigger value="completed">Finalizate ({campaignCounts.completed})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          {filteredCampaigns.map((campaign) => (
            <Card key={campaign.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {campaign.objective}
                      {getStatusBadge(campaign.status || 'draft')}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-4 mt-2">
                      <span className="flex items-center gap-1">
                        <CalendarDays className="h-4 w-4" />
                        {format(new Date(campaign.startDate), 'PPP', { locale: ro })} - {format(new Date(campaign.endDate), 'PPP', { locale: ro })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Target className="h-4 w-4" />
                        {(campaign.targetAmountCents / 100).toFixed(2)} EUR
                      </span>
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    {campaign.status === 'draft' && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => submitForApproval({ campaignId: campaign.campaignId })}
                        >
                          <Send className="h-4 w-4 mr-2" />
                          Trimite pentru aprobare
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          asChild
                        >
                          <Link href={`/dashboard/athlete/campaigns/${campaign.campaignId}/edit`}>
                            <Edit3 className="h-4 w-4 mr-2" />
                            Editează
                          </Link>
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteCampaign({ campaignId: campaign.campaignId })}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Șterge
                        </Button>
                      </>
                    )}
                    
                    {campaign.status === 'pending_approval' && (
                      <Button variant="outline" size="sm" disabled>
                        În curs de aprobare...
                      </Button>
                    )}
                    
                    {campaign.status === 'active' && (
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/athletes/${campaign.campaignId}`}>
                          <Eye className="h-4 w-4 mr-2" />
                          Vezi campania
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              
              {campaign.status === 'rejected' && campaign.rejectionReason && (
                <CardContent>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <p className="text-sm font-medium text-red-800">Motiv respingere:</p>
                    <p className="text-sm text-red-700">{campaign.rejectionReason}</p>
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