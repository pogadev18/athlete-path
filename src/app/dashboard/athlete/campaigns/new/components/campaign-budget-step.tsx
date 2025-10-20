'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Trash2, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CampaignFormData } from './campaign-creation-form'
import { SpecialistRecommendations } from '@/components/campaign/specialist-recommendations'
import {
  PartnerRecommendation,
  getPartnerAndPackageByName,
  getActivePartners,
  getPackageFromPartner,
  createCompositeKey,
  parseCompositeKey
} from '@/lib/specialists'

interface CampaignBudgetStepProps {
  data: CampaignFormData
  updateData: (updates: Partial<CampaignFormData>) => void
  onNext: () => void
  onBack: () => void
}

export function CampaignBudgetStep({ data, updateData, onNext, onBack }: CampaignBudgetStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [partnerQuantities, setPartnerQuantities] = useState<Record<string, number>>({})

  // On component mount, calculate quantities from existing needs
  useEffect(() => {
    const quantities: Record<string, number> = {}

    data.needs.forEach((need) => {
      // Remove quantity suffix pattern like " (1/2)", " (2/3)", etc. from the end
      const baseTitle = need.title.replace(/ \(\d+\/\d+\)$/, '')
      const result = getPartnerAndPackageByName(baseTitle)

      if (result) {
        const { partner, package: pkg } = result
        const compositeKey = createCompositeKey(partner.id, pkg?.id)
        quantities[compositeKey] = (quantities[compositeKey] || 0) + 1
      }
    })

    setPartnerQuantities(quantities)
  }, [])

  const handleQuantityChange = (partner: PartnerRecommendation, newQuantity: number, packageId?: string) => {
    const compositeKey = createCompositeKey(partner.id, packageId)
    setPartnerQuantities({ ...partnerQuantities, [compositeKey]: newQuantity })

    // Get the appropriate title and amount
    let costTitle: string
    let amountCents: number

    if (packageId && partner.packages) {
      const pkg = getPackageFromPartner(partner, packageId)
      if (pkg) {
        costTitle = pkg.name
        amountCents = pkg.amountCents
      } else {
        costTitle = partner.costTitle
        amountCents = partner.amountCents
      }
    } else {
      costTitle = partner.costTitle
      amountCents = partner.amountCents
    }

    // Remove all existing entries for this specific partner-package combination
    const filteredNeeds = data.needs.filter((need) => {
      // Remove quantity suffix pattern like " (1/2)", " (2/3)", etc. from the end
      const baseCostTitle = need.title.replace(/ \(\d+\/\d+\)$/, '')
      // Only remove if it exactly matches this costTitle
      return baseCostTitle !== costTitle
    })

    // Add new entries based on quantity
    const newNeeds = [...filteredNeeds]
    for (let i = 1; i <= newQuantity; i++) {
      const title = newQuantity > 1 ? `${costTitle} (${i}/${newQuantity})` : costTitle
      newNeeds.push({
        title,
        amountCents
      })
    }

    updateData({ needs: newNeeds })
  }

  const addBudgetItem = () => {
    updateData({
      needs: [...data.needs, { title: '', amountCents: 0 }]
    })
  }

  const removeBudgetItem = (index: number) => {
    const removedNeed = data.needs[index]
    // Remove quantity suffix pattern like " (1/2)", " (2/3)", etc. from the end
    const baseTitle = removedNeed.title.replace(/ \(\d+\/\d+\)$/, '')
    const result = getPartnerAndPackageByName(baseTitle)

    // Update needs
    const updatedNeeds = data.needs.filter((_, i) => i !== index)
    updateData({ needs: updatedNeeds })

    // If it's a partner need, recalculate quantities
    if (result) {
      const { partner, package: pkg } = result
      const compositeKey = createCompositeKey(partner.id, pkg?.id)

      const remainingQuantity = updatedNeeds.filter((need) => {
        const needBaseTitle = need.title.replace(/ \(\d+\/\d+\)$/, '')
        return needBaseTitle === baseTitle
      }).length

      setPartnerQuantities({
        ...partnerQuantities,
        [compositeKey]: remainingQuantity
      })
    }
  }

  const removePartnerSessions = (compositeKey: string) => {
    const { partnerId, packageId } = parseCompositeKey(compositeKey)
    const partner = getActivePartners().find((p) => p.id === partnerId)
    if (!partner) return

    // Get the cost title for this specific partner-package combination
    let costTitle: string
    if (packageId && partner.packages) {
      const pkg = getPackageFromPartner(partner, packageId)
      costTitle = pkg?.name || partner.costTitle
    } else {
      costTitle = partner.costTitle
    }

    // Remove all sessions for this specific partner-package combination
    const filteredNeeds = data.needs.filter((need) => {
      // Remove quantity suffix pattern like " (1/2)", " (2/3)", etc. from the end
      const baseTitle = need.title.replace(/ \(\d+\/\d+\)$/, '')
      return baseTitle !== costTitle
    })

    updateData({ needs: filteredNeeds })

    // Reset quantity to 0 for this composite key
    setPartnerQuantities({
      ...partnerQuantities,
      [compositeKey]: 0
    })
  }

  const updateBudgetItem = (index: number, field: 'title' | 'amountCents', value: string | number) => {
    const updatedNeeds = data.needs.map((need, i) => {
      if (i === index) {
        return { ...need, [field]: value }
      }
      return need
    })
    updateData({ needs: updatedNeeds })
  }

  const validateStep = () => {
    const newErrors: Record<string, string> = {}

    if (data.needs.length === 0) {
      newErrors.needs = 'Trebuie să adaugi cel puțin un cost'
    } else if (data.needs.length > 10) {
      newErrors.needs = 'Maxim 10 costuri sunt permise'
    }

    data.needs.forEach((need, index) => {
      if (!need.title.trim()) {
        newErrors[`title-${index}`] = 'Titlul este obligatoriu'
      } else if (need.title.length > 255) {
        newErrors[`title-${index}`] = 'Titlul este prea lung'
      }

      if (need.amountCents <= 0) {
        newErrors[`amount-${index}`] = 'Suma trebuie să fie mai mare decât 0'
      } else if (need.amountCents > 1000000) {
        newErrors[`amount-${index}`] = 'Suma este prea mare'
      }
    })

    const totalAmountCents = data.needs.reduce((sum, need) => sum + need.amountCents, 0)
    if (totalAmountCents < 30000) {
      newErrors.total = 'Trebuie să ai costuri de cel puțin 300 EUR (taxa platformei se calculează separat).'
    } else if (totalAmountCents > 1000000) {
      newErrors.total = 'Suma totală nu poate depăși 10,000 EUR'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep()) {
      onNext()
    }
  }

  // Group needs for display
  const groupNeeds = () => {
    const grouped: Array<{
      type: 'regular' | 'partner'
      partner?: PartnerRecommendation
      need?: { title: string; amountCents: number }
      index?: number
      count?: number
      totalAmount?: number
      indices?: number[]
      compositeKey?: string
    }> = []

    const processed = new Set<number>()

    data.needs.forEach((need, index) => {
      if (processed.has(index)) return

      // Remove quantity suffix pattern like " (1/2)", " (2/3)", etc. from the end
      const baseTitle = need.title.replace(/ \(\d+\/\d+\)$/, '')
      const result = getPartnerAndPackageByName(baseTitle)

      if (result) {
        const { partner, package: pkg } = result
        const compositeKey = createCompositeKey(partner.id, pkg?.id)

        // Find all related sessions for this specific partner-package combination
        const relatedIndices: number[] = []
        let totalAmount = 0

        data.needs.forEach((n, i) => {
          const nBaseTitle = n.title.replace(/ \(\d+\/\d+\)$/, '')
          if (nBaseTitle === baseTitle) {
            relatedIndices.push(i)
            totalAmount += n.amountCents
            processed.add(i)
          }
        })

        grouped.push({
          type: 'partner',
          partner,
          count: relatedIndices.length,
          totalAmount,
          indices: relatedIndices,
          compositeKey
        })
      } else {
        grouped.push({
          type: 'regular',
          need,
          index
        })
        processed.add(index)
      }
    })

    return grouped
  }

  const totalAmountEUR = data.needs.reduce((sum, need) => sum + need.amountCents, 0) / 100
  const platformFeeEUR = totalAmountEUR * 0.2
  const totalForSupportersEUR = totalAmountEUR + platformFeeEUR

  return (
    <Card>
      <CardHeader>
        <h3>Bugetul campaniei</h3>
        <p>Adaugă costurile pentru care ai nevoie de finanțare</p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Budget Items */}
        <div className="space-y-4">
          <div className="flex flex-col 2s:flex-row items-start justify-between gap-3 2s:gap-0 2s:items-center">
            <Label className="text-base font-medium">
              Costuri pentru performanță<span className="text-red-500">*</span>
            </Label>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addBudgetItem}
              disabled={data.needs.length >= 10}
            >
              <Plus className="h-4 w-4 mr-2" />
              Adaugă costuri
            </Button>
          </div>

          {data.needs.length === 0 && (
            <Card className="p-4 text-center text-muted-foreground">
              <p>Nu ai adăugat încă costuri.</p>
              <p className="text-sm">Click pe "Adaugă costuri" pentru a începe.</p>
            </Card>
          )}

          {groupNeeds().map((item, groupIndex) => {
            if (item.type === 'partner' && item.partner && item.count && item.totalAmount && item.indices && item.compositeKey) {
              // Partner sessions - grouped display
              const sessionPrice = item.totalAmount / item.count / 100
              const totalPrice = item.totalAmount / 100
              // Get the actual title from the first need (which could be a package name)
              const displayTitle = item.indices[0] !== undefined ? data.needs[item.indices[0]].title.replace(/ \(\d+\/\d+\)$/, '') : item.partner.costTitle

              // Determine if this is a package or regular partner
              const result = getPartnerAndPackageByName(displayTitle)
              const isPackage = result?.package !== undefined
              const unitLabel = isPackage ? 'pachet' : 'ședință'
              const pluralUnitLabel = isPackage ? 'pachete' : 'ședințe'

              return (
                <Card key={item.compositeKey} className="p-4">
                  <div className="flex flex-col 2s:flex-row items-start gap-4 2s:items-end w-full bg-gray-50 p-2 rounded-md 2s:bg-transparent 2s:p-0 2s:rounded-none">
                    <div className="w-full">
                      <Label>Titlu</Label>
                      <Input value={displayTitle} disabled className="mt-1 w-full 2s:w-full bg-gray-100" />
                    </div>

                    <div className="w-full 2s:w-48">
                      <Label>Detalii</Label>
                      <div className="mt-1 p-2 bg-gray-100 rounded-md text-sm">
                        {item.count} {item.count === 1 ? unitLabel : pluralUnitLabel} × {sessionPrice} EUR = {totalPrice} EUR
                      </div>
                    </div>

                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removePartnerSessions(item.compositeKey!)}
                      className="text-red-500 hover:text-red-600 mt-6"
                    >
                      <Trash2 className="h-15 w-15 2s:w-4 2s:h-4" />
                      <span className="2s:hidden inline-block ml-2">Șterge</span>
                    </Button>
                  </div>
                </Card>
              )
            } else if (item.type === 'regular' && item.need && item.index !== undefined) {
              // Regular budget item
              const need = item.need
              const index = item.index

              return (
                <Card key={index} className="p-4">
                  <div className="flex flex-col 2s:flex-row items-start gap-4 2s:items-end w-full bg-gray-50 p-2 rounded-md 2s:bg-transparent 2s:p-0 2s:rounded-none">
                    <div className="w-full">
                      <Label htmlFor={`title-${index}`}>Titlu</Label>
                      <Input
                        id={`title-${index}`}
                        placeholder="Exemplu: Bilete avion București-Madrid (dus-întors)"
                        value={need.title}
                        onChange={(e) => updateBudgetItem(index, 'title', e.target.value)}
                        className={cn('mt-1 w-full 2s:w-full', errors[`title-${index}`] && 'border-red-500')}
                      />
                      {errors[`title-${index}`] && <p className="text-sm text-red-500">{errors[`title-${index}`]}</p>}
                    </div>

                    <div className="w-full 2s:w-32">
                      <Label htmlFor={`amount-${index}`}>Sumă (EUR)</Label>
                      <Input
                        id={`amount-${index}`}
                        type="number"
                        min="0"
                        max="10000"
                        value={need.amountCents > 0 ? (need.amountCents / 100).toString() : ''}
                        onChange={(e) =>
                          updateBudgetItem(index, 'amountCents', Math.round(parseFloat(e.target.value || '0') * 100))
                        }
                        className={cn('mt-1 w-full 2s:w-auto', errors[`amount-${index}`] && 'border-red-500')}
                      />
                      {errors[`amount-${index}`] && <p className="text-sm text-red-500">{errors[`amount-${index}`]}</p>}
                    </div>

                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeBudgetItem(index)}
                      className="text-red-500 hover:text-red-600 mt-6"
                    >
                      <Trash2 className="h-15 w-15 2s:w-4 2s:h-4" />
                      <span className="2s:hidden inline-block ml-2">Șterge</span>
                    </Button>
                  </div>
                </Card>
              )
            }
            return null
          })}

          {errors.needs && <p className="text-sm text-red-500">{errors.needs}</p>}
        </div>

        {/* Specialist Recommendations */}
        <SpecialistRecommendations
          partnerQuantities={partnerQuantities}
          onQuantityChange={handleQuantityChange}
          className="mt-6"
        />

        {/* Total Summary */}
        {data.needs.length > 0 && (
          <Card className="bg-gray-50">
            <CardHeader>
              <CardTitle className="text-lg">Calculator de taxe</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span>Obiectivul tău:</span>
                <span className="font-medium">{totalAmountEUR.toFixed(2)} EUR</span>
              </div>
              <div className="flex justify-between">
                <span>Taxa platformei (20%):</span>
                <span className="font-medium">{platformFeeEUR.toFixed(2)} EUR</span>
              </div>
              <div className="border-t pt-2">
                <div className="flex justify-between font-bold">
                  <span>Total pentru susținători:</span>
                  <span>{totalForSupportersEUR.toFixed(2)} EUR</span>
                </div>
              </div>
              {errors.total && <p className="font-bold text-red-500">{errors.total}</p>}
            </CardContent>
          </Card>
        )}

        {/* Navigation */}
        <div className="flex justify-between">
          <Button variant="outline" onClick={onBack}>
            Înapoi
          </Button>
          <Button onClick={handleNext}>Continua</Button>
        </div>
      </CardContent>
    </Card>
  )
}
