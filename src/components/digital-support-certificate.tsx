import React, { useRef, useState } from 'react'
import { Download, Share2, Check } from 'lucide-react'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import Image from 'next/image'

export const SupportCertificate = ({
  initialSupporterName = '',
  athleteName = 'Mircea Popoacă',
  supportDate = new Date().toLocaleDateString('ro-RO'),
  certificateId = 'AP-' + Math.floor(100000 + Math.random() * 900000)
}) => {
  const [supporterName, setSupporterName] = useState(initialSupporterName)
  const [inputName, setInputName] = useState('')
  const [isEditing, setIsEditing] = useState(!initialSupporterName)
  const certificateRef = useRef(null)

  // Function to download certificate as PDF
  const downloadAsPDF = async () => {
    if (!certificateRef.current) return

    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        logging: false,
        useCORS: true
      })

      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
      })

      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
      pdf.save(`Certificat-AthletePath-${supporterName.replace(/\s+/g, '-')}.pdf`)
    } catch (error) {
      console.error('Error generating PDF:', error)
    }
  }

  // Function to share on social media
  const shareOnSocial = () => {
    // You would integrate with the Web Share API or your preferred social sharing method
    if (navigator.share) {
      navigator
        .share({
          title: `Certificat de susținere AthletePath`,
          text: `Tocmai am susținut pe ${athleteName} prin platforma AthletePath. Susține și tu sportul românesc!`,
          url: window.location.href
        })
        .catch((error) => console.error('Error sharing:', error))
    } else {
      // Fallback for browsers that don't support Web Share API
      alert('Poți partaja folosind butoanele de social media din pagină')
    }
  }

  // Handle name input submission
  const handleNameSubmit = (e: any) => {
    e.preventDefault()
    if (inputName.trim()) {
      setSupporterName(inputName.trim())
      setIsEditing(false)
    }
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
            Certificat personalizat pentru: <span className="font-bold">{supporterName || '...'}</span>
          </p>
          <button
            onClick={() => setIsEditing(true)}
            className="text-primaryOrange hover:text-orange-700 underline text-sm"
          >
            Modifică
          </button>
        </div>
      )}

      {/* Certificate Container */}
      <div
        ref={certificateRef}
        className="relative w-full bg-white border-8 border-double border-primaryOrange rounded-md p-8 mb-6 shadow-xl"
        style={{ aspectRatio: '1.414/1' }} // A4 landscape ratio
      >
        {/* Background pattern/watermark */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="h-full w-full bg-[url('/icon.svg')] bg-no-repeat bg-center"></div>
        </div>

        {/* Certificate content */}
        <div className="relative z-10 flex flex-col items-center justify-between h-full text-center">
          {/* Header */}
          <div className="mb-4">
            <h2 className="mb-2">Certificat de susținere</h2>
            <div className="w-48 h-1 bg-primaryOrange mx-auto"></div>
          </div>

          {/* Logo */}
          <div className="my-6">
            <Image src="/logo_black.svg" alt="Group Finder Logo" width={200} height={40} />
          </div>

          {/* Main text */}
          <div className="flex-1 flex flex-col justify-center my-6">
            <h3 className="">Acest certificat atestă că</h3>
            <h3 className="font-bold text-primaryOrange mb-4">{supporterName || '...............'}</h3>
            <h3 className="">a contribuit la susținerea sportivului</h3>
            <h3 className="font-bold text-primaryOrange mb-4">{athleteName}</h3>
            <p className="my-2">
              Felicitări pentru susținerea sportului românesc! Acest certificat reprezintă recunoștința noastră pentru
              contribuția dumneavoastră la construirea unui ecosistem sportiv transparent în România.
            </p>
            <p>80% din sumă merge direct către sportiv, ajutându-l să-și atingă potențialul maxim.</p>
          </div>

          {/* Footer */}
          <div className="mt-auto w-full">
            <div className="flex justify-between items-end">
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

      {/* Action Buttons */}
      <div className="flex gap-4 mb-8">
        <button
          onClick={downloadAsPDF}
          className="flex items-center gap-2 bg-primaryOrange hover:bg-orange-700 text-white px-4 py-2 rounded-md transition-colors"
        >
          <Download size={20} />
          Descarcă certificatul
        </button>

        {/* <button
          onClick={shareOnSocial}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
        >
          <Share2 size={20} />
          Distribuie
        </button> */}
      </div>

      {/* Additional information */}
      <div className="text-center mb-8">
        <p>Certificatul este un simbol al contribuției tale la dezvoltarea sportului românesc.</p>
        <p>Îți mulțumim pentru susținere!</p>
      </div>
    </div>
  )
}
