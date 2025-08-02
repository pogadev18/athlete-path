'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { Info } from 'lucide-react'
import { PartnerRecommendation, getActivePartners } from '@/lib/specialists'
import { cn } from '@/lib/utils'
import { SpecialistInfoDialog } from './specialist-info-dialog'

interface SpecialistRecommendationsProps {
  selectedPartners: string[]
  onTogglePartner: (partner: PartnerRecommendation, isSelected: boolean) => void
  className?: string
}

export function SpecialistRecommendations({
  selectedPartners,
  onTogglePartner,
  className
}: SpecialistRecommendationsProps) {
  const [selectedPartnerForInfo, setSelectedPartnerForInfo] = useState<PartnerRecommendation | null>(null)
  const partners = getActivePartners()

  if (partners.length === 0) {
    return null
  }

  return (
    <div className={cn('space-y-4', className)}>
      <div>
        <h3 className="text-lg font-semibold">Recomandări de la Athlete Path</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Adaugă servicii profesionale recomandate de noi pentru succesul tău sportiv
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {partners.map((partner) => {
          const isSelected = selectedPartners.includes(partner.id)
          const amountEUR = partner.amountCents / 100

          return (
            <Card
              key={partner.id}
              className={cn('relative transition-all duration-200', isSelected && 'ring-2 ring-primaryOrange')}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id={`partner-${partner.id}`}
                    checked={isSelected}
                    onCheckedChange={(checked) => {
                      onTogglePartner(partner, checked as boolean)
                    }}
                    className="mt-1"
                  />

                  <div className="flex-1 space-y-3">
                    <label htmlFor={`partner-${partner.id}`} className="flex items-start gap-3 cursor-pointer">
                      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-full">
                        <Image src={partner.imageUrl} alt={partner.name} fill className="object-cover" />
                      </div>

                      <div className="flex-1">
                        <p className="font-bold">{partner.displayName}</p>
                        <p className="text-sm line-clamp-2 mt-1">{partner.description}</p>
                      </div>
                    </label>

                    <div className="flex items-center justify-between">
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-bold text-primaryOrange">{amountEUR}</span>
                        <span className="text-sm">EUR</span>
                      </div>

                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedPartnerForInfo(partner)}
                      >
                        <Info className="h-4 w-4 mr-1" />
                        Detalii
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <SpecialistInfoDialog
        partner={selectedPartnerForInfo}
        open={!!selectedPartnerForInfo}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedPartnerForInfo(null)
          }
        }}
      />
    </div>
  )
}
