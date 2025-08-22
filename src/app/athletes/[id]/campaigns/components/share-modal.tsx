'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTrigger } from '@/components/ui/dialog'
import { Copy, Facebook, MessageCircle, Linkedin } from 'lucide-react'

type ShareModalProps = {
  children: React.ReactNode
  campaignUrl: string
  campaignTitle: string
  athleteName: string
}

export const ShareModal: React.FC<ShareModalProps> = ({ children, campaignUrl, campaignTitle, athleteName }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [linkCopied, setLinkCopied] = useState(false)

  const shareText = `Susține campania lui ${athleteName}: ${campaignTitle}`
  const shareUrl = campaignUrl

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setLinkCopied(true)
    } catch (err) {
      setLinkCopied(false)
    }
  }

  const shareToWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`
    window.open(url, '_blank')
  }

  const shareToLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`
    window.open(url, '_blank', 'width=600,height=400')
  }

  const shareToFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`
    window.open(url, '_blank', 'width=600,height=400')
  }

  // const shareToEmail = () => {
  //   const subject = encodeURIComponent(`Susține: ${campaignTitle}`)
  //   const body = encodeURIComponent(`${shareText}\n\n${shareUrl}`)
  //   const url = `mailto:?subject=${subject}&body=${body}`
  //   window.open(url)
  // }

  // const shareToX = () => {
  //   const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`
  //   window.open(url, '_blank', 'width=600,height=400')
  // }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <h3>Distribuie campania</h3>
        </DialogHeader>

        <div className="space-y-4">
          {/* Copy link section */}
          <div className="space-y-2">
            <label>Link-ul campaniei</label>
            <div className="flex gap-2">
              <div className="flex-1 p-3 bg-gray-50 rounded-lg text-sm text-gray-600 break-all">{shareUrl}</div>
              <Button
                variant="outline"
                size="sm"
                onClick={copyToClipboard}
                className="flex items-center gap-2 whitespace-nowrap"
              >
                <Copy className="h-4 w-4" />
                {linkCopied ? 'Copiat' : 'Copiază'}
              </Button>
            </div>
          </div>

          {/* Social media buttons */}
          <div className="space-y-3">
            <p>Ajută-ne să ajungem la mai mulți susținători</p>

            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                onClick={shareToFacebook}
                className="flex items-center gap-2 justify-start h-12"
              >
                <Facebook className="h-5 w-5 text-blue-600" />
                Facebook
              </Button>

              <Button
                variant="outline"
                onClick={shareToWhatsApp}
                className="flex items-center gap-2 justify-start h-12"
              >
                <MessageCircle className="h-5 w-5 text-green-600" />
                WhatsApp
              </Button>
              {/* 
              <Button variant="outline" onClick={shareToEmail} className="flex items-center gap-2 justify-start h-12">
                <Mail className="h-5 w-5 text-gray-600" />
                Email
              </Button> */}

              <Button
                variant="outline"
                onClick={shareToLinkedIn}
                className="flex items-center gap-2 justify-start h-12"
              >
                <Linkedin className="h-5 w-5 text-blue-700" />
                LinkedIn
              </Button>
            </div>

            {/* <Button variant="outline" onClick={shareToX} className="w-full flex items-center gap-2 justify-center h-12">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              X (Twitter)
            </Button> */}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
