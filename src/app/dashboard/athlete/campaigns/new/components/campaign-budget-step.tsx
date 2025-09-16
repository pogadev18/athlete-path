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
import { PartnerRecommendation, getPartnerByCostTitle } from '@/lib/specialists'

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
      const partner = getPartnerByCostTitle(need.title.split(' (')[0]) // Remove quantity suffix
      if (partner) {
        quantities[partner.id] = (quantities[partner.id] || 0) + 1
      }
    })

    setPartnerQuantities(quantities)
  }, [])

  const handleQuantityChange = (partner: PartnerRecommendation, newQuantity: number) => {
    setPartnerQuantities({ ...partnerQuantities, [partner.id]: newQuantity })

    // Remove all existing entries for this partner
    const filteredNeeds = data.needs.filter((need) => {
      const baseCostTitle = need.title.split(' (')[0]
      return baseCostTitle !== partner.costTitle
    })

    // Add new entries based on quantity
    const newNeeds = [...filteredNeeds]
    for (let i = 1; i <= newQuantity; i++) {
      const title = newQuantity > 1 ? `${partner.costTitle} (${i}/${newQuantity})` : partner.costTitle
      newNeeds.push({
        title,
        amountCents: partner.amountCents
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
    updateData({
      needs: data.needs.filter((_, i) => i !== index)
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

          {data.needs.map((need, index) => {
            // Check if this is a partner recommendation
            const isPartnerNeed = getPartnerByCostTitle(need.title) !== undefined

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
                      disabled={isPartnerNeed}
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
                      disabled={isPartnerNeed}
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
