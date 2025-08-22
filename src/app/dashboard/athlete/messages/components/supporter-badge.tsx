import { Badge } from '@/components/ui/badge'
import { Crown, RefreshCw, MessageCircle } from 'lucide-react'
import { SupporterBadge } from '../mock-data'
import { cn } from '@/lib/utils'

interface SupporterBadgeProps {
  badge: SupporterBadge
  size?: 'sm' | 'md'
}

const badgeIcons = {
  'top-supporter': Crown,
  'recurring-donor': RefreshCw,
  'frequent-messenger': MessageCircle
}

const badgeStyles = {
  'top-supporter': 'bg-yellow-100 text-yellow-800 border-yellow-300',
  'recurring-donor': 'bg-blue-100 text-blue-800 border-blue-300',
  'frequent-messenger': 'bg-green-100 text-green-800 border-green-300'
}

export function SupporterBadgeComponent({ badge, size = 'sm' }: SupporterBadgeProps) {
  const Icon = badgeIcons[badge.type]
  
  return (
    <Badge
      variant="outline"
      className={cn(
        'inline-flex items-center gap-1',
        badgeStyles[badge.type],
        size === 'sm' ? 'text-xs px-2 py-1' : 'text-sm px-3 py-1'
      )}
    >
      <Icon className={cn('w-3 h-3', size === 'md' && 'w-4 h-4')} />
      {badge.label}
    </Badge>
  )
}