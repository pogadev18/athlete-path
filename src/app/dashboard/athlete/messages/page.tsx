'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ChevronLeft, MessageSquare, Filter } from 'lucide-react'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'

// Components
import { MessageList } from './components/message-list'
import { MessageDetail } from './components/message-detail'
import { QuickResponses } from './components/quick-responses'

// Data
import { mockMessages, MockMessage } from './data/mock-messages'

export default function MessagesPage() {
  const [messages, setMessages] = useState<MockMessage[]>(mockMessages)
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null)
  const [showUnreadOnly, setShowUnreadOnly] = useState(false)

  const selectedMessage = messages.find(msg => msg.id === selectedMessageId) || null
  const unreadCount = messages.filter(msg => !msg.isRead).length

  const handleSelectMessage = (messageId: string) => {
    setSelectedMessageId(messageId)
    
    // Mark message as read when selected
    setMessages(prevMessages =>
      prevMessages.map(msg =>
        msg.id === messageId ? { ...msg, isRead: true } : msg
      )
    )
  }

  const handleResponseSent = () => {
    if (!selectedMessageId) return
    
    // Mark message as replied
    setMessages(prevMessages =>
      prevMessages.map(msg =>
        msg.id === selectedMessageId ? { ...msg, hasReplied: true } : msg
      )
    )
  }

  // Auto-select first unread message on load
  useEffect(() => {
    if (!selectedMessageId && messages.length > 0) {
      const firstUnread = messages.find(msg => !msg.isRead)
      if (firstUnread) {
        setSelectedMessageId(firstUnread.id)
      } else {
        setSelectedMessageId(messages[0].id)
      }
    }
  }, [messages, selectedMessageId])

  return (
    <div className="container py-10 m:max-w-[1200px] m-auto">
      {/* Breadcrumb Navigation */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/dashboard/athlete">Dashboard</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Mesaje de la susținători</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <MessageSquare className="h-8 w-8 text-primaryOrange" />
          <h1 className="mb-0">Mesaje de la susținători</h1>
          {unreadCount > 0 && (
            <Badge className="bg-primaryOrange">
              {unreadCount} {unreadCount === 1 ? 'nou' : 'noi'}
            </Badge>
          )}
        </div>
        <h3>Conectează-te cu comunitatea ta și răspunde la mesaje pentru a menține angajamentul susținătorilor.</h3>
      </div>

      {/* Filter Controls */}
      <div className="flex items-center gap-4 mb-6">
        <Button
          variant={showUnreadOnly ? "outline" : "default"}
          size="sm"
          onClick={() => setShowUnreadOnly(false)}
          className="flex items-center gap-2"
        >
          <Filter className="h-4 w-4" />
          Toate ({messages.length})
        </Button>
        <Button
          variant={showUnreadOnly ? "default" : "outline"}
          size="sm"
          onClick={() => setShowUnreadOnly(true)}
          className="flex items-center gap-2"
        >
          <Filter className="h-4 w-4" />
          Necitite ({unreadCount})
        </Button>
      </div>

      {/* Main Content Grid */}
      <div className="grid l:grid-cols-3 gap-6">
        {/* Messages List - Left Column */}
        <div className="l:col-span-1">
          <div className="sticky top-6">
            <h4 className="font-medium mb-4 flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primaryOrange" />
              {showUnreadOnly ? 'Mesaje necitite' : 'Toate mesajele'}
            </h4>
            <MessageList
              messages={messages}
              selectedMessageId={selectedMessageId}
              onSelectMessage={handleSelectMessage}
              showUnreadOnly={showUnreadOnly}
            />
          </div>
        </div>

        {/* Message Detail & Response - Right Columns */}
        <div className="l:col-span-2 space-y-6">
          {/* Message Detail */}
          <MessageDetail message={selectedMessage} />
          
          {/* Quick Response */}
          <QuickResponses
            selectedMessageId={selectedMessageId}
            onResponseSent={handleResponseSent}
          />
        </div>
      </div>

      {/* Back Button */}
      <div className="flex justify-end mt-8">
        <Button variant="outline" size="lg" asChild>
          <Link href="/dashboard/athlete" className="inline-flex items-center gap-2">
            <ChevronLeft className="w-4 h-4" />
            Înapoi la Dashboard
          </Link>
        </Button>
      </div>
    </div>
  )
}