import { Linkedin, InstagramIcon, YoutubeIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { SubstackSubscribe } from './substack-subscribe'

const FooterSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div>
    <p className="font-bold mb-4">{title}</p>
    {children}
  </div>
)

const FooterLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <Link href={href} className="block text-gray-300 hover:text-white mb-2 transition-colors">
    {children}
  </Link>
)

export const Footer = () => {
  return (
    <footer className="bg-primaryDark text-white">
      <div className="container pt-10 m:pt-5 pb-14 m:pb-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Logo & Social */}
          <div className="lg:col-span-2">
            <div className="mb-6 flex items-center gap-1">
              <Image src="/logo_white.svg" alt="Group Finder Logo" width={160} height={40} />
            </div>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/company/athlete-path"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/athletepath.pro/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com/@athletepathpro"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <YoutubeIcon className="w-5 h-5 " />
              </a>
            </div>
            <a
              href="mailto:contact@athletepath.pro"
              className="text-primaryOrange hover:text-white underline transition-colors block mt-5"
            >
              contact@athletepath.pro
            </a>
          </div>

          {/* Company */}
          <FooterSection title="Companie">
            <FooterLink href="/vts">Evaluări psihologice</FooterLink>
            <FooterLink href="/about">Despre Noi</FooterLink>
            <FooterLink href="/team">Echipă</FooterLink>
            <FooterLink href="/manifest">Manifest</FooterLink>
            <FooterLink href="/suport">Susține Athlete Path</FooterLink>
            <FooterLink href="/contact">Contact</FooterLink>
            <FooterLink href="/partners">Parteneri</FooterLink>
          </FooterSection>

          {/* Legal */}
          <FooterSection title="Legal">
            <FooterLink href="/privacy">Politica de Confidențialitate</FooterLink>
            <FooterLink href="/terms-of-service">Termeni și Condiții</FooterLink>
          </FooterSection>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-800 py-8">
          <div className="max-w-md mx-auto text-center">
            <p className="font-bold mb-4">Fii la curent cu ultimele noutăți</p>
            <SubstackSubscribe bgWhite={false} />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="text-center text-gray-400 text-sm">
          © 2025 Athlete Path S.R.L | Construim viitorul sportului românesc.
        </div>
      </div>
    </footer>
  )
}
