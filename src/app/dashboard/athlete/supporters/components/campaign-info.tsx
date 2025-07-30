import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { format } from 'date-fns'
import { ro } from 'date-fns/locale'

interface CampaignInfo {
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
}

interface CampaignInfoProps {
  campaign: CampaignInfo
}

export function CampaignInfoComponent({ campaign }: CampaignInfoProps) {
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

  const totalAmountCents = Number(campaign.stats.totalAmountCents) || 0
  const supporterCount = Number(campaign.stats.supporterCount) || 0
  const platformFeeCents = Math.round(totalAmountCents * 0.2)
  const athleteReceivesCents = totalAmountCents - platformFeeCents

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h3 className="text-xl font-semibold">{campaign.title}</h3>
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
                {format(new Date(campaign.startDate), 'd MMM', { locale: ro })} -{' '}
                {format(new Date(campaign.endDate), 'd MMM yyyy', { locale: ro })}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Creată la</p>
              <p className="font-medium">{format(new Date(campaign.createdAt), 'd MMM yyyy', { locale: ro })}</p>
            </div>
            <div>
              <p className="text-muted-foreground">{campaign.completedAt ? 'Finalizată la' : 'ID Campanie'}</p>
              <p className="font-medium">
                {campaign.completedAt ? (
                  format(new Date(campaign.completedAt), 'd MMM yyyy', { locale: ro })
                ) : (
                  <span className="font-mono text-xs">{campaign.campaignId}</span>
                )}
              </p>
            </div>
          </div>

          {/* Fundraising Statistics */}
          <div className="rounded-lg p-4 mb-4">
            <p className="mb-3 font-bold">Statistici strângere fonduri</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="">Total strâns</p>
                <p className="font-bold">{(totalAmountCents / 100).toFixed(0)} EUR</p>
              </div>
              <div>
                <p className="">Pentru sportiv</p>
                <p className="font-bold">{(athleteReceivesCents / 100).toFixed(0)} EUR</p>
              </div>
              <div>
                <p className="">Taxa platformă (20%)</p>
                <p className="font-bold">{(platformFeeCents / 100).toFixed(0)} EUR</p>
              </div>
              <div>
                <p className="">Susținători unici</p>
                <p className="font-bold">{supporterCount}</p>
              </div>
            </div>
            <div className="mt-3">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{
                    width: `${Math.min((totalAmountCents / campaign.targetAmountCents) * 100, 100)}%`
                  }}
                ></div>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {((totalAmountCents / campaign.targetAmountCents) * 100).toFixed(1)}% din obiectiv
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
