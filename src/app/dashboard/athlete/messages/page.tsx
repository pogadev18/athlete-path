'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ChevronLeft, MessageSquare, Settings, Zap } from 'lucide-react'

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '@/components/ui/breadcrumb'

import { MessageList } from './components/message-list'
import { QuickResponses } from './components/quick-responses'
import { Message } from './mock-data'

export default function MessagesPage() {
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)

  const handleReplyToMessage = (message: Message) => {
    setSelectedMessage(message)
    // Scroll to quick responses section
    document.getElementById('quick-responses')?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    })
  }

  return (
    <div className="container py-4 s:py-6 m:py-10 max-w-[1000px] mx-auto px-4 s:px-6">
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
      <div className="mb-6 m:mb-8">
        <h1 className="mb-2 m:mb-3 flex flex-col s:flex-row items-start s:items-center gap-2 s:gap-3 text-2xl s:text-3xl">
          <MessageSquare className="h-6 w-6 s:h-8 s:w-8 text-primaryOrange flex-shrink-0" />
          <span>Mesaje de la susținători</span>
        </h1>
        <h3 className="text-base s:text-lg leading-relaxed">Citește mesajele de la fanii tăi și răspunde pentru a-i ține angajați în comunitatea ta</h3>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="messages" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6 m:mb-8">
          <TabsTrigger value="messages" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Mesaje
          </TabsTrigger>
          <TabsTrigger value="responses" className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Răspunsuri rapide
          </TabsTrigger>
        </TabsList>

        <TabsContent value="messages">
          <MessageList onReplyToMessage={handleReplyToMessage} />
        </TabsContent>

        <TabsContent value="responses" id="quick-responses">
          <QuickResponses />
        </TabsContent>
      </Tabs>

      {/* Back Button */}
      <div className="flex justify-center s:justify-end mt-6 m:mt-8">
        <Button variant="outline" size="lg" asChild className="w-full s:w-auto">
          <Link href="/dashboard/athlete" className="inline-flex items-center gap-2">
            <ChevronLeft className="w-4 h-4" />
            Înapoi la Dashboard
          </Link>
        </Button>
      </div>
    </div>
  )
}