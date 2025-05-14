import React, { useRef, useState, useEffect } from 'react'
import { Download, Check, Edit2 } from 'lucide-react'
import { Button } from './ui/button'

const drawDiagonalStripes = (ctx: any, width: number, height: number) => {
  // Save current state
  ctx.save()

  // Set color and opacity for stripes
  ctx.fillStyle = '#e84b31'
  ctx.globalAlpha = 0.05

  // Calculate stripe properties
  const stripeWidth = width * 0.15
  const stripeSpacing = width * 0.2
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

export const CanvasCertificate = ({
  initialSupporterName = '',
  numberOfAthletes = 1,
  athleteName = 'Mircea Popoacă',
  athleteSport = '',
  supportDate = new Date().toLocaleDateString('ro-RO'),
  certificateId = 'AP-' + Math.floor(100000 + Math.random() * 900000)
}) => {
  const [supporterName, setSupporterName] = useState(initialSupporterName)
  const [inputName, setInputName] = useState('')
  const [isEditing, setIsEditing] = useState(!initialSupporterName)
  const [isGenerating, setIsGenerating] = useState(false)
  const [certificateImage, setCertificateImage] = useState('')
  const canvasRef = useRef(null)

  // Preload assets
  const [assets, setAssets] = useState({
    logo: null,
    background: null,
    fontLoaded: false,
    imagesLoaded: false
  })

  // Load custom font for canvas
  useEffect(() => {
    // Create a custom font face
    const customFont = new FontFace('FunnelSans', 'url(/fonts/FunnelSans-VariableFont_wght.ttf)')

    // Load the font and add it to the document
    customFont
      .load()
      .then((font) => {
        document.fonts.add(font)
        setAssets((prev) => ({ ...prev, fontLoaded: true }))
        console.log('Font loaded successfully')
      })
      .catch((error) => {
        console.error('Error loading font:', error)
        // Set fontLoaded to true anyway to allow fallback to system fonts
        setAssets((prev) => ({ ...prev, fontLoaded: true }))
      })
  }, [])

  // Preload images
  useEffect(() => {
    // Preload logo and background
    const logo = new Image()
    logo.crossOrigin = 'Anonymous'
    logo.src = '/logo_black.svg'

    const background = new Image()
    background.crossOrigin = 'Anonymous'
    background.src = '/icon.svg'

    Promise.all([
      new Promise((resolve) => {
        logo.onload = resolve
      }),
      new Promise((resolve) => {
        background.onload = resolve
      })
    ])
      .then(() => {
        // @ts-ignore
        setAssets((prev) => ({
          ...prev,
          logo,
          background,
          imagesLoaded: true
        }))
      })
      .catch((error) => {
        console.error('Error loading images:', error)
      })
  }, [])

  // Assets are ready when both font and images are loaded
  const assetsReady = assets.fontLoaded && assets.imagesLoaded

  // Handle name input submission
  const handleNameSubmit = (e: any) => {
    e.preventDefault()
    if (inputName.trim()) {
      setSupporterName(inputName.trim())
      setIsEditing(false)
      // Reset any existing certificate image when name changes
      if (certificateImage) {
        setCertificateImage('')
      }
    }
  }

  // Function to generate certificate
  const generateCertificate = async () => {
    // Don't allow generation if there's no supporter name
    if (!supporterName || !assetsReady || !canvasRef.current) return

    setIsGenerating(true)

    try {
      const canvas = canvasRef.current as any
      const ctx = canvas.getContext('2d')

      // Set canvas dimensions (A4 landscape with good resolution)
      canvas.width = 1684 // ~ 210mm at 200 DPI
      canvas.height = 1191 // ~ 297mm at 200 DPI

      // Clear canvas
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Add diagonal stripes background pattern with vertical offset
      ctx.globalAlpha = 0.1
      try {
        // First try the image pattern
        if (assets.background) {
          const pattern = ctx.createPattern(assets.background, 'no-repeat')
          if (pattern) {
            ctx.fillStyle = pattern
            ctx.fillRect(0, 80, canvas.width, canvas.height)
          } else {
            // If pattern creation fails, use manual stripes
            drawDiagonalStripes(ctx, canvas.width, canvas.height)
          }
        } else {
          // Fallback if background image isn't available
          drawDiagonalStripes(ctx, canvas.width, canvas.height)
        }
      } catch (error) {
        console.error('Error creating pattern:', error)
        // Use manual stripes as fallback
        drawDiagonalStripes(ctx, canvas.width, canvas.height)
      }
      ctx.globalAlpha = 1.0

      // Title - use FunnelSans with fallback to system fonts
      ctx.fillStyle = '#000000'
      ctx.font = 'bold 70px FunnelSans, Arial, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('Certificat de susținere', canvas.width / 2, 120)

      // Divider
      ctx.fillStyle = '#e84b31'
      ctx.fillRect((canvas.width - 200) / 2, 140, 200, 4)

      // Draw logo
      const logoWidth = 650
      const logoHeight = 80
      const logoY = 220 // Logo vertical position

      try {
        ctx.drawImage(assets.logo, (canvas.width - logoWidth) / 2, logoY, logoWidth, logoHeight)
      } catch (error) {
        console.error('Error drawing logo:', error)
        ctx.fillStyle = '#000000'
        ctx.font = 'bold 60px FunnelSans, Arial, sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText('ATHLETE PATH', canvas.width / 2, logoY + 40)
      }

      // *** ADJUSTED SPACING: Moved down all text content that follows the logo ***

      // Calculate vertical offset from logo
      const logoBottom = logoY + logoHeight
      const textStartY = logoBottom + 150 // Add 100px space after logo before text starts

      // Main text - moved down by adjusting Y position
      ctx.fillStyle = '#000000'
      ctx.font = '50px FunnelSans, Arial, sans-serif'
      ctx.fillText('Acest certificat atestă că', canvas.width / 2, textStartY)

      // Supporter name - positions are now relative to textStartY
      ctx.fillStyle = '#e84b31'
      ctx.font = 'bold 50px FunnelSans, Arial, sans-serif'
      ctx.fillText(supporterName, canvas.width / 2, textStartY + 60)

      // More text - continues the sequence with appropriate spacing
      ctx.fillStyle = '#000000'
      ctx.font = '50px FunnelSans, Arial, sans-serif'
      const singleOrMoreAthletesString = numberOfAthletes === 2 ? 'sportivilor' : 'sportivului'
      ctx.fillText(`a contribuit la susținerea ${singleOrMoreAthletesString}`, canvas.width / 2, textStartY + 150)

      // Athlete name
      ctx.fillStyle = '#e84b31'
      ctx.font = 'bold 50px FunnelSans, Arial, sans-serif'
      ctx.fillText(athleteName, canvas.width / 2, textStartY + 210)

      // Description - also positioned relative to textStartY
      ctx.fillStyle = '#000000'
      ctx.font = '35px FunnelSans, Arial, sans-serif'
      const description1 =
        'Felicitări pentru susținerea sportului românesc! Acest certificat reprezintă recunoștința noastră'
      const description2 =
        'pentru contribuția dumneavoastră la construirea unui ecosistem sportiv transparent în România.'
      ctx.fillText(description1, canvas.width / 2, textStartY + 320)
      ctx.fillText(description2, canvas.width / 2, textStartY + 370)

      // Additional info - also positioned relative to textStartY
      ctx.fillText(
        '80% din sumă merge direct către sportiv, ajutându-l să-și atingă potențialul maxim.',
        canvas.width / 2,
        textStartY + 450
      )

      // Footer positions remain the same (at bottom of certificate)
      // Footer - Left side
      ctx.textAlign = 'left'
      ctx.font = 'bold 30px FunnelSans, Arial, sans-serif'
      ctx.fillText(`Data: ${supportDate}`, 80, 1100)
      ctx.font = '25px FunnelSans, Arial, sans-serif'
      ctx.fillText(`Certificat ID: ${certificateId}`, 80, 1130)

      // Footer - Right side
      ctx.textAlign = 'right'
      ctx.font = 'bold 30px FunnelSans, Arial, sans-serif'
      ctx.fillText('© 2025 Athlete Path S.R.L', canvas.width - 80, 1100)
      ctx.font = '25px FunnelSans, Arial, sans-serif'
      ctx.fillText('Construim viitorul sportului românesc. | www.athletepath.pro', canvas.width - 80, 1130)

      // Convert to image
      const dataURL = canvas.toDataURL('image/png')
      setCertificateImage(dataURL)
    } catch (error) {
      console.error('Error generating certificate:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  // Function to edit the name again
  const handleEditAgain = () => {
    setInputName(supporterName) // Pre-fill the input with current name
    setIsEditing(true)
    setCertificateImage('') // Clear the generated certificate
  }

  // Function to download the certificate
  const downloadCertificate = () => {
    if (!certificateImage) return

    const link = document.createElement('a')
    link.href = certificateImage
    link.download = `Certificat-AthletePath-${supporterName.replace(/\s+/g, '-')}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="flex flex-col w-full max-w-4xl">
      {/* Name Input Form */}
      {isEditing ? (
        <div className="w-full max-w-md mb-8 p-6 bg-amber-50 rounded-lg shadow-md">
          <h3 className="mb-4">Personalizează certificatul tău</h3>
          <form onSubmit={handleNameSubmit} className="flex flex-col gap-3">
            <div>
              <label htmlFor="supporterName" className="block text-sm font-medium mb-1">
                Numele tău (pentru certificat)
              </label>
              <input
                id="supporterName"
                type="text"
                maxLength={30}
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
                placeholder="Introdu numele tău complet"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
                required
              />
              <p className="mt-1 text-sm text-gray-500">{inputName.length}/30 caractere</p>
            </div>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-primaryOrange hover:bg-orange-700 text-white px-4 py-2 rounded-md transition-colors"
            >
              <Check size={20} />
              Aplică numele
            </button>
          </form>
        </div>
      ) : (
        <div className="flex items-center gap-4 mb-8">
          <p className="font-medium">
            Certificat personalizat pentru: <span className="font-bold">{supporterName}</span>
          </p>
          <button
            onClick={() => {
              setInputName(supporterName)
              setIsEditing(true)
              setCertificateImage('')
            }}
            className="text-primaryOrange hover:text-orange-700 underline text-sm"
          >
            Modifică
          </button>
        </div>
      )}

      {/* Hidden canvas for certificate generation */}
      <canvas ref={canvasRef} style={{ display: 'none' }} />

      {/* Certificate Preview or Generated Image */}
      {certificateImage ? (
        <div className="mb-8">
          <div className="relative bg-gray-100 p-2 rounded-lg mb-4">
            <img src={certificateImage} alt="Certificat AthletePath" className="w-full h-auto rounded-md shadow-md" />
          </div>
          <div className="flex-col m:flex-row flex gap-4">
            <Button
              onClick={downloadCertificate}
              className="flex items-center gap-2 bg-primaryOrange hover:bg-orange-700 text-white px-4 py-2 rounded-md transition-colors"
            >
              <Download size={20} />
              Descarcă certificatul
            </Button>
            <Button
              onClick={handleEditAgain}
              className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-md transition-colors"
            >
              <Edit2 size={20} />
              Editează din nou
            </Button>
          </div>
        </div>
      ) : (
        <>
          {/* Certificate Preview UI */}
          <div className="relative w-full bg-white border-8 border-[#f1f2f4] rounded-md p-8 mb-6 shadow-xl ">
            {/* This is just a visual preview for the user - the actual certificate is generated on canvas */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="h-full w-full bg-[url('/icon.svg')] bg-no-repeat bg-center" />
            </div>

            <div className="relative z-10 flex flex-col items-center justify-between h-full text-center">
              <div className="mb-4">
                <h2 className="mb-2">Certificat de susținere</h2>
                <div className="w-48 h-1 bg-primaryOrange mx-auto"></div>
              </div>

              <div className="my-6">
                <img src="/logo_black.svg" alt="AthletePath Logo" className="h-10" />
              </div>

              <div className="flex-1 flex flex-col justify-center my-6">
                <h3 className="">Acest certificat atestă că</h3>
                <h3 className="font-bold text-primaryOrange mb-4">{supporterName || '...............'}</h3>
                <h3>{`a contribuit la susținerea ${numberOfAthletes === 2 ? 'sportivilor' : 'sportivului'}`}</h3>
                <h3 className="font-bold text-primaryOrange mb-4">
                  {athleteName} ({athleteSport})
                </h3>
                <p className="my-2">
                  Felicitări pentru susținerea sportului românesc! Acest certificat reprezintă recunoștința noastră
                  pentru contribuția dumneavoastră la construirea unui ecosistem sportiv transparent în România.
                </p>
                <p>80% din sumă merge direct către sportiv, ajutându-l să-și atingă potențialul maxim.</p>
              </div>

              <div className="mt-auto w-full">
                <div className="flex-col m:flex-row justify-center items-center flex m:justify-between m:items-end">
                  <div className="text-left">
                    <p className="font-semibold">Data: {supportDate}</p>
                    <p className="text-sm text-gray-600">Certificat ID: {certificateId}</p>
                  </div>
                  <div>
                    <p className="font-semibold">© 2025 Athlete Path S.R.L</p>
                    <p className="text-sm text-gray-600">Construim viitorul sportului românesc.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Generate Button */}
          <div className="flex gap-4 mb-8">
            <Button
              onClick={generateCertificate}
              disabled={isGenerating || !assetsReady || !supporterName}
              className={`flex items-center gap-2 ${
                isGenerating || !assetsReady || !supporterName
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-primaryOrange hover:bg-orange-700'
              } text-white px-4 py-2 rounded-md transition-colors`}
              title={!supporterName ? 'Adaugă numele tău pentru a genera certificatul' : ''}
            >
              <Download size={20} />
              {isGenerating ? 'Se generează...' : !assetsReady ? 'Se încarcă fonturile...' : 'Generează certificatul'}
            </Button>
          </div>
        </>
      )}

      {/* Additional information */}
      <div className="text-center mb-8">
        <p>Certificatul este un simbol al contribuției tale la dezvoltarea sportului românesc.</p>
        <p>Îți mulțumim pentru susținere!</p>
      </div>
    </div>
  )
}
