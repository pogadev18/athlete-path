'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { MessageItem } from './message-item'
import { mockMessages, Message } from '../mock-data'
import { Search, Filter, Inbox, Eye, CheckCheck } from 'lucide-react'

interface MessageListProps {
  onReplyToMessage: (message: Message) => void
}

export function MessageList({ onReplyToMessage }: MessageListProps) {
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [searchQuery, setSearchQuery] = useState('')

  const handleMarkAsRead = (messageId: string) => {
    setMessages(prev =>
      prev.map(msg =>
        msg.id === messageId
          ? { ...msg, status: 'read' as const }
          : msg
      )
    )
  }

  const filteredMessages = (status?: Message['status']) => {
    let filtered = status ? messages.filter(msg => msg.status === status) : messages
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(msg => {
        const supporter = msg.supporterId
        return (
          msg.content.toLowerCase().includes(query) ||
          msg.campaignName?.toLowerCase().includes(query)
        )
      })
    }
    
    return filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
  }

  const newMessages = filteredMessages('new')
  const readMessages = filteredMessages('read') 
  const repliedMessages = filteredMessages('replied')
  const allMessages = filteredMessages()

  const getTabCounts = () => ({
    all: allMessages.length,
    new: newMessages.length,
    read: readMessages.length,
    replied: repliedMessages.length
  })

  const counts = getTabCounts()

  const EmptyState = ({ message }: { message: string }) => (
    <Card>
      <CardContent className="flex flex-col items-center justify-center py-12">
        <Inbox className="h-12 w-12 text-gray-400 mb-4" />
        <p className="text-gray-500 text-center">{message}</p>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      {/* Search and filters */}
      <Card>
        <CardHeader>
          <div className="flex flex-col s:flex-row s:items-center s:justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Inbox className="h-5 w-5 text-primaryOrange" />
                Mesajele tale
              </CardTitle>
              <CardDescription className="text-sm">
                Gestionează mesajele primite de la susținătorii tăi
              </CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="bg-orange-50 border-primaryOrange text-primaryOrange text-xs">
                {counts.new} mesaje noi
              </Badge>
              <Badge variant="outline" className="text-xs">
                {counts.all} total
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col s:flex-row items-stretch s:items-center gap-3 s:gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Caută în mesaje sau campanii..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" size="sm" className="shrink-0">
              <Filter className="h-4 w-4 s:mr-2" />
              <span className="hidden s:inline">Filtrează</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Messages tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-2 s:grid-cols-4 h-auto">
          <TabsTrigger value="all" className="flex flex-col s:flex-row items-center gap-1 s:gap-2 py-2 s:py-1 text-xs s:text-sm">
            <div className="flex items-center gap-1">
              <Inbox className="h-3 w-3 s:h-4 s:w-4" />
              <span>Toate</span>
            </div>
            <Badge variant="secondary" className="text-xs">
              {counts.all}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="new" className="flex flex-col s:flex-row items-center gap-1 s:gap-2 py-2 s:py-1 text-xs s:text-sm">
            <div className="flex items-center gap-1">
              <Badge className="w-2 h-2 p-0 bg-primaryOrange" />
              <span>Noi</span>
            </div>
            <Badge variant="secondary" className="text-xs">
              {counts.new}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="read" className="flex flex-col s:flex-row items-center gap-1 s:gap-2 py-2 s:py-1 text-xs s:text-sm">
            <div className="flex items-center gap-1">
              <Eye className="h-3 w-3 s:h-4 s:w-4" />
              <span>Citite</span>
            </div>
            <Badge variant="secondary" className="text-xs">
              {counts.read}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="replied" className="flex flex-col s:flex-row items-center gap-1 s:gap-2 py-2 s:py-1 text-xs s:text-sm">
            <div className="flex items-center gap-1">
              <CheckCheck className="h-3 w-3 s:h-4 s:w-4" />
              <span>Răspunse</span>
            </div>
            <Badge variant="secondary" className="text-xs">
              {counts.replied}
            </Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4 mt-6">
          {allMessages.length > 0 ? (
            allMessages.map((message) => (
              <MessageItem
                key={message.id}
                message={message}
                onReply={onReplyToMessage}
                onMarkAsRead={handleMarkAsRead}
              />
            ))
          ) : (
            <EmptyState message="Nu ai încă mesaje de la susținători." />
          )}
        </TabsContent>

        <TabsContent value="new" className="space-y-4 mt-6">
          {newMessages.length > 0 ? (
            newMessages.map((message) => (
              <MessageItem
                key={message.id}
                message={message}
                onReply={onReplyToMessage}
                onMarkAsRead={handleMarkAsRead}
              />
            ))
          ) : (
            <EmptyState message="Nu ai mesaje noi. Toate mesajele au fost citite!" />
          )}
        </TabsContent>

        <TabsContent value="read" className="space-y-4 mt-6">
          {readMessages.length > 0 ? (
            readMessages.map((message) => (
              <MessageItem
                key={message.id}
                message={message}
                onReply={onReplyToMessage}
                onMarkAsRead={handleMarkAsRead}
              />
            ))
          ) : (
            <EmptyState message="Nu ai mesaje citite încă." />
          )}
        </TabsContent>

        <TabsContent value="replied" className="space-y-4 mt-6">
          {repliedMessages.length > 0 ? (
            repliedMessages.map((message) => (
              <MessageItem
                key={message.id}
                message={message}
                onReply={onReplyToMessage}
                onMarkAsRead={handleMarkAsRead}
              />
            ))
          ) : (
            <EmptyState message="Nu ai răspuns încă la niciun mesaj." />
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}