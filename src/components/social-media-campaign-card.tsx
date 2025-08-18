import React, { useRef, useState, useEffect } from 'react'
import { Download, Share2 } from 'lucide-react'
import { Button } from './ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog'

interface SocialCardData {
  campaign: {
    id: string
    title: string
    startDate: string
    daysUntilStart: number
    athleteName: string
    athleteSlug: string
  }
  costs: Array<{
    title: string
    amount: number
  }>
  photo: {
    mediaId: string
    url: string
  } | null
}

interface SocialMediaCampaignCardProps {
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

export function SocialMediaCampaignCard({ campaignId, open, onOpenChange }: SocialMediaCampaignCardProps) {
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
      const response = await fetch(`/api/campaigns/${campaignId}/social-card`)

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'A apărut o eroare')
      }

      const data = await response.json()
      console.log('API Response:', data)
      console.log('Photo data received:', data.photo)
      setCardData(data)
    } catch (error: any) {
      console.error('Error fetching campaign data:', error)
      setError(error.message || 'A apărut o eroare la încărcarea datelor')
    } finally {
      setIsLoading(false)
    }
  }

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
        athletePhoto.crossOrigin = 'anonymous' // Safe to use since we're proxying through our own domain
        athletePhoto.onload = () => {
          console.log('Photo loaded successfully!')
          setAssets((prev) => ({ ...prev, athletePhoto, athletePhotoLoaded: true }))
        }
        athletePhoto.onerror = (error) => {
          console.error('Error loading athlete photo:', error)
          console.error('Failed URL:', cardData.photo?.url)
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
      const primaryOrange = '#e84b31'
      const primaryTurcoaz = '#4497a0'
      const primaryDark = '#181916'

      // Draw athlete photo or initials (top section) - rectangular with rounded corners
      const photoWidth = 280
      const photoHeight = 400
      const photoX = (canvas.width - photoWidth) / 2
      const photoY = 20
      const cornerRadius = 20

      // Create rounded rectangle clipping path
      ctx.save()
      ctx.beginPath()
      ctx.roundRect(photoX, photoY, photoWidth, photoHeight, cornerRadius)
      ctx.clip()

      console.log('assets!!', assets)

      if (assets.athletePhoto) {
        // Draw athlete photo
        ctx.drawImage(assets.athletePhoto, photoX, photoY, photoWidth, photoHeight)
      } else {
        // Draw initials fallback
        ctx.fillStyle = primaryTurcoaz
        ctx.fillRect(photoX, photoY, photoWidth, photoHeight)

        ctx.fillStyle = 'white'
        ctx.font = 'bold 80px FunnelSans, Arial, sans-serif'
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

      // Athlete name
      ctx.fillStyle = primaryDark
      ctx.font = 'bold 42px FunnelSans, Arial, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(cardData.campaign.athleteName, canvas.width / 2, photoY + photoHeight + 60)

      // Campaign title
      ctx.fillStyle = primaryOrange
      ctx.font = 'bold 48px FunnelSans, Arial, sans-serif'

      // Smart title wrapping logic
      const maxCharsPerLine = 30 // Force two lines if title exceeds this
      let y = photoY + photoHeight + 130
      const lineHeight = 55
      
      const title = cardData.campaign.title
      let firstLine = ''
      let secondLine = ''

      // Check if title starts with "Ajuta-ma sa ajung la" and break after it
      if (title.toLowerCase().startsWith('ajuta-ma sa ajung la ')) {
        firstLine = 'Ajuta-ma sa ajung la'
        secondLine = title.substring('ajuta-ma sa ajung la '.length)
      } else if (title.length > maxCharsPerLine) {
        // For other long titles, find a good breaking point
        const words = title.split(' ')
        let tempLine = ''
        let breakIndex = 0
        
        for (let i = 0; i < words.length; i++) {
          const testLine = tempLine + words[i] + ' '
          if (testLine.length > maxCharsPerLine && i > 0) {
            breakIndex = i
            break
          }
          tempLine = testLine
        }
        
        if (breakIndex > 0) {
          firstLine = words.slice(0, breakIndex).join(' ')
          secondLine = words.slice(breakIndex).join(' ')
        } else {
          // Fallback: just break at character limit
          firstLine = title.substring(0, maxCharsPerLine)
          secondLine = title.substring(maxCharsPerLine)
        }
      } else {
        // Title is short enough for one line
        firstLine = title
      }

      // Render the title lines
      ctx.fillText(firstLine, canvas.width / 2, y)
      if (secondLine) {
        y += lineHeight
        ctx.fillText(secondLine, canvas.width / 2, y)
      }

      // Days countdown
      const countdownY = y + 80
      ctx.fillStyle = primaryDark
      ctx.font = '36px FunnelSans, Arial, sans-serif'

      if (cardData.campaign.daysUntilStart > 0) {
        const daysText =
          cardData.campaign.daysUntilStart === 1
            ? 'Campania începe mâine!'
            : `Campania începe în ${cardData.campaign.daysUntilStart} zile!`
        ctx.fillText(daysText, canvas.width / 2, countdownY)
      } else {
        ctx.fillText('Campania începe în curând!', canvas.width / 2, countdownY)
      }

      // Campaign costs section
      const costsStartY = countdownY + 80
      if (cardData.costs.length > 0) {
        ctx.fillStyle = primaryDark
        ctx.font = 'bold 38px FunnelSans, Arial, sans-serif'
        ctx.fillText('Obiective', canvas.width / 2, costsStartY)

        cardData.costs.slice(0, 2).forEach((cost, index) => {
          const costY = costsStartY + 50 + index * 45

          // Cost title
          ctx.fillStyle = primaryDark
          ctx.font = '28px FunnelSans, Arial, sans-serif'
          const costText = `• ${cost.title}: ${cost.amount} EUR`
          ctx.fillText(costText, canvas.width / 2, costY)
        })
      }

      // Call to action
      const ctaY = canvas.height - 150
      ctx.fillStyle = primaryOrange
      ctx.font = 'bold 40px FunnelSans, Arial, sans-serif'
      ctx.fillText('Susține-mă pe', canvas.width / 2, ctaY)

      // Logo
      if (assets.logo) {
        const logoWidth = 400
        const logoHeight = 50
        const logoX = (canvas.width - logoWidth) / 2
        const logoY = ctaY + 30

        try {
          ctx.drawImage(assets.logo, logoX, logoY, logoWidth, logoHeight)
        } catch (error) {
          console.error('Error drawing logo:', error)
          // Fallback text
          ctx.fillStyle = primaryDark
          ctx.font = 'bold 32px FunnelSans, Arial, sans-serif'
          ctx.fillText('ATHLETE PATH', canvas.width / 2, logoY + 30)
        }
      }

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
    link.download = `campanie-${cardData.campaign.athleteSlug}-${cardData.campaign.id}.png`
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
          <DialogTitle>Generează social media card</DialogTitle>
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
                    Generează un card personalizat pentru a promova campania ta pe rețelele sociale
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
