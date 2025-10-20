import { env } from '@/env'

export interface Package {
  id: string
  name: string
  description: string
  amountCents: number
}

export interface PartnerRecommendation {
  id: string
  name: string
  displayName: string
  category: PartnerCategory
  costTitle: string
  description: string
  label?: string
  imageUrl: string
  amountCents: number
  packages?: Package[]
  isActive: boolean
  order: number
}

export type PartnerCategory = 'specialist' | 'clinic' | 'nutrition' | 'equipment' | 'training' | 'other'

// we could create a table inside the DB in the future for all partners and we can add them from the admin dashboard (CRUD operations as well)
export const PARTNER_RECOMMENDATIONS: PartnerRecommendation[] = [
  {
    id: 'mihaela-vornicu',
    name: 'Mihaela Vornicu',
    displayName: 'Mihaela Vornicu - Psiholog',
    category: 'specialist',
    costTitle: 'Consultație psihologie sportivă',
    description:
      'Salut! Sunt Mihaela Vornicu – psiholog clinician și psihoterapeut cognitiv-comportamental și lucrez cu sportivi care simt că pot mai mult, dar nu știu mereu ce le lipsește. Cu cei care performează bine, dar vor claritate, stabilitate și încredere – nu doar rezultate. Folosesc instrumente validate științific, dar adaptate omului din fața mea, nu doar sportivului. În spatele fiecărui rezultat bun e mai mult decât antrenament. E o minte care știe să rămână prezentă sub presiune, un gând care nu te sabotează exact când ai nevoie de tine, o voce interioară care susține – nu critică. Nu e despre rețete rapide. Nici despre promisiuni de succes. E despre cum ajungi să ai mintea limpede atunci când contează. Despre cum devii constant în ceea ce ai deja în tine. Antrenez partea pe care nu o vezi, dar care face diferența.',
    label: 'Ședința online sau în Cluj-Napoca',
    imageUrl: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/team/mihaela_vornicu.jpeg`,
    amountCents: 6000, // 60 EUR
    isActive: true,
    order: 1
  },
  {
    id: 'horatiu-ghejan',
    name: 'Horațiu Ghejan',
    displayName: 'Horațiu Ghejan - Kinetoterapeut',
    category: 'specialist',
    costTitle: 'Ședință kinetoterapie',
    description:
      'Sunt Horatiu-Dacian Ghejan, kinetoterapeut și doctorand la Universitatea Babeș-Bolyai din Cluj-Napoca. Am experiență în recuperare medicală, refacere funcțională și pregătire fizică, lucrând atât cu sportivi de performanță, cât și cu persoane care doresc să își îmbunătățească sănătatea.\n\nM-am specializat prin cursuri precum McKenzie, Dry Needling, Yumeiho, Bowen, Posturologie și Taping sportiv, ceea ce îmi permite să ofer intervenții personalizate și eficiente. Îmbin metode validate științific cu experiența practică pentru a sprijini recuperarea, a preveni accidentările și a optimiza performanța.\n\nCred în rolul mișcării și al unei recuperări structurate în menținerea sănătății și atingerea potențialului maxim.',
    label: 'Ședința doar în Cluj-Napoca',
    imageUrl: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/team/horatiu_ghejan.jpg`,
    amountCents: 5000, // 50 EUR
    isActive: true,
    order: 2
  },
  {
    id: 'plus-coaching',
    name: 'Plus Coaching',
    displayName: 'Plus Coaching - Servicii pentru sportivi',
    category: 'specialist',
    costTitle: 'Plus Coaching', // Not used when packages exist
    description:
      'La PLUS COACHING, te ghidăm către excelență prin strategii personalizate de coaching, fie că vrei să îți depășești limitele în sport, să-ți maximizezi potențialul în afaceri sau vrei să te dezvolți pe plan personal.',
    label: 'Sesiuni online și în București',
    imageUrl: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/images/misc/coaching_plus.png`,
    amountCents: 20000, // Default to first package (200 EUR)
    packages: [
      {
        id: 'mental-coaching',
        name: 'Coaching Mental Pentru Sportivi',
        description:
          'Dezvoltă-ți reziliența mentală și performanța psihologică în competiție. Învață tehnici avansate de concentrare, gestionare a stresului și menținere a motivației la nivel înalt.',
        amountCents: 20000 // 200 EUR
      },
      {
        id: 'tennis-training',
        name: 'Antrenament tenis de înaltă performanță',
        description:
          'Program intensiv de antrenament pentru jucători de tenis care doresc să-și îmbunătățească tehnica, tactica și condiția fizică. Personalizat pentru nivelul tău de joc.',
        amountCents: 17000 // 170 EUR
      },
      {
        id: 'personal-branding',
        name: 'Branding personal sportiv',
        description:
          'Construiește-ți imaginea publică și prezența în mediul sportiv. Învață să comunici eficient cu sponsorii, fanii și mass-media pentru a-ți maximiza oportunitățile de carieră.',
        amountCents: 28300 // 283 EUR
      },
      {
        id: 'premium-package',
        name: 'Premium "Performanța completă" (3 în 1)',
        description:
          'Pachetul complet care combină coaching mental, antrenament specializat și branding personal. Abordare holistică pentru dezvoltarea ta ca sportiv de elită.',
        amountCents: 58000 // 580 EUR
      }
    ],
    isActive: true,
    order: 3
  }
]

export function getActivePartners(): PartnerRecommendation[] {
  return PARTNER_RECOMMENDATIONS.filter((partner) => partner.isActive).sort((a, b) => a.order - b.order)
}

export function getPartnerById(id: string): PartnerRecommendation | undefined {
  return PARTNER_RECOMMENDATIONS.find((partner) => partner.id === id)
}

export function getPartnerByCostTitle(title: string): PartnerRecommendation | undefined {
  return PARTNER_RECOMMENDATIONS.find((partner) => partner.costTitle === title)
}

export function getPartnerByPackageName(packageName: string): PartnerRecommendation | undefined {
  return PARTNER_RECOMMENDATIONS.find((partner) => {
    if (partner.packages) {
      return partner.packages.some((pkg) => pkg.name === packageName)
    }
    return false
  })
}

export function getPackageFromPartner(partner: PartnerRecommendation, packageId: string): Package | undefined {
  if (!partner.packages) return undefined
  return partner.packages.find((pkg) => pkg.id === packageId)
}

export function getPartnerAndPackageByName(
  name: string
): { partner: PartnerRecommendation; package?: Package } | undefined {
  // First, try to find by costTitle (for backward compatibility)
  const partnerByCostTitle = getPartnerByCostTitle(name)
  if (partnerByCostTitle) {
    return { partner: partnerByCostTitle }
  }

  // Then, try to find by package name
  const partnerByPackage = getPartnerByPackageName(name)
  if (partnerByPackage && partnerByPackage.packages) {
    const pkg = partnerByPackage.packages.find((p) => p.name === name)
    return { partner: partnerByPackage, package: pkg }
  }

  return undefined
}

// Composite key helpers for managing partner-package combinations
export function createCompositeKey(partnerId: string, packageId?: string): string {
  return packageId ? `${partnerId}-${packageId}` : partnerId
}

export function parseCompositeKey(key: string): { partnerId: string; packageId?: string } {
  const parts = key.split('-')
  if (parts.length === 1) {
    return { partnerId: parts[0] }
  }
  // For multi-part keys, the first part is partnerId, rest is packageId
  const partnerId = parts[0]
  const packageId = parts.slice(1).join('-')
  return { partnerId, packageId }
}
