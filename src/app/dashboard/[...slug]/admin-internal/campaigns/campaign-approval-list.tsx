'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { CheckCircle, XCircle, CalendarDays, Target, User, Mail, Clock } from 'lucide-react'
import { useServerAction } from 'zsa-react'
import { format } from 'date-fns'
import { ro } from 'date-fns/locale'
import { toast } from 'sonner'
import { approveCampaignAction } from './actions'

interface CampaignApprovalListProps {
  initialCampaigns: any[]
}

export function CampaignApprovalList({ initialCampaigns }: CampaignApprovalListProps) {
  const [campaigns] = useState(initialCampaigns)
  const [rejectionReasons, setRejectionReasons] = useState<Record<string, string>>({})

  const { execute: approveCampaign, isPending: isApproving } = useServerAction(approveCampaignAction, {
    onSuccess: () => {
      toast.success('Campania a fost procesată cu succes')
      // Remove the campaign from the list after approval/rejection
      window.location.reload()
    },
    onError: ({ err }) => toast.error(err.message)
  })

  const handleApprove = (campaignId: string) => {
    approveCampaign({
      campaignId,
      approved: true
    })
  }

  const handleReject = (campaignId: string) => {
    const reason = rejectionReasons[campaignId]
    if (!reason?.trim()) {
      toast.error('Trebuie să specifici un motiv pentru respingere')
      return
    }

    approveCampaign({
      campaignId,
      approved: false,
      rejectionReason: reason
    })
  }

  const updateRejectionReason = (campaignId: string, reason: string) => {
    setRejectionReasons((prev) => ({
      ...prev,
      [campaignId]: reason
    }))
  }

  if (campaigns.length === 0) {
    return (
      <div className="text-center py-12">
        <Clock className="h-16 w-16 mx-auto text-gray-400 mb-4" />
        <h3 className=" mb-2">Nicio campanie în așteptare</h3>
        <p>Toate campaniile au fost procesate.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3>Campaniile în așteptare ({campaigns.length})</h3>
        <Button variant="outline" onClick={() => window.location.reload()}>
          Reîmprospătează
        </Button>
      </div>

      <div className="space-y-6">
        {campaigns.map((campaign) => (
          <Card key={campaign.id} className="border-2">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <p className="flex items-center gap-2">
                    <Badge variant="outline">În aprobare</Badge>
                    {(() => {
                      const now = new Date()
                      const startDate = new Date(campaign.startDate)
                      if (startDate > now) {
                        const diffTime = Math.abs(startDate.getTime() - now.getTime())
                        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
                        return (
                          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                            <Clock className="h-3 w-3 mr-1" />
                            Începe în {diffDays} {diffDays === 1 ? 'zi' : 'zile'}
                          </Badge>
                        )
                      }
                      return null
                    })()}
                  </p>
                  <div className="space-y-1">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {campaign.athleteName}
                      </span>
                      <span className="flex items-center gap-1">
                        <Mail className="h-4 w-4" />
                        {campaign.athleteEmail}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <CalendarDays className="h-4 w-4" />
                        {format(new Date(campaign.startDate), 'PPP', { locale: ro })} -{' '}
                        {format(new Date(campaign.endDate), 'PPP', { locale: ro })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Target className="h-4 w-4" />
                        {(campaign.targetAmountCents / 100).toFixed(2)} EUR
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Trimis: {format(new Date(campaign.createdAt), 'PPP', { locale: ro })}
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Campaign Details */}
              <div className="space-y-3">
                <h3>Detalii campanie</h3>
                <p>
                  Titlu: <span className="font-bold">{campaign.title}</span>
                </p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm">{campaign.objective}</p>
                </div>
              </div>

              <Separator />

              {/* Campaign Budget */}
              <div className="space-y-3">
                <h3>Detalii buget</h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium">Obiectiv total:</span>
                    <span>{(campaign.targetAmountCents / 100).toFixed(2)} EUR</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="font-medium">Taxa platformei (20%):</span>
                    <span>{((campaign.targetAmountCents * 0.2) / 100).toFixed(2)} EUR</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg font-bold">
                    <span>Total pentru susținători:</span>
                    <span>{((campaign.targetAmountCents * 1.2) / 100).toFixed(2)} EUR</span>
                  </div>
                </div>
              </div>

              {/* Campaign Needs */}
              {campaign.needs && campaign.needs.length > 0 && (
                <>
                  <Separator />
                  <div className="space-y-3">
                    <h3>Detaliere buget campanie</h3>
                    <div className="space-y-2">
                      {campaign.needs.map((need: any, index: number) => (
                        <div key={need.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm">
                            {index + 1}. {need.title}
                          </span>
                          <span className="font-medium">{(need.amountCents / 100).toFixed(2)} EUR</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <Separator />

              {/* Approval Actions */}
              <div className="space-y-4">
                <h4 className="font-medium">Acțiuni de aprobare</h4>

                {/* Future start date notice */}
                {(() => {
                  const now = new Date()
                  const startDate = new Date(campaign.startDate)
                  if (startDate > now) {
                    const diffTime = Math.abs(startDate.getTime() - now.getTime())
                    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
                    const diffHours = Math.ceil(diffTime / (1000 * 60 * 60))

                    return (
                      <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                        <div className="flex items-start gap-2">
                          <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
                          <div className="space-y-1">
                            <p className="font-medium text-blue-900">Notă: Campania va începe în viitor</p>
                            <p className="text-sm text-blue-700">
                              Această campanie este programată să înceapă pe{' '}
                              {format(startDate, 'dd MMMM yyyy', { locale: ro })},
                              {diffDays > 1
                                ? ` în ${diffDays} zile`
                                : diffHours > 1
                                  ? ` în ${diffHours} ore`
                                  : ' în curând'}
                              . După aprobare, campania va deveni activă automat la data specificată.
                            </p>
                          </div>
                        </div>
                      </div>
                    )
                  }
                  return null
                })()}

                {/* Rejection Reason */}
                <div className="space-y-2">
                  <Label htmlFor={`rejection-${campaign.campaignId}`}>
                    Motiv respingere (opțional pentru aprobare)
                  </Label>
                  <Textarea
                    id={`rejection-${campaign.campaignId}`}
                    placeholder="Specifică motivul respingerii..."
                    className="min-h-80 m:min-h-32 resize-none"
                    value={rejectionReasons[campaign.campaignId] || ''}
                    onChange={(e) => updateRejectionReason(campaign.campaignId, e.target.value)}
                    rows={3}
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button onClick={() => handleApprove(campaign.campaignId)} disabled={isApproving} className="flex-1">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Aprobă campania
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => handleReject(campaign.campaignId)}
                    disabled={isApproving}
                    className="flex-1"
                  >
                    <XCircle className="h-4 w-4 mr-2" />
                    Respinge campania
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
