import { Linkedin, Send } from 'lucide-react'

const FooterSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div>
    <h3 className="font-medium text-gray-100 mb-4">{title}</h3>
    {children}
  </div>
)

const FooterLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} className="block text-gray-300 hover:text-white mb-2 transition-colors">
    {children}
  </a>
)

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Logo & Social */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <img src="/logo.svg" alt="Athlete Path" className="h-8" />
            </div>
            <div className="flex gap-4">
              <a href="https://linkedin.com" className="text-gray-300 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Company */}
          <FooterSection title="Company">
            <FooterLink href="/despre">Despre Noi</FooterLink>
            <FooterLink href="/program-fondator">Program Fondator</FooterLink>
            <FooterLink href="/contact">Contact</FooterLink>
          </FooterSection>

          {/* Legal */}
          <FooterSection title="Legal">
            <FooterLink href="/termeni">Termeni și Condiții</FooterLink>
            <FooterLink href="/confidentialitate">Politica de Confidențialitate</FooterLink>
            <FooterLink href="/cookies">Politica de Cookies</FooterLink>
          </FooterSection>

          {/* Stats */}
          <FooterSection title="Comunitate MVP">
            <div className="space-y-2 text-gray-300">
              <p>3/15 Atleți</p>
              <p>5/15 Susținători</p>
              <p>3 Cluburi Partenere</p>
            </div>
          </FooterSection>
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-800 py-8 mb-8">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-lg font-medium mb-4">Fii la curent cu evoluția platformei</h3>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Adresa ta de email"
                className="flex-1 px-4 py-2 bg-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C84C23]"
              />
              <button className="px-4 py-2 bg-[#C84C23] rounded-lg hover:bg-[#B33D1A] transition-colors">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="text-center text-gray-400 text-sm">
          © 2024 Athlete Path. Construim viitorul sportului românesc.
        </div>
      </div>
    </footer>
  )
}
