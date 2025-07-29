'use client'

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Info, Target, Calculator, TrendingUp, Users, Calendar, Euro } from 'lucide-react'
import type { CampaignProgressData } from '@/use-cases/campaign-payments'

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
              <div className="space-y-3">
                {campaign.needs.map((need, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span>{need.title}</span>
                    <Badge variant="outline" className="font-medium">
                      {formatAmount(need.amount)}
                    </Badge>
                  </div>
                ))}
                <div className="flex justify-between items-center pt-3 border-t font-semibold">
                  <span>Total costuri pentru sportiv:</span>
                  <Badge className="bg-primaryOrange">{formatAmount(totalNeeded)}</Badge>
                </div>
                <div className="flex justify-between items-center text-sm ">
                  <span>Taxa platformei ({PLATFORM_FEE_PERCENTAGE}%):</span>
                  <span>{formatAmount(platformFee)}</span>
                </div>
              </div>
              <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-800">Fiecare contribuție ajută să îndeplinim obiectivul.</p>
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
