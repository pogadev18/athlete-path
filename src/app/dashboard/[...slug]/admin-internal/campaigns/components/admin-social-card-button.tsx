'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Share2 } from 'lucide-react'
import { AdminSocialMediaCampaignCard } from './admin-social-media-campaign-card'

interface AdminSocialCardButtonProps {
  campaignId: string
  disabled?: boolean
}

export function AdminSocialCardButton({ campaignId, disabled = false }: AdminSocialCardButtonProps) {
  const [socialCardOpen, setSocialCardOpen] = useState(false)

  const handleOpenSocialCard = () => {
    setSocialCardOpen(true)
  }

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        className="bg-primaryTurcoaz/10 border-primaryTurcoaz text-primaryTurcoaz hover:bg-primaryTurcoaz hover:text-white"
        onClick={handleOpenSocialCard}
        disabled={disabled}
      >
        <Share2 className="h-4 w-4 mr-2" />
        <span className="text-sm">Generează social card</span>
      </Button>

      <AdminSocialMediaCampaignCard
        campaignId={campaignId}
        open={socialCardOpen}
        onOpenChange={setSocialCardOpen}
      />
    </>
  )
}