import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, HandCoins, TrendingUp, Heart } from 'lucide-react'
import type { SupporterMetrics } from '@/lib/data/supporters'

interface MetricCardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  trend?: {
    value: number
    isPositive: boolean
  }
  subtitle?: string
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, icon, trend, subtitle }) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <h3>{value}</h3>
        {subtitle && <p className="text-sm">{subtitle}</p>}
        {trend && (
          <div className={`text-xs flex items-center mt-1 ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
            <TrendingUp className={`h-3 w-3 mr-1 ${!trend.isPositive && 'rotate-180'}`} />
            {Math.abs(trend.value)}% față de luna trecută
          </div>
        )}
      </CardContent>
    </Card>
  )
}

interface SupporterMetricsOverviewProps {
  metrics: SupporterMetrics
  trends?: {
    supportersChange: number
    donationsChange: number
    revenueChange: number
  }
}

export const SupporterMetricsOverview: React.FC<SupporterMetricsOverviewProps> = ({ metrics, trends }) => {
  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('ro-RO', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(cents / 100)
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <MetricCard
        title="Susținători unici"
        value={metrics.totalUniqueSupporters}
        icon={<Users className="h-4 w-4 text-muted-foreground" />}
        // trend={trends ? { value: trends.supportersChange, isPositive: trends.supportersChange >= 0 } : undefined}
      />
      <MetricCard
        title="Total donații"
        value={metrics.totalDonations}
        icon={<HandCoins className="h-4 w-4 text-muted-foreground" />}
        // trend={trends ? { value: trends.donationsChange, isPositive: trends.donationsChange >= 0 } : undefined}
      />
      <MetricCard
        title="Suma ta netă din toate campaniile"
        value={formatCurrency(Math.floor(metrics.totalRaisedCents * 0.8))}
        icon={<Heart className="h-4 w-4 text-muted-foreground" />}
        subtitle="după comision 20%"
        // trend={trends ? { value: trends.revenueChange, isPositive: trends.revenueChange >= 0 } : undefined}
      />
      <MetricCard
        title="Susținere medie"
        value={formatCurrency(metrics.averageDonationCents)}
        icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
        subtitle="per susținător"
      />
    </div>
  )
}
