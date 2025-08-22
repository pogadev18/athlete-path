'use client'

import { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Info } from 'lucide-react'
import { Alert } from '@/components/ui/alert'
import { RecentDonations } from './recent-donations'
import { TopSupporters } from './top-supporters'
import { CampaignSelection } from './campaign-selection'
import type { Campaign } from '@/db/schema'

interface SupportersTabsProps {
  relevantCampaigns: Campaign[]
  selectedCampaignId: string | undefined
  campaignDetails: any
  recentDonations: any[]
  topSupporters: any[]
}

export function SupportersTabs({
  relevantCampaigns,
  selectedCampaignId,
  campaignDetails,
  recentDonations,
  topSupporters
}: SupportersTabsProps) {
  const [selectedTab, setSelectedTab] = useState(
    relevantCampaigns.length > 0 ? 'campaign-info' : 'overview'
  )

  return (
    <Tabs value={selectedTab} onValueChange={setSelectedTab} className="mt-8">
      {/* Desktop: Horizontal tabs */}
      <div className="hidden sm:block">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Informații generale</TabsTrigger>
          <TabsTrigger value="campaign-info">Informații campanii</TabsTrigger>
          <TabsTrigger value="supporters">Top susținători</TabsTrigger>
        </TabsList>
      </div>

      {/* Mobile: Vertical tabs */}
      <div className="block sm:hidden space-y-2 mb-6">
        <button
          onClick={() => setSelectedTab('overview')}
          className={`
            w-full text-left px-4 py-3 rounded-lg border transition-colors duration-200
            ${
              selectedTab === 'overview'
                ? 'bg-primary/5 border-primaryOrange text-primaryOrange'
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
            }
          `}
        >
          <span className="font-medium">Informații generale</span>
        </button>
        <button
          onClick={() => setSelectedTab('campaign-info')}
          className={`
            w-full text-left px-4 py-3 rounded-lg border transition-colors duration-200
            ${
              selectedTab === 'campaign-info'
                ? 'bg-primary/5 border-primaryOrange text-primaryOrange'
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
            }
          `}
        >
          <span className="font-medium">Informații campanii</span>
        </button>
        <button
          onClick={() => setSelectedTab('supporters')}
          className={`
            w-full text-left px-4 py-3 rounded-lg border transition-colors duration-200
            ${
              selectedTab === 'supporters'
                ? 'bg-primary/5 border-primaryOrange text-primaryOrange'
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
            }
          `}
        >
          <span className="font-medium">Top susținători</span>
        </button>
      </div>

      <TabsContent value="overview" className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* <SupporterGrowthChart data={growthData} /> */}
          <RecentDonations donations={recentDonations} />
        </div>
      </TabsContent>

      <TabsContent value="campaign-info" className="space-y-6">
        <CampaignSelection 
          relevantCampaigns={relevantCampaigns} 
          selectedCampaignId={selectedCampaignId} 
          campaignDetails={campaignDetails} 
        />
      </TabsContent>

      <TabsContent value="supporters" className="space-y-6">
        <TopSupporters supporters={topSupporters} />
      </TabsContent>
    </Tabs>
  )
}