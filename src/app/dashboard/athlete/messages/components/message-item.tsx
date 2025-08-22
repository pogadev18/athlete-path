'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Message, getSupporterById } from '../mock-data'
import { SupporterBadgeComponent } from './supporter-badge'
import { 
  MessageCircle, 
  Clock, 
  CheckCheck, 
  Eye,
  Heart,
  Euro
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface MessageItemProps {
  message: Message
  onReply: (message: Message) => void
  onMarkAsRead: (messageId: string) => void
}

export function MessageItem({ message, onReply, onMarkAsRead }: MessageItemProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const supporter = getSupporterById(message.supporterId)

  if (!supporter) return null

  const isNew = message.status === 'new'
  const isReplied = message.status === 'replied'
  
  const formatDate = (date: Date) => {
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) return 'Azi'
    if (diffDays === 2) return 'Ieri'
    if (diffDays <= 7) return `Acum ${diffDays - 1} zile`
    
    return date.toLocaleDateString('ro-RO', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  const handleMarkAsRead = () => {
    if (isNew) {
      onMarkAsRead(message.id)
    }
  }

  return (
    <Card 
      className={cn(
        'transition-all hover:shadow-md',
        isNew && 'border-primaryOrange/50 bg-orange-50/30',
        isReplied && 'border-green-200'
      )}
    >
      <CardContent className="p-4 s:p-6">
        <div className="flex items-start gap-3 s:gap-4">
          {/* Avatar */}
          <Avatar className="h-10 w-10 s:h-12 s:w-12 flex-shrink-0">
            <AvatarFallback className="bg-primaryOrange/10 text-primaryOrange font-semibold text-sm s:text-base">
              {supporter.avatarInitials}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="flex flex-col s:flex-row s:items-start s:justify-between mb-3 gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex flex-col s:flex-row s:items-center gap-2 mb-2">
                  <h4 className="font-semibold text-primaryDark text-sm s:text-base">
                    {supporter.name}
                  </h4>
                  <div className="flex items-center gap-2">
                    {isNew && (
                      <Badge className="bg-primaryOrange text-white text-xs">
                        Nou
                      </Badge>
                    )}
                    {isReplied && (
                      <Badge variant="outline" className="text-green-700 border-green-300 text-xs">
                        <CheckCheck className="h-3 w-3 mr-1" />
                        <span className="hidden s:inline">Răspuns trimis</span>
                        <span className="s:hidden">Răspuns</span>
                      </Badge>
                    )}
                  </div>
                </div>
                
                {/* Supporter badges */}
                <div className="flex flex-wrap gap-1 mb-2">
                  {supporter.badges.map((badge, index) => (
                    <SupporterBadgeComponent key={index} badge={badge} size="sm" />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1 s:gap-2 text-xs s:text-sm text-muted-foreground shrink-0">
                <Clock className="h-3 w-3 s:h-4 s:w-4" />
                <span className="whitespace-nowrap">{formatDate(message.timestamp)}</span>
              </div>
            </div>

            {/* Campaign and donation info */}
            {(message.campaignName || message.donationAmount) && (
              <div className="flex flex-col s:flex-row s:items-center gap-2 s:gap-4 mb-3 p-3 bg-gray-50 rounded-lg">
                {message.campaignName && (
                  <div className="flex items-center gap-1 text-xs s:text-sm">
                    <Heart className="h-3 w-3 s:h-4 s:w-4 text-primaryOrange shrink-0" />
                    <span className="font-medium">Campania:</span>
                    <span className="truncate">{message.campaignName}</span>
                  </div>
                )}
                {message.donationAmount && (
                  <div className="flex items-center gap-1 text-xs s:text-sm">
                    <Euro className="h-3 w-3 s:h-4 s:w-4 text-green-600 shrink-0" />
                    <span className="font-medium">Donație:</span>
                    <span className="text-green-700 font-semibold">
                      {message.donationAmount} RON
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Message content */}
            <div className="mb-4">
              <p className={cn(
                'text-gray-700 leading-relaxed text-sm s:text-base',
                !isExpanded && message.content.length > 200 && 'line-clamp-3'
              )}>
                {message.content}
              </p>
              
              {message.content.length > 200 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="mt-2 p-0 h-auto text-primaryOrange hover:text-primaryOrange/80 text-sm"
                >
                  {isExpanded ? 'Vezi mai puțin' : 'Vezi mai mult'}
                </Button>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-col s:flex-row s:items-center gap-3 s:gap-3">
              <div className="flex items-center gap-2 s:gap-3">
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => onReply(message)}
                  className="bg-primaryOrange hover:bg-primaryOrange/90 text-xs s:text-sm"
                >
                  <MessageCircle className="h-3 w-3 s:h-4 s:w-4 mr-1 s:mr-2" />
                  Răspunde
                </Button>
                
                {isNew && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleMarkAsRead}
                    className="text-xs s:text-sm"
                  >
                    <Eye className="h-3 w-3 s:h-4 s:w-4 mr-1 s:mr-2" />
                    <span className="hidden s:inline">Marchează ca citit</span>
                    <span className="s:hidden">Citit</span>
                  </Button>
                )}
              </div>

              {/* Supporter stats */}
              <div className="flex items-center gap-2 s:gap-4 text-xs s:text-sm text-muted-foreground s:ml-auto flex-wrap">
                <span title="Numărul total de donații" className="flex items-center gap-1">
                  <span>💰</span>
                  <span className="hidden s:inline">{supporter.donationCount} donații</span>
                  <span className="s:hidden">{supporter.donationCount}</span>
                </span>
                <span title="Total donat" className="flex items-center gap-1">
                  {supporter.totalDonated} RON
                </span>
                <span title="Numărul de mesaje trimise" className="flex items-center gap-1">
                  <span>💬</span>
                  <span className="hidden s:inline">{supporter.messageCount} mesaje</span>
                  <span className="s:hidden">{supporter.messageCount}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}