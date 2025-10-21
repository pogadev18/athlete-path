'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Info, Minus, Plus } from 'lucide-react'
import { PartnerRecommendation, Package, getActivePartners, createCompositeKey } from '@/lib/specialists'
import { cn } from '@/lib/utils'
import { SpecialistInfoDialog } from './specialist-info-dialog'

interface SpecialistRecommendationsProps {
  partnerQuantities: Record<string, number>
  onQuantityChange: (partner: PartnerRecommendation, quantity: number, packageId?: string) => void
  className?: string
}

export function SpecialistRecommendations({
  partnerQuantities,
  onQuantityChange,
  className
}: SpecialistRecommendationsProps) {
  const [selectedInfo, setSelectedInfo] = useState<{ partner: PartnerRecommendation; package?: Package } | null>(null)
  const partners = getActivePartners()

  if (partners.length === 0) {
    return null
  }

  // Create a flat list of items to render (partners without packages + individual packages)
  const renderItems: Array<{
    type: 'partner' | 'package'
    partner: PartnerRecommendation
    package?: Package
    compositeKey: string
  }> = []

  partners.forEach((partner) => {
    if (partner.packages && partner.packages.length > 0) {
      // If partner has packages, add each package as a separate item
      partner.packages.forEach((pkg) => {
        renderItems.push({
          type: 'package',
          partner,
          package: pkg,
          compositeKey: createCompositeKey(partner.id, pkg.id)
        })
      })
    } else {
      // If partner has no packages, add the partner itself
      renderItems.push({
        type: 'partner',
        partner,
        compositeKey: createCompositeKey(partner.id)
      })
    }
  })

  return (
    <div className={cn('space-y-4', className)}>
      <div>
        <h3>Recomandări de la Athlete Path</h3>
        <p className="mt-1">Adaugă servicii profesionale recomandate de noi pentru succesul tău sportiv.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {renderItems.map((item) => {
          const { type, partner, package: pkg, compositeKey } = item
          const quantity = partnerQuantities[compositeKey] || 0

          // Determine display values based on type
          const displayName = type === 'package' && pkg ? pkg.name : partner.displayName
          const description = type === 'package' && pkg ? pkg.description : partner.description
          const amountCents = type === 'package' && pkg ? pkg.amountCents : partner.amountCents
          const amountEUR = amountCents / 100
          const totalAmount = amountEUR * quantity
          const unitLabel = type === 'package' ? 'pachet' : 'ședință'
          const pluralUnitLabel = type === 'package' ? 'pachete' : 'ședințe'

          const handleDecrease = () => {
            const newQuantity = Math.max(0, quantity - 1)
            onQuantityChange(partner, newQuantity, pkg?.id)
          }

          const handleIncrease = () => {
            const newQuantity = quantity + 1
            onQuantityChange(partner, newQuantity, pkg?.id)
          }

          return (
            <Card
              key={compositeKey}
              className={cn('relative transition-all duration-200', quantity > 0 && 'ring-2 ring-primaryOrange')}
            >
              <CardContent className="p-4">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-full">
                      <Image src={partner.imageUrl} alt={partner.name} fill className="object-cover" />
                    </div>

                    <div className="flex-1">
                      <p className="font-bold">{displayName}</p>
                      {partner.label && (
                        <div className="mt-1">
                          <span className="inline-block text-[10px] px-2 py-0.5 rounded-full border border-primaryOrange text-primaryOrange bg-orange-50">
                            {partner.label}
                          </span>
                        </div>
                      )}
                      <p className="text-sm line-clamp-2 mt-1">{description}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <div className="flex items-baseline gap-1">
                        <span className="text-lg font-bold text-primaryOrange">{amountEUR}</span>
                        <span className="text-xs">EUR / {unitLabel}</span>
                      </div>
                      {quantity > 0 && (
                        <div className="flex items-baseline gap-1 mt-1">
                          <span className="text-sm font-semibold">Total: {totalAmount}</span>
                          <span className="text-xs">EUR</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedInfo({ partner, package: pkg })}
                      >
                        <Info className="h-4 w-4 mr-1" />
                        Detalii
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-3 pt-2 border-t">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleDecrease}
                      disabled={quantity === 0}
                      className="h-8 w-8 p-0"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>

                    <div className="min-w-[60px] text-center">
                      <span className="text-lg font-semibold">{quantity}</span>
                      <div className="text-xs text-muted-foreground">
                        {quantity === 1 ? unitLabel : pluralUnitLabel}
                      </div>
                    </div>

                    <Button type="button" variant="outline" size="sm" onClick={handleIncrease} className="h-8 w-8 p-0">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <SpecialistInfoDialog
        partner={selectedInfo?.partner || null}
        package={selectedInfo?.package}
        open={!!selectedInfo}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedInfo(null)
          }
        }}
      />
    </div>
  )
}
