'use client'

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Info, Target, Calculator, TrendingUp, Users, Calendar, Euro } from 'lucide-react'
import type { CampaignProgressData } from '@/use-cases/campaign-payments'
import { getPartnerByCostTitle } from '@/lib/specialists'
import Image from 'next/image'

type CampaignDetailsModalProps = {
  campaign: {
    needs: Array<{ title: string; amount: number }>
    createdAt: string
    endDate: string
    completedAt?: string
    status?: string
  }
  totalNeeded: number
  campaignProgressData: CampaignProgressData | null
  daysRemaining: number
  children: React.ReactNode
}

export const CampaignDetailsModal: React.FC<CampaignDetailsModalProps> = ({
  campaign,
  totalNeeded,
  campaignProgressData,
  daysRemaining,
  children
}) => {
  const PLATFORM_FEE_PERCENTAGE = 20
  const platformFee = (totalNeeded * PLATFORM_FEE_PERCENTAGE) / 100
  const totalWithFee = totalNeeded + platformFee

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('ro-RO', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const formatAmount = (amount: number) => {
    return `${Math.round(amount)} EUR`
  }

  // Group regular costs and partner sessions (aggregate sessions per partner)
  const groupedNeeds = (() => {
    type GroupItem =
      | { type: 'regular'; title: string; amount: number }
      | { type: 'partner'; partner: ReturnType<typeof getPartnerByCostTitle>; count: number; totalAmount: number }

    const groups: GroupItem[] = []
    const seenPartnerByTitle = new Map<string, { count: number; totalAmount: number }>()

    campaign.needs.forEach((need) => {
      const baseTitle = need.title.split(' (')[0]
      const partner = getPartnerByCostTitle(baseTitle)

      if (partner) {
        const key = partner.costTitle
        const agg = seenPartnerByTitle.get(key) || { count: 0, totalAmount: 0 }
        agg.count += 1
        agg.totalAmount += need.amount
        seenPartnerByTitle.set(key, agg)
      } else {
        groups.push({ type: 'regular', title: need.title, amount: need.amount })
      }
    })

    // Append partner groups in the same order as encountered in PARTNER_RECOMMENDATIONS order
    seenPartnerByTitle.forEach((agg, costTitle) => {
      const partner = getPartnerByCostTitle(costTitle)
      if (partner) {
        groups.push({ type: 'partner', partner, count: agg.count, totalAmount: agg.totalAmount })
      }
    })

    return groups
  })()

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <h3 className="flex items-center gap-2">
            <Info className="h-5 w-5 text-primaryOrange" />
            Detalii campanie
          </h3>
        </DialogHeader>

        <div className="space-y-6">
          {/* Campaign Structure */}
          <Card className="border-orange-200 bg-orange-50/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calculator className="h-5 w-5 text-primaryOrange" />
                Structura transparentă a campaniei
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <Target className="h-4 w-4 " />
                  Obiectiv atlet:
                </span>
                <Badge variant="outline" className="font-bold">
                  {formatAmount(totalNeeded)}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <Calculator className="h-4 w-4 " />
                  Taxa platformei ({PLATFORM_FEE_PERCENTAGE}%):
                </span>
                <Badge variant="outline" className="font-bold">
                  {formatAmount(platformFee)}
                </Badge>
              </div>
              <div className="flex justify-between items-center pt-2 border-t">
                <span className="flex items-center gap-2 font-semibold">
                  <Euro className="h-4 w-4 text-primaryOrange" />
                  Total necesar:
                </span>
                <Badge className="bg-primaryOrange font-bold text-lg">{formatAmount(totalWithFee)}</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Progress Details */}
          {campaignProgressData && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TrendingUp className="h-5 w-5 text-primaryOrange" />
                  Progres detaliat
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Progress Bar */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Progres</span>
                    <span className="font-bold text-primaryOrange">
                      {Math.round(campaignProgressData.progressPercentage)}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-primaryOrange h-3 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(campaignProgressData.progressPercentage, 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-sm mt-1 ">
                    <span>{formatAmount(campaignProgressData.netAmountForAthlete)} strânși</span>
                    <span>din {formatAmount(totalNeeded)}</span>
                  </div>
                </div>

                {/* Detailed Breakdown */}
                <div className="space-y-2 pt-2 border-t">
                  <div className="flex justify-between">
                    <span>Suma brută strânsă:</span>
                    <span className="font-medium">{formatAmount(campaignProgressData.amountRaised)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Suma netă pentru atlet:</span>
                    <span className="font-medium text-green-600">
                      {formatAmount(campaignProgressData.netAmountForAthlete)}
                    </span>
                  </div>
                  <div className="text-xs  mt-2">
                    Progresul reprezintă raportul dintre suma netă și obiectivul atletului
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Campaign Statistics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Users className="h-5 w-5 text-primaryOrange" />
                Statistici susținători
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-primaryOrange">
                    {campaignProgressData?.supporterCount || 0}
                  </div>
                  <div className="text-sm ">
                    {(campaignProgressData?.supporterCount || 0) === 1 ? 'susținător' : 'susținători'}
                  </div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-primaryOrange">
                    {campaignProgressData?.averageAmountCents
                      ? formatAmount(campaignProgressData.averageAmountCents / 100)
                      : '0 EUR'}
                  </div>
                  <div className="text-sm ">susținere medie</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Campaign Costs Breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Target className="h-5 w-5 text-primaryOrange" />
                Costurile necesare pentru performanță
              </CardTitle>
              <p className="text-sm ">Pentru a atinge obiectivul propus, următoarele costuri sunt esențiale:</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {groupedNeeds.map((item, index) => {
                  if (item.type === 'regular') {
                    return (
                      <div key={`regular-${index}`} className="flex justify-between items-center py-2">
                        <span>{item.title}</span>
                        <Badge variant="outline" className="font-medium">
                          {formatAmount(item.amount)}
                        </Badge>
                      </div>
                    )
                  }

                  const { partner, count, totalAmount } = item
                  if (!partner) return null
                  const perSession = count > 0 ? totalAmount / count : 0

                  return (
                    <div
                      key={`partner-${partner.id}`}
                      className="border border-primaryOrange/20 rounded-lg p-3 2s:p-4 bg-orange-50/30"
                    >
                      <div className="flex flex-col 2s:flex-row gap-2 2s:gap-0 justify-between items-center mb-5">
                        <p>{partner.costTitle}</p>
                        <Badge
                          variant="outline"
                          className="font-bold text-primaryOrange border-primaryOrange self-center 2s:self-start flex-shrink-0"
                        >
                          {formatAmount(totalAmount)}
                        </Badge>
                      </div>
                      <div className="flex flex-col 2s:flex-row items-start gap-3">
                        <div className="relative h-12 w-12 2s:h-16 2s:w-16 flex-shrink-0 overflow-hidden rounded-full mx-auto 2s:mx-0">
                          <Image src={partner.imageUrl} alt={partner.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1 w-full">
                          <div className="flex flex-col 2s:flex-row 2s:justify-between 2s:items-start gap-2 2s:gap-3">
                            <div className="text-center 2s:text-left">
                              <h4 className="font-semibold text-primaryOrange text-sm 2s:text-base">
                                {partner.displayName}
                              </h4>
                              {partner.label && (
                                <div className="mt-1">
                                  <Badge
                                    variant="outline"
                                    className="text-[10px] border-primaryOrange text-primaryOrange"
                                  >
                                    {partner.label}
                                  </Badge>
                                </div>
                              )}
                              <p className="text-xs 2s:text-sm text-gray-600 mt-1">
                                {count} {count === 1 ? 'ședință' : 'ședințe'} × {formatAmount(perSession)}
                              </p>
                              <Badge variant="secondary" className="mt-2 text-xs">
                                Partener recomandat Athlete Path
                              </Badge>
                            </div>
                          </div>
                          <p className="text-xs text-gray-600 mt-2 line-clamp-2 text-center 2s:text-left">
                            {partner.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}

                <div className="flex justify-between items-center pt-3 border-t font-semibold">
                  <span>Total costuri pentru sportiv:</span>
                  <Badge className="bg-primaryOrange">{formatAmount(totalNeeded)}</Badge>
                </div>
                <div className="flex justify-between items-center text-sm ">
                  <span>Taxa platformei ({PLATFORM_FEE_PERCENTAGE}%):</span>
                  <span>{formatAmount(platformFee)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Campaign Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="h-5 w-5 text-primaryOrange" />
                Cronologia campaniei
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span>Campanie creată în data de:</span>
                <span className="font-medium">{formatDate(campaign.createdAt)}</span>
              </div>
              <div className="flex justify-between">
                <span>Se va finaliza în data de:</span>
                <span className="font-medium">{formatDate(campaign.endDate)}</span>
              </div>
              {campaign.completedAt && campaign.status === 'completed' && (
                <div className="flex justify-between">
                  <span>Finalizată în data de:</span>
                  <span className="font-medium text-green-600">{formatDate(campaign.completedAt)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Zile rămase:</span>
                <Badge variant={daysRemaining > 7 ? 'default' : 'destructive'}>
                  {daysRemaining > 0 ? `${daysRemaining} zile` : 'Încheiată'}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
