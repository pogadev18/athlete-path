'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Trash2, ExternalLink } from 'lucide-react'
import { AdminSocialCardButton } from './components/admin-social-card-button'
import { format } from 'date-fns'
import { ro } from 'date-fns/locale'
import { useServerAction } from 'zsa-react'
import { deleteCampaignAction } from './actions'
import { toast } from 'sonner'
import Link from 'next/link'

interface Campaign {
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
  athleteName: string | null
  athleteEmail: string | null
  athleteId: number
  stats: {
    totalRaisedCents: number
    platformFeeCents: number
    athleteReceivesCents: number
    supporterCount: number
  }
}

interface AllCampaignsViewProps {
  initialCampaigns: Campaign[]
}

export function AllCampaignsView({ initialCampaigns }: AllCampaignsViewProps) {
  const [campaigns, setCampaigns] = useState(initialCampaigns)
  const [campaignToDelete, setCampaignToDelete] = useState<Campaign | null>(null)
  
  const { execute: deleteCampaign, isPending } = useServerAction(deleteCampaignAction)

  const handleDelete = async () => {
    if (!campaignToDelete) return

    try {
      const [result, error] = await deleteCampaign({ campaignId: campaignToDelete.campaignId })
      
      if (result) {
        setCampaigns(campaigns.filter(c => c.campaignId !== campaignToDelete.campaignId))
        toast.success('Campania a fost ștearsă cu succes')
      } else {
        toast.error(error?.message || 'Eroare la ștergerea campaniei')
      }
    } catch (error) {
      toast.error('Eroare la ștergerea campaniei')
    } finally {
      setCampaignToDelete(null)
    }
  }

  const getStatusBadge = (status: string | null) => {
    if (!status) {
      return <Badge variant="outline">Necunoscut</Badge>
    }
    
    const statusMap: Record<string, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
      draft: { label: 'Ciornă', variant: 'secondary' },
      pending_approval: { label: 'În așteptare', variant: 'outline' },
      approved: { label: 'Aprobată', variant: 'default' },
      rejected: { label: 'Respinsă', variant: 'destructive' },
      active: { label: 'Activă', variant: 'default' },
      completed: { label: 'Finalizată', variant: 'secondary' },
      expired: { label: 'Expirată', variant: 'secondary' }
    }
    
    const config = statusMap[status] || { label: status, variant: 'outline' }
    return <Badge variant={config.variant}>{config.label}</Badge>
  }

  return (
    <>
      <div className="space-y-4">
        <div className="text-sm text-muted-foreground mb-4">
          Total: {campaigns.length} campanii
        </div>

        {campaigns.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8">
              <p className="text-muted-foreground">Nu există campanii momentan.</p>
            </CardContent>
          </Card>
        ) : (
          campaigns.map((campaign) => (
            <Card key={campaign.campaignId}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h3 className="text-xl font-semibold">{campaign.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span>{campaign.athleteName || 'Atlet'}</span>
                      <span>•</span>
                      <span>{campaign.athleteEmail}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(campaign.status)}
                    {campaign.isRunning === true && (
                      <Badge variant="outline" className="border-green-500 text-green-600">
                        În desfășurare
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">{campaign.objective}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-4">
                    <div>
                      <p className="text-muted-foreground">Obiectiv</p>
                      <p className="font-medium">{(campaign.targetAmountCents / 100).toFixed(0)} EUR</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Perioada</p>
                      <p className="font-medium">
                        {format(new Date(campaign.startDate), 'd MMM', { locale: ro })} - {format(new Date(campaign.endDate), 'd MMM yyyy', { locale: ro })}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Creată la</p>
                      <p className="font-medium">{format(new Date(campaign.createdAt), 'd MMM yyyy', { locale: ro })}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">
                        {campaign.completedAt ? 'Finalizată la' : 'ID Campanie'}
                      </p>
                      <p className="font-medium">
                        {campaign.completedAt 
                          ? format(new Date(campaign.completedAt), 'd MMM yyyy', { locale: ro })
                          : <span className="font-mono text-xs">{campaign.campaignId}</span>
                        }
                      </p>
                    </div>
                  </div>

                  {/* Fundraising Statistics */}
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <h4 className="font-medium text-sm mb-3">Statistici Strângere Fonduri</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Total Strâns</p>
                        <p className="font-medium text-green-600">
                          {(campaign.stats.totalRaisedCents / 100).toFixed(2)} EUR
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Pentru Atlet</p>
                        <p className="font-medium">
                          {(campaign.stats.athleteReceivesCents / 100).toFixed(2)} EUR
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Taxa Platformă (20%)</p>
                        <p className="font-medium text-orange-600">
                          {(campaign.stats.platformFeeCents / 100).toFixed(2)} EUR
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Susținători</p>
                        <p className="font-medium">{campaign.stats.supporterCount}</p>
                      </div>
                    </div>
                    <div className="mt-3">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full" 
                          style={{ 
                            width: `${Math.min((campaign.stats.totalRaisedCents / campaign.targetAmountCents) * 100, 100)}%` 
                          }}
                        ></div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {((campaign.stats.totalRaisedCents / campaign.targetAmountCents) * 100).toFixed(1)}% din obiectiv
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    {(campaign.status === 'approved' || campaign.isRunning) && (
                      <AdminSocialCardButton campaignId={campaign.campaignId} />
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                    >
                      <Link href={`/athletes/${campaign.athleteId}/campaigns/${campaign.campaignId}`} target="_blank">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Vezi campania
                      </Link>
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => setCampaignToDelete(campaign)}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Șterge
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <AlertDialog open={!!campaignToDelete} onOpenChange={(open) => !open && setCampaignToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmare ștergere campanie</AlertDialogTitle>
            <AlertDialogDescription>
              Ești sigur că vrei să ștergi campania "{campaignToDelete?.title}"? 
              Această acțiune nu poate fi anulată și va șterge permanent toate datele asociate campaniei.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Anulează</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDelete} 
              disabled={isPending}
              className="bg-red-600 hover:bg-red-700"
            >
              {isPending ? 'Se șterge...' : 'Șterge campania'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}