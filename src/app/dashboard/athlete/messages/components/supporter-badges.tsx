import { Badge } from '@/components/ui/badge'
import { Crown, RefreshCw, MessageCircle } from 'lucide-react'
import { SupporterBadge } from '../data/mock-messages'

interface SupporterBadgesProps {
  badges: SupporterBadge[]
  size?: 'sm' | 'md'
}

const getBadgeIcon = (iconName: string, size: 'sm' | 'md' = 'md') => {
  const iconSize = size === 'sm' ? 'h-3 w-3' : 'h-4 w-4'
  
  switch (iconName) {
    case 'crown':
      return <Crown className={iconSize} />
    case 'refresh-cw':
      return <RefreshCw className={iconSize} />
    case 'message-circle':
      return <MessageCircle className={iconSize} />
    default:
      return null
  }
}

export function SupporterBadges({ badges, size = 'md' }: SupporterBadgesProps) {
  if (badges.length === 0) return null

  const badgeSize = size === 'sm' ? 'text-xs px-2 py-1' : 'text-xs px-2.5 py-1'

  return (
    <div className="flex flex-wrap gap-1">
      {badges.map((badge) => (
        <Badge
          key={badge.type}
          variant="outline"
          className={`${badge.color} ${badgeSize} inline-flex items-center gap-1`}
        >
          {getBadgeIcon(badge.icon, size)}
          {badge.label}
        </Badge>
      ))}
    </div>
  )
}