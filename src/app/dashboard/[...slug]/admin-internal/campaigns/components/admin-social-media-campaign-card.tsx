'use client'

import React, { useRef, useState, useEffect } from 'react'
import { Download, Share2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'

interface SocialCardData {
  campaign: {
    id: string
    title: string
    startDate: string
    endDate: string
    daysUntilStart: number
    daysRemaining: number | null
    isRunning: boolean
    athleteName: string
    athleteSlug: string
    athleteSport: string | null
    athleteAge: number | null
  }
  costs: Array<{
    title: string
    amount: number
  }>
  photo: {
    mediaId: string
    url: string
  } | null
  stats: {
    totalAmountCents: number
    supporterCount: number
  }
}

interface AdminSocialMediaCampaignCardProps {
  campaignId: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

const drawDiagonalStripes = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
  // Save current state
  ctx.save()

  // Set color and opacity for stripes
  ctx.fillStyle = '#e84b31'
  ctx.globalAlpha = 0.03

  // Calculate stripe properties
  const stripeWidth = width * 0.08
  const stripeSpacing = width * 0.12
  const angle = (-15 * Math.PI) / 180 // -15 degrees in radians

  // Rotate canvas for diagonal pattern
  ctx.translate(width / 2, height / 2)
  ctx.rotate(angle)
  ctx.translate(-width / 2, -height / 2)

  // Draw the stripes
  for (let x = -width; x < width * 2; x += stripeSpacing) {
    ctx.fillRect(x, -height, stripeWidth, height * 3)
  }

  // Restore canvas state
  ctx.restore()
  ctx.globalAlpha = 1.0
}

const drawImageWithCover = (
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  dx: number,
  dy: number,
  dWidth: number,
  dHeight: number
) => {
  // Calculate aspect ratios
  const imageAspect = image.naturalWidth / image.naturalHeight
  const containerAspect = dWidth / dHeight

  let sx = 0
  let sy = 0
  let sWidth = image.naturalWidth
  let sHeight = image.naturalHeight

  // Determine how to crop the image to fill the container while maintaining aspect ratio
  if (imageAspect > containerAspect) {
    // Image is wider than container - crop sides
    const scaledWidth = image.naturalHeight * containerAspect
    sx = (image.naturalWidth - scaledWidth) / 2
    sWidth = scaledWidth
  } else {
    // Image is taller than container - crop top/bottom
    const scaledHeight = image.naturalWidth / containerAspect
    sy = (image.naturalHeight - scaledHeight) / 2
    sHeight = scaledHeight
  }

  // Draw the cropped and scaled image
  ctx.drawImage(image, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight)
}

export function AdminSocialMediaCampaignCard({ campaignId, open, onOpenChange }: AdminSocialMediaCampaignCardProps) {
  const [cardData, setCardData] = useState<SocialCardData | null>(null)
  const [cardImage, setCardImage] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Assets state
  const [assets, setAssets] = useState({
    fontLoaded: false,
    logoLoaded: false,
    athletePhotoLoaded: false,
    logo: null as HTMLImageElement | null,
    athletePhoto: null as HTMLImageElement | null
  })

  // Load font
  useEffect(() => {
    const loadFont = async () => {
      try {
        const customFont = new FontFace('FunnelSans', 'url(/fonts/FunnelSans-VariableFont_wght.ttf)')
        await customFont.load()
        document.fonts.add(customFont)
        setAssets((prev) => ({ ...prev, fontLoaded: true }))
      } catch (error) {
        console.error('Error loading font:', error)
        setAssets((prev) => ({ ...prev, fontLoaded: true }))
      }
    }
    loadFont()
  }, [])

  // Fetch campaign data when dialog opens
  useEffect(() => {
    if (open && !cardData) {
      fetchCampaignData()
    }
  }, [open, campaignId])

  // Load images when card data is available
  useEffect(() => {
    if (cardData) {
      loadImages()
    }
  }, [cardData])

  const fetchCampaignData = async () => {
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch(`/api/admin/campaigns/${campaignId}/social-card`)

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'A apărut o eroare')
      }

      const data = await response.json()
      console.log('Admin API Response:', data)
      setCardData(data)
    } catch (error: any) {
      console.error('Error fetching campaign data (admin):', error)
      setError(error.message || 'A apărut o eroare la încărcarea datelor')
    } finally {
      setIsLoading(false)
    }
  }

  // Rest of the component logic is identical to the original SocialMediaCampaignCard
  // (loadImages, generateCard, downloadCard functions would be the same)
  const loadImages = async () => {
    if (!cardData) return

    try {
      // Load logo
      const logo = new Image()
      logo.crossOrigin = 'anonymous'
      logo.onload = () => {
        setAssets((prev) => ({ ...prev, logo, logoLoaded: true }))
      }
      logo.src = '/logo_black.svg'

      // Load athlete photo if available
      if (cardData.photo) {
        console.log('Attempting to load photo:', cardData.photo.url)
        const athletePhoto = new Image()
        athletePhoto.crossOrigin = 'anonymous'
        athletePhoto.onload = () => {
          console.log('Photo loaded successfully!')
          setAssets((prev) => ({ ...prev, athletePhoto, athletePhotoLoaded: true }))
        }
        athletePhoto.onerror = (error) => {
          console.error('Error loading athlete photo:', error)
          setAssets((prev) => ({ ...prev, athletePhotoLoaded: true }))
        }
        athletePhoto.src = cardData.photo.url
      } else {
        console.log('No photo data available')
        setAssets((prev) => ({ ...prev, athletePhotoLoaded: true }))
      }
    } catch (error) {
      console.error('Error loading images:', error)
      setAssets((prev) => ({ ...prev, logoLoaded: true, athletePhotoLoaded: true }))
    }
  }

  const generateCard = async () => {
    if (!cardData || !canvasRef.current || !assets.fontLoaded || !assets.logoLoaded || !assets.athletePhotoLoaded) {
      return
    }

    setIsGenerating(true)

    try {
      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      // Set canvas dimensions (Instagram square format)
      canvas.width = 1080
      canvas.height = 1080

      // Clear canvas with white background
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Add subtle diagonal stripes background
      drawDiagonalStripes(ctx, canvas.width, canvas.height)

      // Colors from AthletePath theme
      const primaryTurcoaz = '#4497a0'
      const primaryDark = '#181916'

      // Layout dimensions (60/40 split)
      const leftSectionWidth = canvas.width * 0.6 // 60% for photo
      const rightSectionWidth = canvas.width * 0.4 // 40% for content
      const padding = 40
      const rightSectionX = leftSectionWidth + padding / 2

      // Draw athlete photo or initials (left section) - full height
      const photoWidth = leftSectionWidth - padding
      const photoHeight = canvas.height - padding * 2
      const photoX = padding / 2
      const photoY = padding
      const cornerRadius = 30

      // Create rounded rectangle clipping path for photo
      ctx.save()
      ctx.beginPath()
      ctx.roundRect(photoX, photoY, photoWidth, photoHeight, cornerRadius)
      ctx.clip()

      if (assets.athletePhoto) {
        // Draw athlete photo covering the entire left section with proper aspect ratio
        drawImageWithCover(ctx, assets.athletePhoto, photoX, photoY, photoWidth, photoHeight)
      } else {
        // Draw initials fallback
        ctx.fillStyle = primaryTurcoaz
        ctx.fillRect(photoX, photoY, photoWidth, photoHeight)

        ctx.fillStyle = 'white'
        ctx.font = 'bold 120px FunnelSans, Arial, sans-serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'

        const initials = cardData.campaign.athleteName
          .split(' ')
          .map((name) => name[0])
          .join('')
          .substring(0, 2)
          .toUpperCase()

        ctx.fillText(initials, photoX + photoWidth / 2, photoY + photoHeight / 2)
      }
      ctx.restore()

      // Right section content
      const contentStartX = rightSectionX
      const contentWidth = rightSectionWidth - padding / 2
      let currentY = padding + 40

      // Athlete name
      ctx.fillStyle = primaryDark
      ctx.font = 'bold 45px FunnelSans, Arial, sans-serif'
      ctx.textAlign = 'left'
      ctx.textBaseline = 'top'

      // Wrap athlete name if needed
      const athleteNameWords = cardData.campaign.athleteName.split(' ')
      let athleteNameLine = ''
      for (let i = 0; i < athleteNameWords.length; i++) {
        const testLine = athleteNameLine + athleteNameWords[i] + ' '
        const metrics = ctx.measureText(testLine)
        if (metrics.width > contentWidth - 20 && i > 0) {
          ctx.fillText(athleteNameLine.trim(), contentStartX, currentY)
          athleteNameLine = athleteNameWords[i] + ' '
          currentY += 40
        } else {
          athleteNameLine = testLine
        }
      }
      ctx.fillText(athleteNameLine.trim(), contentStartX, currentY)
      currentY += 60 // Added spacing below athlete name

      // Sport and Age
      const athleteInfo = []
      if (cardData.campaign.athleteSport) {
        athleteInfo.push(cardData.campaign.athleteSport)
      }
      if (cardData.campaign.athleteAge) {
        athleteInfo.push(`${cardData.campaign.athleteAge} ani`)
      }

      if (athleteInfo.length > 0) {
        ctx.fillStyle = primaryTurcoaz
        ctx.font = '28px FunnelSans, Arial, sans-serif'
        ctx.fillText(athleteInfo.join(' • '), contentStartX, currentY)
        currentY += 70
      } else {
        currentY += 20
      }

      // Campaign title - Changed to black
      ctx.fillStyle = primaryDark
      ctx.font = 'bold 36px FunnelSans, Arial, sans-serif'

      // Dynamic title wrapping based on available width
      const title = cardData.campaign.title
      const words = title.split(' ')
      let lines = []
      let currentLine = ''

      for (let i = 0; i < words.length; i++) {
        const testLine = currentLine + (currentLine ? ' ' : '') + words[i]
        const metrics = ctx.measureText(testLine)

        if (metrics.width > contentWidth - 20 && currentLine) {
          lines.push(currentLine)
          currentLine = words[i]
        } else {
          currentLine = testLine
        }
      }

      if (currentLine) {
        lines.push(currentLine)
      }

      // Limit to 3 lines maximum
      if (lines.length > 3) {
        lines = lines.slice(0, 3)
        lines[2] = lines[2] + '...'
      }

      // Render title lines
      lines.forEach((line, index) => {
        ctx.fillText(line, contentStartX, currentY)
        if (index < lines.length - 1) {
          currentY += 45
        }
      })
      currentY += 45
      currentY += 20

      // Campaign status and timing
      ctx.fillStyle = primaryDark
      ctx.font = '32px FunnelSans, Arial, sans-serif'

      if (cardData.campaign.isRunning) {
        // Running campaign - show supporters and days remaining
        if (cardData.stats.supporterCount > 0) {
          const supportersText =
            cardData.stats.supporterCount === 1
              ? 'Alătură-te susținătorilor'
              : `Alătură-te celor ${cardData.stats.supporterCount} susținători`
          ctx.fillText(supportersText, contentStartX, currentY)
          currentY += 45
        }

        // Show amount raised if there are donations
        if (cardData.stats.totalAmountCents > 0) {
          currentY += 10 // Add space above

          // Calculate net amount for athlete (80%)
          const netAmount = ((cardData.stats.totalAmountCents * 0.8) / 100).toFixed(0)
          const amountText = `€ ${netAmount} EUR strânși`

          // Measure text for background
          ctx.font = 'bold 32px FunnelSans, Arial, sans-serif'
          const textMetrics = ctx.measureText(amountText)
          const bgPadding = 20
          const bgHeight = 50
          const bgY = currentY

          // Draw background highlight for amount
          ctx.save()
          ctx.fillStyle = primaryTurcoaz
          ctx.globalAlpha = 0.1
          ctx.roundRect(contentStartX - bgPadding, bgY, textMetrics.width + bgPadding * 2, bgHeight, 8)
          ctx.fill()
          ctx.restore()

          // Draw amount text centered in background
          ctx.fillStyle = primaryTurcoaz
          ctx.font = 'bold 32px FunnelSans, Arial, sans-serif'
          ctx.textBaseline = 'middle'
          ctx.fillText(amountText, contentStartX, bgY + bgHeight / 2)
          ctx.textBaseline = 'top'

          currentY += bgHeight + 10 // Add space below
          ctx.fillStyle = primaryDark
          ctx.font = '32px FunnelSans, Arial, sans-serif'
        }

        // Show days remaining
        if (cardData.campaign.daysRemaining && cardData.campaign.daysRemaining > 0) {
          currentY += 10 // Add space on top

          // Draw clock/time icon using simple shapes
          ctx.save()
          ctx.strokeStyle = primaryDark
          ctx.lineWidth = 2
          const iconSize = 20
          const iconX = contentStartX
          const iconY = currentY + 5

          // Draw circle for clock
          ctx.beginPath()
          ctx.arc(iconX + iconSize / 2, iconY + iconSize / 2, iconSize / 2, 0, Math.PI * 2)
          ctx.stroke()

          // Draw clock hands
          ctx.beginPath()
          ctx.moveTo(iconX + iconSize / 2, iconY + iconSize / 2)
          ctx.lineTo(iconX + iconSize / 2, iconY + 4)
          ctx.moveTo(iconX + iconSize / 2, iconY + iconSize / 2)
          ctx.lineTo(iconX + iconSize - 4, iconY + iconSize / 2)
          ctx.stroke()
          ctx.restore()

          ctx.font = '30px FunnelSans, Arial, sans-serif'
          const timeTextX = contentStartX + iconSize + 10

          if (cardData.campaign.daysRemaining === 1) {
            ctx.fillText('Mai este o zi', timeTextX, currentY)
            currentY += 35
            ctx.fillText('din campanie!', timeTextX, currentY)
          } else {
            ctx.fillText(`Mai sunt ${cardData.campaign.daysRemaining} de zile`, timeTextX, currentY)
            currentY += 35
            ctx.fillText('din campanie', timeTextX, currentY)
          }
          currentY += 45
        }
      } else {
        // Pre-launch campaign - use consistent messaging
        if (cardData.campaign.daysUntilStart > 1) {
          ctx.fillText(`Campania începe în ${cardData.campaign.daysUntilStart} zile!`, contentStartX, currentY)
        } else if (cardData.campaign.daysUntilStart === 1) {
          ctx.fillText('Campania începe în 1 zi!', contentStartX, currentY)
        } else {
          ctx.fillText('Campania începe în curând!', contentStartX, currentY)
        }
        currentY += 45
      }
      currentY += 25

      // Campaign costs section
      if (cardData.costs.length > 0) {
        ctx.fillStyle = primaryDark
        ctx.font = 'bold 32px FunnelSans, Arial, sans-serif'
        ctx.fillText('Obiective', contentStartX, currentY)
        currentY += 50

        cardData.costs.slice(0, 2).forEach((cost) => {
          ctx.fillStyle = primaryDark
          ctx.font = '26px FunnelSans, Arial, sans-serif'

          // Check if cost text needs wrapping
          const costTitle = `• ${cost.title}:`
          const costAmount = ` ${cost.amount} EUR`
          const fullCostText = costTitle + costAmount

          const metrics = ctx.measureText(fullCostText)

          if (metrics.width > contentWidth - 10) {
            // Text is too long, wrap it
            ctx.fillText(costTitle, contentStartX, currentY)
            currentY += 30
            ctx.fillText(`  ${cost.amount} EUR`, contentStartX, currentY)
            currentY += 35
          } else {
            // Text fits on one line
            ctx.fillText(fullCostText, contentStartX, currentY)
            currentY += 35
          }
        })
      }

      // Footer section on right side only (no background) - CENTER ALIGNED
      let footerCurrentY = canvas.height - 200
      const centerX = contentStartX + contentWidth / 2

      // 1. Call to action (first element) - Changed to black
      ctx.fillStyle = primaryDark
      ctx.font = 'bold 30px FunnelSans, Arial, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('Susține-mă pe', centerX, footerCurrentY)
      footerCurrentY += 50

      // 2. Logo (second element)
      if (assets.logo) {
        const logoWidth = 220
        const logoHeight = 28
        const logoX = centerX - logoWidth / 2
        const logoY = footerCurrentY

        try {
          ctx.drawImage(assets.logo, logoX, logoY, logoWidth, logoHeight)
          footerCurrentY += logoHeight + 25
        } catch (error) {
          console.error('Error drawing logo:', error)
          // Fallback text
          ctx.fillStyle = primaryDark
          ctx.font = 'bold 20px FunnelSans, Arial, sans-serif'
          ctx.textAlign = 'center'
          ctx.fillText('ATHLETE PATH', centerX, logoY + 20)
          footerCurrentY += 35
        }
      } else {
        footerCurrentY += 35
      }

      // 3. Motto (third element)
      ctx.fillStyle = primaryDark
      ctx.font = 'italic 22px FunnelSans, Arial, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('Construim viitorul sportului românesc', centerX, footerCurrentY)
      footerCurrentY += 35

      // 4. Website URL (fourth element) - Changed to black
      ctx.fillStyle = primaryDark
      ctx.font = '22px FunnelSans, Arial, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('www.athletepath.pro', centerX, footerCurrentY)

      // Reset text alignment
      ctx.textAlign = 'left'

      // Generate image
      const dataURL = canvas.toDataURL('image/png')
      setCardImage(dataURL)
    } catch (error) {
      console.error('Error generating card:', error)
      setError('A apărut o eroare la generarea cardului')
    } finally {
      setIsGenerating(false)
    }
  }

  const downloadCard = () => {
    if (!cardImage || !cardData) return

    const link = document.createElement('a')
    link.href = cardImage
    link.download = `admin-campanie-${cardData.campaign.athleteSlug}-${cardData.campaign.id}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const assetsReady = assets.fontLoaded && assets.logoLoaded && assets.athletePhotoLoaded
  const canGenerate = cardData && assetsReady && !isGenerating && !isLoading

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Generează social media card (Admin)</DialogTitle>
        </DialogHeader>

        {/* Hidden canvas */}
        <canvas ref={canvasRef} style={{ display: 'none' }} />

        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primaryOrange mx-auto"></div>
              <p className="mt-2">Se încarcă datele...</p>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800">{error}</p>
            <Button onClick={fetchCampaignData} variant="outline" size="sm" className="mt-2">
              Încearcă din nou
            </Button>
          </div>
        )}

        {cardData && !error && (
          <div className="space-y-4">
            {cardImage ? (
              <div>
                <div className="border rounded-lg p-2 bg-gray-50">
                  <img src={cardImage} alt="Social media card" className="w-full h-auto rounded" />
                </div>

                <div className="flex gap-2 mt-4">
                  <Button onClick={downloadCard} className="flex-1">
                    <Download className="h-4 w-4 mr-2" />
                    Descarcă cardul
                  </Button>

                  <Button onClick={() => setCardImage('')} variant="outline">
                    Generează din nou
                  </Button>
                </div>
              </div>
            ) : (
              <div>
                <div className="bg-gray-50 border rounded-lg p-8 text-center">
                  <Share2 className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{cardData.campaign.title}</h3>
                  <p className="text-gray-600 mb-4">
                    Generează un card personalizat pentru a promova campania pe rețelele sociale
                  </p>

                  <Button
                    onClick={generateCard}
                    disabled={!canGenerate}
                    className="bg-primaryOrange hover:bg-orange-700"
                  >
                    {isGenerating ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Se generează...
                      </>
                    ) : !assetsReady ? (
                      'Se încarcă resursele...'
                    ) : (
                      <>
                        <Share2 className="h-4 w-4 mr-2" />
                        Generează cardul
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
