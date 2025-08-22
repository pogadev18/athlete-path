import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { CheckCircle, Mail, Euro } from 'lucide-react'
import { MockMessage } from '../data/mock-messages'
import { SupporterBadges } from './supporter-badges'

interface MessageDetailProps {
  message: MockMessage | null
}

export function MessageDetail({ message }: MessageDetailProps) {
  if (!message) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center py-8">
            <Mail className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">
              Selectează un mesaj pentru a-l citi
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('ro-RO', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <Avatar className="h-12 w-12">
            <AvatarFallback className="bg-primaryOrange/10 text-primaryOrange font-medium text-lg">
              {getInitials(message.senderName)}
            </AvatarFallback>
          </Avatar>

          {/* Header Info */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-lg">{message.senderName}</h3>
                {message.hasReplied && (
                  <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Răspuns trimis
                  </Badge>
                )}
                {!message.isRead && (
                  <Badge className="text-xs bg-primaryOrange">
                    Nou
                  </Badge>
                )}
              </div>
            </div>

            {/* Supporter Info */}
            <div className="flex items-center gap-4 mb-3">
              {message.donationAmount && (
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Euro className="h-4 w-4" />
                  <span>{message.donationAmount} RON susținere</span>
                </div>
              )}
              <span className="text-sm text-muted-foreground">
                {formatDate(message.timestamp)}
              </span>
            </div>

            {/* Supporter Badges */}
            {message.supporterBadges.length > 0 && (
              <SupporterBadges badges={message.supporterBadges} />
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {/* Message Content */}
        <div className="prose prose-sm max-w-none">
          <p className="text-base leading-relaxed whitespace-pre-wrap">
            {message.message}
          </p>
        </div>

        {/* Additional Info */}
        {message.supporterBadges.length > 0 && (
          <div className="mt-6 p-4 bg-muted/50 rounded-lg">
            <h4 className="font-medium text-sm mb-2">Despre acest susținător:</h4>
            <div className="space-y-1 text-sm text-muted-foreground">
              {message.supporterBadges.map((badge) => {
                let description = ''
                switch (badge.type) {
                  case 'top-donor':
                    description = 'Unul dintre cei mai generoși susținători ai tăi'
                    break
                  case 'recurring':
                    description = 'Susține campania ta în mod recurent'
                    break
                  case 'frequent':
                    description = 'Comunică frecvent și este activ în comunitate'
                    break
                }
                return (
                  <div key={badge.type} className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primaryOrange rounded-full"></span>
                    {description}
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}