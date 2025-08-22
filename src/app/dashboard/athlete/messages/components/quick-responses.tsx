'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { quickResponseTemplates } from '../mock-data'
import { Copy, Edit2, Send } from 'lucide-react'

export function QuickResponses() {
  const [customMessage, setCustomMessage] = useState('')

  const handleTemplateSelect = (template: string) => {
    setCustomMessage(template)
  }

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const handleSendMessage = () => {
    // Mock sending message
    alert('Mesaj trimis! (funcționalitate mock)')
    setCustomMessage('')
  }

  return (
    <div className="space-y-4 s:space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg s:text-xl">
            <Edit2 className="h-4 w-4 s:h-5 s:w-5 text-primaryOrange" />
            Răspunsuri rapide
          </CardTitle>
          <CardDescription className="text-sm s:text-base">
            Selectează un șablon pre-scris sau personalizează-l pentru a răspunde rapid susținătorilor tăi
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 s:gap-4 grid-cols-1 2s:grid-cols-2 l:grid-cols-3">
            {quickResponseTemplates.map((template) => (
              <Card
                key={template.id}
                className="cursor-pointer transition-all hover:shadow-md border-2 hover:border-primaryOrange/30"
                onClick={() => handleTemplateSelect(template.template)}
              >
                <CardContent className="p-3 s:p-4">
                  <div className="mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {template.title}
                    </Badge>
                  </div>
                  <p className="text-xs s:text-sm text-muted-foreground line-clamp-3">
                    {template.template}
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="mt-2 p-0 h-auto text-primaryOrange hover:text-primaryOrange/80 text-xs s:text-sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleCopyToClipboard(template.template)
                    }}
                  >
                    <Copy className="h-3 w-3 mr-1" />
                    Copiază
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg s:text-xl">Personalizează mesajul</CardTitle>
          <CardDescription className="text-sm s:text-base">
            Editează șablonul selectat sau scrie un mesaj complet nou
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Scrie mesajul tău aici..."
            value={customMessage}
            onChange={(e) => setCustomMessage(e.target.value)}
            rows={6}
            className="resize-none text-sm s:text-base"
          />
          <div className="flex flex-col s:flex-row s:justify-between s:items-center gap-3">
            <p className="text-xs s:text-sm text-muted-foreground">
              {customMessage.length} caractere
            </p>
            <div className="flex flex-col s:flex-row gap-2 w-full s:w-auto">
              <Button
                variant="outline"
                onClick={() => {
                  setCustomMessage('')
                }}
                disabled={!customMessage}
                size="sm"
                className="text-sm"
              >
                Resetează
              </Button>
              <Button
                onClick={handleSendMessage}
                disabled={!customMessage.trim()}
                className="bg-primaryOrange hover:bg-primaryOrange/90"
                size="sm"
              >
                <Send className="h-3 w-3 s:h-4 s:w-4 mr-2" />
                Trimite mesaj
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}