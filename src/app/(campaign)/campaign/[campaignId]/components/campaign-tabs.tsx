import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'

interface CampaignTabsProps {
  campaignId: string
  defaultTab?: string
  children: React.ReactNode
}

export const CampaignTabs: React.FC<CampaignTabsProps> = ({ campaignId, defaultTab = 'story', children }) => {
  return (
    <Card className="w-full border-0 shadow-sm mt-8">
      <Tabs defaultValue={defaultTab} className="w-full">
        <TabsList className="w-full justify-start border-b rounded-none bg-transparent h-auto p-0">
          <TabsTrigger
            value="story"
            className="text-lg py-4 px-6 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
          >
            Povestea mea
          </TabsTrigger>
          <TabsTrigger
            value="objectives"
            className="text-lg py-4 px-6 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
          >
            Obiective
          </TabsTrigger>
          <TabsTrigger
            value="resources"
            className="text-lg py-4 px-6 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
          >
            Resurse
          </TabsTrigger>
          <TabsTrigger
            value="supporters"
            className="text-lg py-4 px-6 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
          >
            Susținători
          </TabsTrigger>
        </TabsList>
        {children}
      </Tabs>
    </Card>
  )
}

// Create individual tab content components for reusability
export const StoryTab: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <TabsContent value="story" className="pt-6">
    {children}
  </TabsContent>
)

export const ObjectivesTab: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <TabsContent value="objectives" className="pt-6">
    {children}
  </TabsContent>
)

export const ResourcesTab: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <TabsContent value="resources" className="pt-6">
    {children}
  </TabsContent>
)

export const SupportersTab: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <TabsContent value="supporters" className="pt-6">
    {children}
  </TabsContent>
)
