import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { formatDistanceToNow } from 'date-fns'
import { ro } from 'date-fns/locale'
import { Heart } from 'lucide-react'

interface RecentDonation {
  id: number
  campaignId: string
  campaignTitle: string
  amountCents: number
  donorDisplayName: string | null
  isAnonymous: boolean | null
  supportMessage: string | null
  paidAt: Date
}

interface RecentDonationsProps {
  donations: RecentDonation[]
}

export const RecentDonations: React.FC<RecentDonationsProps> = ({ donations }) => {
  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('ro-RO', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(cents / 100)
  }

  const getInitials = (name: string | null) => {
    if (!name) return 'S'
    return name
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  if (donations.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Donații Recente</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Heart className="h-8 w-8 mx-auto mb-2 text-gray-300" />
            <p>Nu ai primit donații încă</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="max-h-[350px] l:max-h-[700px] overflow-auto">
      <CardHeader>
        <h3>Donații recente</h3>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {donations.map((donation) => (
            <div key={donation.id} className="flex items-start gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback>{donation.isAnonymous ? 'AN' : getInitials(donation.donorDisplayName)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1 mb-5 ">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">
                      {donation.isAnonymous ? 'Susținător Anonim' : donation.donorDisplayName || 'Susținător'}
                    </p>
                    <p className="text-xs text-muted-foreground">pentru {donation.campaignTitle}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">{formatCurrency(donation.amountCents)}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(donation.paidAt), {
                        addSuffix: true,
                        locale: ro
                      })}
                    </p>
                  </div>
                </div>
                {donation.supportMessage && (
                  <p className="text-sm text-muted-foreground italic mt-2">"{donation.supportMessage}"</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
