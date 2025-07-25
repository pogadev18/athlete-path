import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, HandCoins, TrendingUp, Heart, Calculator } from 'lucide-react'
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
  additionalInfo?: React.ReactNode
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, icon, trend, subtitle, additionalInfo }) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
        {additionalInfo}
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

interface AdminSupporterMetricsProps {
  metrics: SupporterMetrics
  trends?: {
    supportersChange: number
    donationsChange: number
    revenueChange: number
  }
}

export const AdminSupporterMetrics: React.FC<AdminSupporterMetricsProps> = ({ metrics, trends }) => {
  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('ro-RO', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(cents / 100)
  }

  // Calculate net and commission amounts
  const netAmount = Math.floor(metrics.totalRaisedCents * 0.8)
  const commissionAmount = metrics.totalRaisedCents - netAmount

  return (
    <div className="space-y-6">
      {/* Primary metrics row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Susținători Unici"
          value={metrics.totalUniqueSupporters}
          icon={<Users className="h-4 w-4 text-muted-foreground" />}
          trend={trends ? { value: trends.supportersChange, isPositive: trends.supportersChange >= 0 } : undefined}
        />
        <MetricCard
          title="Total Donații"
          value={metrics.totalDonations}
          icon={<HandCoins className="h-4 w-4 text-muted-foreground" />}
          trend={trends ? { value: trends.donationsChange, isPositive: trends.donationsChange >= 0 } : undefined}
        />
        <MetricCard
          title="Sumă Totală (Brut)"
          value={formatCurrency(metrics.totalRaisedCents)}
          icon={<Heart className="h-4 w-4 text-muted-foreground" />}
          subtitle="înainte de comision"
          trend={trends ? { value: trends.revenueChange, isPositive: trends.revenueChange >= 0 } : undefined}
        />
        <MetricCard
          title="Donație Medie"
          value={formatCurrency(metrics.averageDonationCents)}
          icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
          subtitle="per susținător"
        />
      </div>

      {/* Financial breakdown */}
      <Card className="bg-gray-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Detalii Financiare
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Sumă totală strânsă (brut)</p>
              <p className="text-2xl font-bold">{formatCurrency(metrics.totalRaisedCents)}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Comision platformă (20%)</p>
              <p className="text-2xl font-bold text-orange-600">- {formatCurrency(commissionAmount)}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Suma netă pentru atlet</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(netAmount)}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}