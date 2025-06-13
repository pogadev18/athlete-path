import { Button } from '@/components/ui/button'
import { Users, MessageCircle, Clock, TrendingDown, Check, Mail } from 'lucide-react'

// Data structure for pricing
interface ServiceType {
  id: string
  name: string
  description: string
  icon: any
  features: string[]
}

interface PricingTier {
  athleteCount: number
  label: string
  isPopular?: boolean
  services: {
    group: number
    individual: number
  }
  badge?: string
}

const serviceTypes: ServiceType[] = [
  {
    id: 'group',
    name: 'Evaluare de Grup',
    description:
      'Raportul se prezintă la nivel de grup și se comunică ce înseamnă fiecare rezultat în parte. Există și un moment de Q&A / clarificări.',
    icon: Users,
    features: [
      'Raport complet SFTEAM',
      'Profil psihologic detaliat',
      'Comparație cu sportivi europeni',
      'Prezentare la nivel de grup',
      'Explicarea rezultatelor',
      'Sesiune Q&A și clarificări'
    ]
  },
  {
    id: 'individual',
    name: 'Ședință Individuală',
    description:
      'Se discută cu fiecare sportiv în parte, timp de o oră, despre raport. Se face o interpretare detaliată și sportivul primește recomandări pe baza rezultatelor.',
    icon: MessageCircle,
    features: [
      'Toate beneficiile Evaluării de Grup',
      'Ședință individuală de 1 oră',
      'Interpretare detaliată personalizată',
      'Recomandări specifice',
      'Plan de dezvoltare individualizat',
      'Suport continuu post-evaluare'
    ]
  }
]

const pricingTiers: PricingTier[] = [
  {
    athleteCount: 50,
    label: '50 Sportivi',
    services: {
      group: 191.35,
      individual: 235.62
    }
  },
  {
    athleteCount: 100,
    label: '100 Sportivi',
    isPopular: true,
    badge: 'Cel mai popular',
    services: {
      group: 161.84,
      individual: 204.2
    }
  },
  {
    athleteCount: 150,
    label: '150 Sportivi',
    badge: 'Cea mai bună valoare',
    services: {
      group: 131.38,
      individual: 174.1
    }
  }
]

const PricingCard = ({ tier, serviceType }: { tier: PricingTier; serviceType: ServiceType }) => {
  const price = tier.services[serviceType.id as keyof typeof tier.services]
  const IconComponent = serviceType.icon

  return (
    <div
      className={`relative bg-white rounded-2xl border-2 p-6 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] ${
        tier.isPopular ? 'border-primaryOrange shadow-lg' : 'border-gray-200 hover:border-primaryOrange'
      }`}
    >
      {tier.badge && (
        <div
          className={`absolute -top-3 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full text-xs font-medium text-white ${
            tier.isPopular ? 'bg-primaryOrange' : 'bg-green-500'
          }`}
        >
          {tier.badge}
        </div>
      )}

      {/* Header */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-3">
          <div className="bg-primaryOrange p-3 rounded-full mr-3">
            <IconComponent className="w-6 h-6 text-white" />
          </div>
          <div className="bg-gray-100 p-3 rounded-full">
            <Users className="w-6 h-6 " />
          </div>
        </div>
        <h3 className="mb-1">{serviceType.name}</h3>
        <p className="mb-3">{tier.label}</p>
        <h2>
          {price.toFixed(2)} <span className="font-normal">€</span>
        </h2>
        <p>per sportiv, cu TVA inclus</p>
      </div>

      {/* Features */}
      <div className="space-y-3 mb-6">
        {serviceType.features.map((feature, index) => (
          <div key={index} className="flex items-start">
            <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
            <span className="text-sm">{feature}</span>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <Button
        disabled
        className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
          tier.isPopular
            ? 'bg-primaryOrange text-white hover:bg-orange-700 shadow-md hover:shadow-lg'
            : 'bg-gray-900 text-white hover:bg-gray-800'
        }`}
      >
        Alege acest pachet (în curând)
      </Button>
    </div>
  )
}

const ServiceTypeSection = ({ serviceType }: { serviceType: ServiceType }) => {
  const IconComponent = serviceType.icon

  return (
    <div className="mb-12">
      {/* Service Type Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <div className="bg-orange-100 p-4 rounded-full">
            <IconComponent className="w-10 h-10 " />
          </div>
        </div>
        <h2 className="mb-3">{serviceType.name}</h2>
        <p className="max-w-2xl mx-auto">{serviceType.description}</p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 m:grid-cols-3 gap-8">
        {pricingTiers.map((tier) => (
          <PricingCard key={tier.athleteCount} tier={tier} serviceType={serviceType} />
        ))}
      </div>
    </div>
  )
}

export function PricingSection() {
  const calculateSavings = () => {
    const smallestPackage = pricingTiers[0].services.individual
    const largestPackage = pricingTiers[2].services.individual
    const savingsPercentage = Math.round(((smallestPackage - largestPackage) / smallestPackage) * 100)
    return savingsPercentage
  }

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Header */}
        <div className="text-center mb-16">
          <h2 className="mb-6">Pachete de evaluare psihologică</h2>
          <p className="mb-8 max-w-3xl mx-auto">
            Alege între evaluarea de grup sau ședințe individuale personalizate pentru echipa ta
          </p>

          {/* Key Benefits */}
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-sm">
              <Clock className="w-5 h-5 mr-2" />
              <span className="text-sm">2-3h durată evaluare</span>
            </div>
            <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-sm">
              <TrendingDown className="w-5 h-5 text-green-600 mr-2" />
              <span className="text-sm">Până la {calculateSavings()}% economie la pachete mari</span>
            </div>
          </div>

          <div className="border border-primaryOrange rounded-lg p-4 max-w-2xl mx-auto">
            <p>
              <strong>Informație importantă:</strong> În funcție de vârsta sportivului, procesul de evaluare poate dura
              între 2 și 3h. Cu cât numărul de sportivi evaluați crește, cu atât este mai avantajos prețul.
            </p>
          </div>
        </div>

        {/* Service Type Sections */}
        {serviceTypes.map((serviceType) => (
          <ServiceTypeSection key={serviceType.id} serviceType={serviceType} />
        ))}

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
            <h3 className="mb-4">Ai nevoie de un pachet personalizat?</h3>
            <p className="mb-6">Contactează-ne pentru oferte speciale pentru grupuri mari sau pachete personalizate.</p>
            <ul className="flex flex-col items-center gap-2 text-sm">
              <li className=" font-bold">
                <a href="mailto:vinczeandrada@gmail.com" className="flex items-center gap-1 underline">
                  <Mail width={20} /> vinczeandrada@gmail.com
                </a>
              </li>
              <li className="font-bold">
                <a href="mailto:contact@athletepath.pro" className="flex items-center gap-1 underline">
                  <Mail width={20} /> contact@athletepath.pro
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
