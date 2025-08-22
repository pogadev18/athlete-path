'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { format } from 'date-fns'
import { ro } from 'date-fns/locale'
import { CampaignFormData } from './campaign-creation-form'

interface CampaignReviewStepProps {
  data: CampaignFormData
  onBack: () => void
  onSubmit: () => void
  isSubmitting: boolean
}

export function CampaignReviewStep({ data, onBack, onSubmit, isSubmitting }: CampaignReviewStepProps) {
  const [agreedToTerms, setAgreedToTerms] = useState(false)

  const totalAmountEUR = data.needs.reduce((sum, need) => sum + need.amountCents, 0) / 100
  const platformFeeEUR = totalAmountEUR * 0.2
  const totalForSupportersEUR = totalAmountEUR + platformFeeEUR

  const campaignDuration = Math.ceil((data.endDate.getTime() - data.startDate.getTime()) / (1000 * 60 * 60 * 24))

  const handleSubmit = () => {
    if (agreedToTerms) {
      onSubmit()
    }
  }

  return (
    <Card>
      <CardHeader>
        <h3>Revizuire și trimitere</h3>
        <p>Verifică toate detaliile campaniei înainte de trimiterea ei spre aprobare.</p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Campaign Overview */}
        <div className="space-y-4">
          <h3 className="font-semibold">Detalii Campanie</h3>

          <div className="grid grid-cols-1 m:grid-cols-2 gap-4">
            <div className="m:col-span-2">
              <Label className="text-sm font-medium text-muted-foreground">Titlu campanie</Label>
              <p className="mt-1 text-lg font-semibold">{data.title}</p>
            </div>

            <div className="m:col-span-2">
              <Label className="text-sm font-medium text-muted-foreground">Descriere</Label>
              <p className="mt-1">{data.objective}</p>
            </div>

            <div>
              <Label className="text-sm font-medium text-muted-foreground">Durata</Label>
              <p className="mt-1">{campaignDuration} zile</p>
            </div>

            <div>
              <Label className="text-sm font-medium text-muted-foreground">Data de început</Label>
              <p className="mt-1">{format(data.startDate, 'PPP', { locale: ro })}</p>
            </div>

            <div>
              <Label className="text-sm font-medium text-muted-foreground">Data de sfârșit</Label>
              <p className="mt-1">{format(data.endDate, 'PPP', { locale: ro })}</p>
            </div>
          </div>
        </div>

        <Separator />

        {/* Budget Breakdown */}
        <div className="space-y-4">
          <h3 className="font-semibold">Detalii buget</h3>

          <div className="space-y-3">
            {data.needs.map((need, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-md gap-5">
                <p>{need.title}</p>
                <p className="font-medium">{(need.amountCents / 100).toFixed(0)} EUR</p>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Financial Summary */}
        <div className="space-y-4">
          <h3 className="font-semibold">Rezumat Financiar</h3>

          <div className="space-y-2">
            <div className="flex justify-between">
              <p>Obiectivul tău:</p>
              <p className="font-medium">{totalAmountEUR.toFixed(0)} EUR</p>
            </div>
            <div className="flex justify-between">
              <p>Taxa platformei (20%):</p>
              <p className="font-medium">{platformFeeEUR.toFixed(0)} EUR</p>
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-lg">
              <p>Total pentru susținători:</p>
              <p>{totalForSupportersEUR.toFixed(0)} EUR</p>
            </div>
          </div>

          <div className="bg-orange-50 p-4 rounded-lg">
            <p className="text-sm">
              <strong>Notă:</strong> Susținătorii vor vedea suma totală de {totalForSupportersEUR.toFixed(0)} EUR care
              include taxa platformei de 20%. Tu vei primi {totalAmountEUR.toFixed(0)} EUR dacă campania este finalizată
              cu succes.
            </p>
          </div>
        </div>

        <Separator />

        {/* Terms and Conditions */}
        <div className="space-y-4">
          <h3 className="font-semibold">Termeni și Condiții</h3>

          <div className="flex items-start space-x-2">
            <Checkbox
              id="terms"
              checked={agreedToTerms}
              onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)}
            />
            <Label htmlFor="terms" className="leading-4">
              Confirm că am citit și sunt de acord cu{' '}
              <a href="/terms-of-service" target="_blank" className="text-primaryOrange hover:underline">
                Termenii și Condițiile
              </a>{' '}
              platformei și că am luat la cunoștință{' '}
              <a href="/privacy" target="_blank" className="text-primaryOrange hover:underline">
                Politica
              </a>{' '}
              privind protecția datelor cu caracter personal.
            </Label>
          </div>

          <div className="bg-orange-50 p-4 rounded-lg">
            <p className="text-sm">
              <strong>Info:</strong> Campania va fi salvată dar nu și trimisă spre aprobare. După ce salvezi această
              campanie, o mai poți modifica dacă dorești. Când ești pregătit/pregătită, o poți trimite spre aprobare.
              Aceasta va fi revizuită de echipa noastră. Vei primi un email cu statusul campaniei în maxim 48 de ore.
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button variant="outline" onClick={onBack} disabled={isSubmitting}>
            Înapoi
          </Button>
          <Button onClick={handleSubmit} disabled={!agreedToTerms || isSubmitting}>
            {isSubmitting ? 'Se salvează...' : 'Salvează'}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
