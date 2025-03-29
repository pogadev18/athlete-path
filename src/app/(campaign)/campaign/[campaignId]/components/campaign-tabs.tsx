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
            Povestea noastră
          </TabsTrigger>
          <TabsTrigger
            value="achievements"
            className="text-lg py-4 px-6 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
          >
            Realizări
          </TabsTrigger>

          <TabsTrigger
            value="media"
            className="text-lg py-4 px-6 data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none"
          >
            Media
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

export const AchievementsTab: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <TabsContent value="achievements" className="pt-6">
    {children}
  </TabsContent>
)

export const MediaTab: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <TabsContent value="media" className="pt-6">
    {children}
  </TabsContent>
)
