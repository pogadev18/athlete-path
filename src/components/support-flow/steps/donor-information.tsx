'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AthleteAvatarProfile } from '../components/athlete-avatar-profile'
import { ArrowLeft, User, MessageCircle } from 'lucide-react'
import type { AthleteInfo } from '@/app/athletes/[id]/campaigns/components/hero-campaign'

type DonorInformationProps = {
  campaign: AthleteInfo
  amount: number
  onBack: () => void
  onContinue: (donorInfo: { donorDisplayName?: string; isAnonymous: boolean; supportMessage?: string }) => void
}

export const DonorInformation: React.FC<DonorInformationProps> = ({ campaign, amount, onBack, onContinue }) => {
  const [donorDisplayName, setDonorDisplayName] = useState('')
  const [isAnonymous, setIsAnonymous] = useState(false)
  const [supportMessage, setSupportMessage] = useState('')
  const [showValidationError, setShowValidationError] = useState(false)

  const isFormValid = () => {
    // If anonymous, validation always passes
    if (isAnonymous) return true

    // If not anonymous, display name is required
    return donorDisplayName.trim().length > 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Check validation
    if (!isFormValid()) {
      setShowValidationError(true)
      return
    }

    // Clear any validation errors
    setShowValidationError(false)

    onContinue({
      donorDisplayName: isAnonymous ? undefined : donorDisplayName.trim() || undefined,
      isAnonymous,
      supportMessage: supportMessage.trim() || undefined
    })
  }

  return (
    <div className="flex flex-col h-full">
      {/* Fixed Header */}
      <div className="sticky top-0 bg-white py-5 border-b">
        <button onClick={onBack} className="flex items-center hover:text-gray-800 mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Înapoi
        </button>

        {/* Athlete Mini Profile */}
        <AthleteAvatarProfile
          imageSrc={campaign.athleteImageSrc}
          imageAlt={campaign.athleteImageAlt}
          name={campaign.athleteName}
          sport={campaign.athleteSport}
        />
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto py-6">
        <div className="space-y-6">
          {/* Amount Summary */}
          <Card className="border-primaryOrange/20 bg-orange-50/50">
            <CardContent className="p-4">
              <div className="text-center">
                <h3 className="text-primaryOrange mb-1">{amount.toLocaleString()} EUR</h3>
                <p>Suma ta de susținere</p>
              </div>
            </CardContent>
          </Card>

          {/* Fee Transparency */}
          <div className="px-3 py-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="space-y-2">
              <p className="font-bold">Transparență completă:</p>
              <div className="flex justify-between items-center">
                <span>Pentru sportiv ({campaign.athleteName}):</span>
                <span className="font-bold">{(amount * 0.8).toLocaleString()} EUR (80%)</span>
              </div>
              <div className="flex justify-between items-center">
                <span>Pentru dezvoltarea platformei:</span>
                <span className="font-bold">{(amount * 0.2).toLocaleString()} EUR (20%)</span>
              </div>
              <p className="text-sm mt-3 leading-relaxed">
                Taxa de 20% ne ajută să dezvoltăm platforma, să acoperim costurile operaționale și să promovăm proiectul
                pentru a atrage mai mulți atleți și susținători.
              </p>
            </div>
          </div>

          {/* Donor Information Form */}
          <div>
            <div>
              <h3 className="flex items-center gap-2">Personalizează susținerea</h3>
              <p>
                Ajută-ne să facem această experiență mai personală și lasă, dacă dorești, un scurt mesaj de susținere.
              </p>
            </div>
            <div className="px-2">
              <form onSubmit={handleSubmit}>
                {/* Anonymous Checkbox */}
                <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                  <Checkbox
                    id="anonymous"
                    checked={isAnonymous}
                    onCheckedChange={(checked) => {
                      setIsAnonymous(checked === true)
                      // Clear validation errors when switching to anonymous
                      if (checked && showValidationError) {
                        setShowValidationError(false)
                      }
                    }}
                  />
                  <Label htmlFor="anonymous" className="text-sm font-medium">
                    Vreau să susțin anonim
                  </Label>
                </div>

                {/* Display Name */}
                {!isAnonymous && (
                  <div className="mt-5">
                    <Label htmlFor="displayName" className="flex items-center gap-2 mb-2">
                      <User className="h-4 w-4" />
                      Cum vrei să fii afișat în lista de susținători? <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="displayName"
                      type="text"
                      value={donorDisplayName}
                      onChange={(e) => {
                        setDonorDisplayName(e.target.value)
                        // Clear validation error when user starts typing
                        if (showValidationError) {
                          setShowValidationError(false)
                        }
                      }}
                      placeholder="ex: Ana M., Ionuț Popescu, etc."
                      maxLength={50}
                      className={showValidationError && !isFormValid() ? 'border-red-500 focus:border-red-500' : ''}
                      required
                    />
                    {showValidationError && !isFormValid() && (
                      <p className="text-sm text-red-600 mt-1">
                        Te rugăm să introduci cum vrei să fii afișat în lista de susținători
                      </p>
                    )}
                    <p className="text-sm text-gray-500 mt-1">Numele tău va fi afișat public pe pagina campaniei</p>
                  </div>
                )}

                {/* Support Message */}
                <div className="my-5">
                  <Label htmlFor="supportMessage" className="flex items-center gap-2 mb-2">
                    <MessageCircle className="h-4 w-4" />
                    Mesaj de susținere pentru {campaign.athleteName} (opțional)
                  </Label>
                  <Textarea
                    id="supportMessage"
                    value={supportMessage}
                    onChange={(e) => setSupportMessage(e.target.value)}
                    placeholder="ex: Mult succes la competiție! Continuă să muncești din greu!"
                    maxLength={200}
                    rows={3}
                  />
                  <p className="text-xs text-gray-500 mt-2">{supportMessage.length}/200 caractere</p>
                </div>

                {/* Privacy Note */}
                <div className="p-3 bg-blue-50 rounded-md border border-blue-200">
                  <p className="text-sm">
                    <strong>Confidențialitate:</strong> Mesajul tău va fi vizibil pe pagina campaniei. Dacă alegi să
                    susții anonim, nu va fi afișat numele tău.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Footer */}
      <div className="sticky bottom-0 px-6 py-5 bg-white border-t border-gray-300">
        <Button
          onClick={handleSubmit}
          disabled={!isFormValid()}
          className="w-full bg-primaryOrange hover:bg-orange-700 text-white font-medium disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          Continuă la plată
        </Button>
        {!isFormValid() && !isAnonymous && (
          <p className="text-sm text-gray-600 text-center mt-2">Completează numele pentru a continua</p>
        )}
      </div>
    </div>
  )
}
