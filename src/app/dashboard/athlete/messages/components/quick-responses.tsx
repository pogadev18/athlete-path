'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Send } from 'lucide-react'
import { useState } from 'react'
import { quickResponseTemplates } from '../data/mock-messages'

interface QuickResponsesProps {
  selectedMessageId: string | null
  onResponseSent: () => void
}

export function QuickResponses({ selectedMessageId, onResponseSent }: QuickResponsesProps) {
  const [responseText, setResponseText] = useState('')
  const [isCustomizing, setIsCustomizing] = useState(false)

  const handleTemplateSelect = (template: string) => {
    setResponseText(template)
    setIsCustomizing(true)
  }

  const handleSendResponse = () => {
    if (!responseText.trim() || !selectedMessageId) return
    
    // Here would be the API call to send the response
    console.log('Sending response:', responseText, 'to message:', selectedMessageId)
    
    // Reset form
    setResponseText('')
    setIsCustomizing(false)
    onResponseSent()
  }

  if (!selectedMessageId) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-muted-foreground text-center">
            Selectează un mesaj pentru a putea răspunde
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Răspunde rapid</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Quick Response Templates */}
        {!isCustomizing && (
          <div className="space-y-3">
            <p className="text-sm font-medium text-muted-foreground">
              Șabloane rapide:
            </p>
            <div className="grid gap-2">
              {quickResponseTemplates.map((template, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="h-auto p-3 text-left text-sm justify-start whitespace-normal"
                  onClick={() => handleTemplateSelect(template)}
                >
                  {template}
                </Button>
              ))}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsCustomizing(true)}
              className="w-full"
            >
              Scrie un mesaj personalizat
            </Button>
          </div>
        )}

        {/* Custom Response Area */}
        {isCustomizing && (
          <div className="space-y-3">
            <Textarea
              placeholder="Scrie răspunsul tău aici..."
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
              className="min-h-[120px] resize-none"
            />
            <div className="flex gap-2">
              <Button
                onClick={handleSendResponse}
                disabled={!responseText.trim()}
                className="flex-1"
              >
                <Send className="h-4 w-4 mr-2" />
                Trimite răspuns
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setIsCustomizing(false)
                  setResponseText('')
                }}
              >
                Anulează
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}