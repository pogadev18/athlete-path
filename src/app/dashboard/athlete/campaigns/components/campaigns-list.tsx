'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { CalendarDays, Target, Eye, Edit3, Trash2, Send, Plus, Clock, Share2 } from 'lucide-react'
import { useServerAction } from 'zsa-react'
import { format } from 'date-fns'
import { ro } from 'date-fns/locale'
import Link from 'next/link'
import { Campaign } from '@/db/schema'
import { getAthleteCampaignsAction, deleteCampaignAction, submitCampaignForApprovalAction } from '../actions'
import { useToast } from '@/components/ui/use-toast'
import { SocialMediaCampaignCard } from '@/components/social-media-campaign-card'

interface CampaignsListProps {
  initialCampaigns: Campaign[]
}

export function CampaignsList({ initialCampaigns }: CampaignsListProps) {
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns)
  const [activeTab, setActiveTab] = useState('all')
  const [socialCardOpen, setSocialCardOpen] = useState(false)
  const [selectedCampaignId, setSelectedCampaignId] = useState('')
  const { toast } = useToast()

  const { execute: getCampaigns } = useServerAction(getAthleteCampaignsAction, {
    onSuccess: ({ data }) => setCampaigns(data)
  })

  const { execute: deleteCampaign } = useServerAction(deleteCampaignAction, {
    onSuccess: () => {
      toast({
        description: 'Campania a fost ștearsă cu succes'
      })
      getCampaigns({})
    },
    onError: ({ err }) => {
      // Handle specific error messages with user-friendly text
      if (err.message.includes('Only draft and rejected campaigns can be deleted')) {
        toast({
          description:
            'Doar campaniile draft și respinse pot fi șterse. Campaniile aprobate, active sau finalizate nu pot fi șterse.',
          variant: 'destructive'
        })
      } else {
        toast({
          description: 'A apărut o eroare la ștergerea campaniei',
          variant: 'destructive'
        })
      }
    }
  })

  const handleDeleteCampaign = (campaign: Campaign) => {
    deleteCampaign({ campaignId: campaign.campaignId })
  }

  const handleOpenSocialCard = (campaignId: string) => {
    setSelectedCampaignId(campaignId)
    setSocialCardOpen(true)
  }

  const { execute: submitForApproval } = useServerAction(submitCampaignForApprovalAction, {
    onSuccess: () => {
      toast({ description: 'Campania a fost trimisă pentru aprobare' })
      getCampaigns({})
    },
    onError: ({ err }) => {
      // Handle multiline validation errors
      const errorMessage = err.message || 'A apărut o eroare'
      toast({
        description: errorMessage,
        variant: 'destructive',
        duration: 10000
      })
    }
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'draft':
        return (
          <Badge className="text-sm" variant="secondary">
            Draft
          </Badge>
        )
      case 'pending_approval':
        return (
          <Badge className="text-sm" variant="outline">
            În aprobare
          </Badge>
        )
      case 'approved':
        return (
          <Badge className="text-sm" variant="default">
            Aprobată
          </Badge>
        )
      case 'rejected':
        return (
          <Badge className="text-sm" variant="destructive">
            Respinsă
          </Badge>
        )
      case 'active':
        return (
          <Badge variant="default" className="bg-green-500 text-sm">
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
        <h3 className="mb-2">Încă nu ai campanii</h3>
        <p className=" mb-6">Creează prima ta campanie de strângere de fonduri</p>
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

      {/* Show reminder if athlete has multiple draft campaigns */}
      {campaignCounts.draft > 1 && (
        <div className="bg-orange-50 border border-primaryOrange rounded-lg p-4">
          <p className="text-sm">
            <strong>Reminder</strong>: Ai <strong>{campaignCounts.draft}</strong> campanii salvate ca draft. Reține că
            poți trimite spre aprobare o singură campanie odată, iar doar una poate fi activă în același timp. Îți
            recomandăm să finalizezi și să trimiți spre aprobare campania pe care intenționezi să o lansezi prima.
          </p>
        </div>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="mb-6">
          {/* Desktop: Horizontal scrolling tabs */}
          <div className="hidden l:block">
            <TabsList className="inline-flex w-auto min-w-full bg-transparent border-b border-gray-200 rounded-none p-0 h-auto overflow-x-auto">
              <TabsTrigger
                value="all"
                className="relative px-4 py-3 text-sm font-medium whitespace-nowrap bg-transparent border-b-2 border-transparent transition-colors duration-200 data-[state=active]:border-primaryOrange data-[state=active]:text-primaryOrange hover:text-gray-700 text-gray-500 rounded-none data-[state=active]:bg-transparent hover:bg-transparent flex items-center gap-2"
              >
                <span>Toate</span>
                <span className=" text-gray-400">({campaignCounts.all})</span>
              </TabsTrigger>
              <TabsTrigger
                value="draft"
                className="relative px-4 py-3 text-sm font-medium whitespace-nowrap bg-transparent border-b-2 border-transparent transition-colors duration-200 data-[state=active]:border-primaryOrange data-[state=active]:text-primaryOrange hover:text-gray-700 text-gray-500 rounded-none data-[state=active]:bg-transparent hover:bg-transparent flex items-center gap-2"
              >
                <span>Draft</span>
                <span className=" text-gray-400">({campaignCounts.draft})</span>
              </TabsTrigger>
              <TabsTrigger
                value="pending"
                className="relative px-4 py-3 text-sm font-medium whitespace-nowrap bg-transparent border-b-2 border-transparent transition-colors duration-200 data-[state=active]:border-primaryOrange data-[state=active]:text-primaryOrange hover:text-gray-700 text-gray-500 rounded-none data-[state=active]:bg-transparent hover:bg-transparent flex items-center gap-2"
              >
                <span>În aprobare</span>
                <span className=" text-gray-400">({campaignCounts.pending})</span>
              </TabsTrigger>
              <TabsTrigger
                value="active"
                className="relative px-4 py-3 text-sm font-medium whitespace-nowrap bg-transparent border-b-2 border-transparent transition-colors duration-200 data-[state=active]:border-primaryOrange data-[state=active]:text-primaryOrange hover:text-gray-700 text-gray-500 rounded-none data-[state=active]:bg-transparent hover:bg-transparent flex items-center gap-2"
              >
                <span>Active</span>
                <span className=" text-gray-400">({campaignCounts.active})</span>
              </TabsTrigger>
              <TabsTrigger
                value="completed"
                className="relative px-4 py-3 text-sm font-medium whitespace-nowrap bg-transparent border-b-2 border-transparent transition-colors duration-200 data-[state=active]:border-primaryOrange data-[state=active]:text-primaryOrange hover:text-gray-700 text-gray-500 rounded-none data-[state=active]:bg-transparent hover:bg-transparent flex items-center gap-2"
              >
                <span>Finalizate</span>
                <span className=" text-gray-400">({campaignCounts.completed})</span>
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Mobile: Vertical tabs */}
          <div className="block l:hidden space-y-2">
            <button
              onClick={() => setActiveTab('all')}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-colors duration-200 ${
                activeTab === 'all'
                  ? 'bg-primary/5 border-primaryOrange text-primaryOrange'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">Toate</span>
                <span className=" text-gray-400">({campaignCounts.all})</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('draft')}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-colors duration-200 ${
                activeTab === 'draft'
                  ? 'bg-primary/5 border-primaryOrange text-primaryOrange'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">Draft</span>
                <span className=" text-gray-400">({campaignCounts.draft})</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-colors duration-200 ${
                activeTab === 'pending'
                  ? 'bg-primary/5 border-primaryOrange text-primaryOrange'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">În aprobare</span>
                <span className=" text-gray-400">({campaignCounts.pending})</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('active')}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-colors duration-200 ${
                activeTab === 'active'
                  ? 'bg-primary/5 border-primaryOrange text-primaryOrange'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">Active</span>
                <span className=" text-gray-400">({campaignCounts.active})</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-colors duration-200 ${
                activeTab === 'completed'
                  ? 'bg-primary/5 border-primaryOrange text-primaryOrange'
                  : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">Finalizate</span>
                <span className=" text-gray-400">({campaignCounts.completed})</span>
              </div>
            </button>
          </div>
        </div>

        <TabsContent value={activeTab} className="space-y-3 2s:space-y-4">
          {filteredCampaigns.map((campaign) => (
            <Card key={campaign.id} className="overflow-hidden">
              <div className="p-4 2s:p-6">
                <div className="flex flex-col l:flex-row l:justify-between l:items-start gap-4">
                  <div className="flex-1">
                    <h3 className="flex flex-col 2s:flex-row 2s:items-center gap-2">
                      <span>{campaign.title || campaign.objective}</span>
                      <span className="!text-[20px]">{getStatusBadge(campaign.status || 'draft')}</span>
                    </h3>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">{campaign.objective}</p>
                    <div className="flex flex-col 2s:flex-row 2s:items-center gap-2 2s:gap-4 mt-2">
                      <span className="flex items-center gap-1">
                        <CalendarDays className="h-4 w-4" />
                        <p>
                          {format(new Date(campaign.startDate), 'PPP', { locale: ro })} -{' '}
                          {format(new Date(campaign.endDate), 'PPP', { locale: ro })}
                        </p>
                      </span>
                      <span className="flex items-center gap-1">
                        <Target className="h-4 w-4" />
                        <p>{(campaign.targetAmountCents / 100).toFixed(2)} EUR</p>
                      </span>
                    </div>
                    {campaign.status === 'pending_approval' && (
                      <p className="bg-orange-50 text-sm mt-5 p-2 rounded-md flex items-start gap-2">
                        <Clock className="h-5 w-5" />
                        Campania ta este acum în curs de aprobare. Echipa noastră o verifică și te anunță prin e-mail
                        îndată ce finalizează procesul.
                      </p>
                    )}
                    {campaign.status === 'approved' && !campaign.isRunning && (
                      <div className="bg-blue-50 text-sm mt-5 p-2 rounded-md flex items-start gap-2">
                        <Clock className="h-5 w-5 text-blue-600" />
                        <div>
                          <p className="font-medium text-blue-900">Campania va deveni activă în curând!</p>
                          <p className="text-blue-700 mt-1">
                            {(() => {
                              const now = new Date()
                              const startDate = new Date(campaign.startDate)
                              const diffTime = Math.abs(startDate.getTime() - now.getTime())
                              const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
                              const diffHours = Math.ceil(diffTime / (1000 * 60 * 60))

                              if (diffDays > 1) {
                                return `Campania va începe în ${diffDays} zile (${format(startDate, 'dd MMMM yyyy', { locale: ro })})`
                              } else if (diffHours > 1) {
                                return `Campania va începe în ${diffHours} ore`
                              } else {
                                return `Campania va începe în curând`
                              }
                            })()}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col 2s:flex-row gap-2 2s:flex-wrap">
                    {(campaign.status === 'rejected' ||
                      campaign.status === 'draft' ||
                      (campaign.status === 'approved' && !campaign.isRunning)) && (
                      <>
                        {(campaign.status === 'rejected' || campaign.status === 'draft') && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full 2s:w-auto justify-center 2s:justify-start"
                            onClick={() => submitForApproval({ campaignId: campaign.campaignId })}
                          >
                            <Send className="h-4 w-4 mr-2" />
                            <span className=" 2s:text-sm">Trimite pentru aprobare</span>
                          </Button>
                        )}
                        {campaign.status === 'approved' && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full 2s:w-auto justify-center 2s:justify-start bg-primaryTurcoaz/10 border-primaryTurcoaz text-primaryTurcoaz hover:bg-primaryTurcoaz hover:text-white"
                            onClick={() => handleOpenSocialCard(campaign.campaignId)}
                          >
                            <Share2 className="h-4 w-4 mr-2" />
                            <span className="text-sm">Generează social media card</span>
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full 2s:w-auto justify-center 2s:justify-start"
                          asChild
                        >
                          <Link href={`/dashboard/athlete/campaigns/${campaign.campaignId}/edit`}>
                            <Edit3 className="h-4 w-4 mr-2" />
                            <span className="text-sm">Editează</span>
                          </Link>
                        </Button>
                        {(campaign.status === 'draft' || campaign.status === 'rejected') && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full 2s:w-auto justify-center 2s:justify-start"
                            onClick={() => handleDeleteCampaign(campaign)}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            <span className="text-sm">Șterge</span>
                          </Button>
                        )}
                      </>
                    )}

                    {campaign.status === 'pending_approval' && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full 2s:w-auto justify-center 2s:justify-start"
                        disabled
                      >
                        <span className="text-sm">În curs de aprobare...</span>
                      </Button>
                    )}

                    {(campaign.status === 'completed' ||
                      campaign.status === 'expired' ||
                      campaign.status === 'active') && (
                      <>
                        {campaign.status === 'active' && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full 2s:w-auto justify-center 2s:justify-start bg-primaryTurcoaz/10 border-primaryTurcoaz text-primaryTurcoaz hover:bg-primaryTurcoaz hover:text-white"
                            onClick={() => handleOpenSocialCard(campaign.campaignId)}
                          >
                            <Share2 className="h-4 w-4 mr-2" />
                            <span className="text-sm">Generează social media card</span>
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full 2s:w-auto justify-center 2s:justify-start"
                          asChild
                        >
                          <Link href={`/dashboard/athlete/supporters?campaignId=${campaign.campaignId}`}>
                            <Eye className="h-4 w-4 mr-2" />
                            <span className=" 2s:text-sm">Vezi detalii</span>
                          </Link>
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full 2s:w-auto justify-center 2s:justify-start"
                          asChild
                        >
                          <Link href={`/athletes/${campaign.userId}/campaigns/${campaign.campaignId}`}>
                            <Eye className="h-4 w-4 mr-2" />
                            <span className=" 2s:text-sm">Vezi campania publică</span>
                          </Link>
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {campaign.status === 'rejected' && campaign.rejectionReason && (
                <CardContent className="p-4 2s:p-6 pt-0">
                  <div className="bg-red-50 p-3 2s:p-4 rounded-lg">
                    <p className=" 2s:text-sm font-medium text-red-800">Motiv respingere:</p>
                    <p className=" 2s:text-sm text-red-700 mt-1">{campaign.rejectionReason}</p>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {/* Social Media Card Dialog */}
      <SocialMediaCampaignCard
        campaignId={selectedCampaignId}
        open={socialCardOpen}
        onOpenChange={setSocialCardOpen}
      />
    </div>
  )
}
