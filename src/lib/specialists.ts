import { env } from '@/env'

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
