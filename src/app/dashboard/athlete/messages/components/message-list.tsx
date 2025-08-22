'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { CheckCircle, Circle } from 'lucide-react'
import { MockMessage } from '../data/mock-messages'
import { SupporterBadges } from './supporter-badges'
import { cn } from '@/lib/utils'

interface MessageListProps {
  messages: MockMessage[]
  selectedMessageId: string | null
  onSelectMessage: (messageId: string) => void
  showUnreadOnly: boolean
}

export function MessageList({ 
  messages, 
  selectedMessageId, 
  onSelectMessage, 
  showUnreadOnly 
}: MessageListProps) {
  const filteredMessages = showUnreadOnly 
    ? messages.filter(msg => !msg.isRead)
    : messages

  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 1) return 'Acum'
    if (diffInHours < 24) return `${diffInHours}h`
    if (diffInHours < 48) return 'Ieri'
    
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `${diffInDays} zile`
    
    return date.toLocaleDateString('ro-RO', { 
      day: 'numeric', 
      month: 'short' 
    })
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  if (filteredMessages.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center py-8">
            <Circle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">
              {showUnreadOnly 
                ? 'Nu ai mesaje necitite' 
                : 'Nu ai mesaje încă'}
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-2">
      {filteredMessages.map((message) => (
        <Card
          key={message.id}
          className={cn(
            'cursor-pointer transition-all hover:shadow-md',
            selectedMessageId === message.id && 'ring-2 ring-primaryOrange',
            !message.isRead && 'border-l-4 border-l-primaryOrange'
          )}
          onClick={() => onSelectMessage(message.id)}
        >
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              {/* Avatar */}
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primaryOrange/10 text-primaryOrange font-medium">
                  {getInitials(message.senderName)}
                </AvatarFallback>
              </Avatar>

              {/* Message Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <h4 className={cn(
                      'font-medium text-sm',
                      !message.isRead && 'font-semibold'
                    )}>
                      {message.senderName}
                    </h4>
                    {message.hasReplied && (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {message.donationAmount && (
                      <Badge variant="outline" className="text-xs">
                        {message.donationAmount} RON
                      </Badge>
                    )}
                    <span className="text-xs text-muted-foreground">
                      {formatTimeAgo(message.timestamp)}
                    </span>
                  </div>
                </div>

                {/* Message Preview */}
                <p className={cn(
                  'text-sm text-muted-foreground line-clamp-2',
                  !message.isRead && 'text-foreground'
                )}>
                  {message.message}
                </p>

                {/* Supporter Badges */}
                {message.supporterBadges.length > 0 && (
                  <div className="mt-2">
                    <SupporterBadges badges={message.supporterBadges} size="sm" />
                  </div>
                )}
              </div>

              {/* Unread Indicator */}
              {!message.isRead && (
                <div className="h-2 w-2 bg-primaryOrange rounded-full mt-2 flex-shrink-0" />
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}