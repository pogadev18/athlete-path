import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Trophy, Medal, Award } from 'lucide-react'
import type { TopSupporter } from '@/lib/data/supporters'

interface TopSupportersProps {
  supporters: TopSupporter[]
}

export const TopSupporters: React.FC<TopSupportersProps> = ({ supporters }) => {
  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('ro-RO', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(cents / 100)
  }

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Trophy className="h-5 w-5 text-yellow-500" />
      case 1:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 2:
        return <Award className="h-5 w-5 text-orange-600" />
      default:
        return <span className="text-sm font-semibold text-muted-foreground">#{index + 1}</span>
    }
  }

  if (supporters.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Top Susținători</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Trophy className="h-8 w-8 mx-auto mb-2 text-gray-300" />
            <p>Lista ta de top susținători va apărea aici</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return <h3 className="bg-orange-100 p-3 text-center rounded-md shadow-md">În curând...</h3>

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Susținători</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {supporters.map((supporter, index) => (
            <div
              key={`${supporter.displayName}-${index}`}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-8">{getRankIcon(index)}</div>
                <div>
                  <p className="font-medium">{supporter.displayName}</p>
                  <p className="text-xs text-muted-foreground">
                    {supporter.donationCount} {supporter.donationCount === 1 ? 'donație' : 'donații'}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold">{formatCurrency(supporter.totalContributedCents)}</p>
                {supporter.donationCount > 1 && (
                  <Badge variant="secondary" className="text-xs">
                    Susținător fidel
                  </Badge>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
