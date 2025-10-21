'use client'

import Image from 'next/image'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { PartnerRecommendation, Package } from '@/lib/specialists'
import { Badge } from '@/components/ui/badge'

interface SpecialistInfoDialogProps {
  partner: PartnerRecommendation | null
  package?: Package | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

const categoryLabels: Record<string, string> = {
  specialist: 'Specialist',
  clinic: 'Clinică',
  nutrition: 'Nutriție',
  equipment: 'Echipament',
  training: 'Antrenament',
  other: 'Altele'
}

export function SpecialistInfoDialog({ partner, package: pkg, open, onOpenChange }: SpecialistInfoDialogProps) {
  if (!partner) return null

  // Use package information if provided, otherwise use partner information
  const displayName = pkg ? pkg.name : partner.displayName
  const description = pkg ? (pkg.fullDescription || pkg.description) : partner.description
  const serviceName = pkg ? pkg.name : partner.costTitle
  const amountCents = pkg ? pkg.amountCents : partner.amountCents
  const amountEUR = amountCents / 100

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <h3>Informații despre partener</h3>
          <p>Detalii despre serviciile oferite și experiența profesională</p>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <div className="flex items-start gap-4">
            <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-full">
              <Image src={partner.imageUrl} alt={partner.name} fill className="object-cover" />
            </div>

            <div className="flex-1">
              <h3 className="font-semibold">{partner.displayName}</h3>
              <Badge variant="secondary" className="mt-1">
                {categoryLabels[partner.category]}
              </Badge>
              {partner.label && (
                <div className="mt-1">
                  <Badge variant="outline" className="text-[10px] border-primaryOrange text-primaryOrange">
                    {partner.label}
                  </Badge>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <p className="font-bold text-sm mb-1">Despre</p>
              <p className="text-sm whitespace-pre-line">{description}</p>
            </div>

            <div>
              <p className="font-bold text-sm mb-1">Serviciu oferit</p>
              <p className="text-sm">{serviceName}</p>
            </div>

            <div>
              <p className="font-bold text-sm mb-1">Cost</p>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-primaryOrange">{amountEUR}</span>
                <span className="text-sm">EUR</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t">
            <p className="text-sm text-muted-foreground">
              Acest partener este verificat și recomandat de echipa Athlete Path. Costul va fi adăugat automat la
              bugetul campaniei tale.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
