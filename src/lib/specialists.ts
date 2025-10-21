import { env } from '@/env'

export interface Package {
  id: string
  name: string
  description: string
  fullDescription?: string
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
          'La Plus Coaching, nu credem în soluții „mărime unică". Fiecare sportiv primește propriul său caiet de lucru, creat special pentru obiectivele și provocările lui. Include lucru personalizat pe: obiective și direcții, mindset de performanță, rutine mentale, gestionarea presiunii, emoții, energie, disciplină, adaptabilitate și comunicare.',
        fullDescription:
          'La Plus Coaching, nu credem în soluții „mărime unică". Fiecare sportiv primește propriul său caiet de lucru, creat special pentru obiectivele și provocările lui.\n\n• Obiective și direcții\n  - Clarificarea obiectivelor (pe termen scurt/mediu/lung)\n  - Definirea indicatorilor de progres și a planului de acțiune\n\n• Mindset de performanță\n  - Credințe about performanță vs. perfecționism\n  - Rutine mentale pre-competiție și post-competiție\n  - Gestionarea presiunii și a așteptărilor\n\n• Tehnici de gestionare\n  - Tehnici de concentrare (ancore, cuvinte-cheie, focalizare pe proces)\n  - Antrenarea atenției dirijate (narrow, broad)\n  - Gestionarea gândurilor interne și externe\n\n• Gestionarea emoțiilor\n  - Strategia modelării competitive (reziliență, grounding, reîncadrare cognitivă)\n  - Transformarea nervozității în energie utilă\n  - Încredere și focalizare\n\n• Reziliență și recuperare după greșeli\n  - Resetarea mentală după greșeli („next play mentality")\n  - Planuri de reversie și micro-rutine de recuperare\n\n• Rutine și igiena mentală\n  - Somn, nutriție mentală, pauze deliberate\n  - Jurnal de antrenament mental și reflecție după competiție\n  - Vizualizare orientată pe proces și scenarii de competiție\n  - Repetiția mentală pentru abilități tehnice și tactice\n\n• Gestionarea energiei\n  - Identificarea zonelor, optimale de activare (arousal)\n  - Tehnici de reglare (respirație, muzică, ritual)\n  - Managementul energiei pe parcursul sezonului\n\n• Motivație și disciplină\n  - Motivație internă vs. externă\n  - Construirea de obiceiuri și accountability\n  - Prevenirea și managementul burnout-ului\n\n• Adaptabilitate\n  - Frica de eșec/succes, teama de accidentare, revenire după accidentare\n  - Procrastinare, blocaje, supra-analiză\n\n• Comunicare și context\n  - Comunicare cu antrenorul/echipa/familia\n  - Relații și presiunea socială (media, presă)\n  - Roluri și leadership în echipă\n  - Strategii pre, în timpul și post-competiție (reset, cascadă, cue-uri tempo mentoț)\n\n• Performanță sub presiune\n  - Competiții (presiunea mental warm-up)\n  - Strategii în timpul competiției\n  - Debriefing după competiție\n\n• Personalizare și măsurare\n  - Evaluare inițială (chestionar, interviu, linie de bază)\n  - Profil mental individualizat pe sport, poziție și stil\n  - KPI mentali și revizuiri periodice',
        amountCents: 20000 // 200 EUR
      },
      {
        id: 'tennis-training',
        name: 'Antrenament tenis de înaltă performanță',
        description:
          'Pachet integrat care îmbină antrenamentul de înaltă performanță cu analiză video profesionistă și evaluări multidimensionale. Scop: Maximizarea progresului tehnico-tactic și a consistenței în competiție. Include 3 componente: Antrenament tehnic (optimizare mecanici, tactică), Analiză video profesionistă (sesiuni + evaluări) și Fișă individuală de evaluare. Pentru U12, U14, U16 și U18. 2 antrenamente (90 min/antrenament) în București sau zone limitrofe.',
        fullDescription:
          'Pachet integrat care îmbină antrenamentul de înaltă performanță cu analiză video profesionistă și evaluări multidimensionale.\n\nScop: Maximizarea progresului tehnico-tactic și a consistenței în competiție, prin antrenament structurat, evaluare completă și analiză video profesionistă, integrate într-un plan individualizat.\n\nPentru: U12, U14, U16 și U18\n\n○ Componenta 1 - Antrenament\n\nTehnică:\n• Optimizarea mecanicii loviturilor (forehand, backhand, serviciu, retur, voleu, smash)\n• Poziționare, prize, lanț kinetic, timming și transfer de greutate\n• Consistență, putere și control al direcției și al înălțimii\n• Serviciu: ritm, plasament, variații (slice, kick, flat), a doua minge fiabilă\n• Drill-uri cu progresie și obiective măsurabile (ex. 8/10 ținte, adâncime minimă)\n\nTactică:\n• Construirea punctului în funcție de stilul jucătorului (agresiv din baseline, all-court, counter-puncher)\n• Pattern-uri eficiente pe suprafața curentă (hard, zgură, iarbă)\n• Managementul punctelor cheie: 30-30, mingi de break, tiebreak\n• Ajustări în meci: exploatarea punctelor slabe ale adversarului, schimbarea ritmului, variații de spin/traiectorii\n• Scenarii specifice: retur la serveri puternici, jocul de la 0-40, închiderea game-urilor la avantaj\n\n○ Componenta 2 - Analiză video\n\nCe filmăm:\n• Sesiuni de antrenament specifice (tehnică) și meciuri/ puncte de antrenament (tactică)\n• Unghiuri principale: baseline spate, lateral, serviciu dedicat\n• Opțional multi-cameră pentru biomecanică\n\nCum analizăm:\n• Segmentare pe lovituri și situații (serviciu, retur, pattern-uri, puncte cheie)\n• Marcaje vizuale: unghiuri brăț-rachetă, poziție contact, distanță față de minge, centrul de greutate\n• Biomecanică practică: lanț kinetic, timing, rotație trunchi/șold, aliniament umăr-șold\n• Indicatori tactici: lungimea schimburilor, direcționalitate, procent inițiativă vs. apărare, zone țintă\n\nLivrabile:\n• Raport complex cu cadre și comparații cu modele de referință\n• Fișă-sinteză cu 3-5 focusuri tehnico-tactice, exerciții corective și repere de verificare\n• Sesiune de feedback 1:1 (pe teren sau online) pentru transpunere în antrenament\n\nBeneficii:\n• Clarificarea cauzelor reale ale erorilor (nu doar simptome)\n• Accelerarea învățării prin feedback vizual și repetiții țintite\n\n○ Componenta 3 - Fișă individuală de evaluare\n\n2 antrenamente (90 min/antrenament) în București sau zone limitrofe\n\n• filmare + analiză video detaliată (tehnică și atitudine)\n• raport de progres + recomandări personalizate\n• sesiune finală de feedback comun (sportiv + antrenor principal)\n\nPret standard: 950 RON\nPret special Athlete Path: 740 RON/sportiv/fără teren\n\nDacă se optează doar pentru analiza video (se trimite video online) și fișa de evaluare, prețul standard pentru acestea este de 350RON/analiză.\nPret special Athlete Path: 300RON/analiză.',
        amountCents: 17000 // 170 EUR
      },
      {
        id: 'personal-branding',
        name: 'Branding personal sportiv',
        description:
          'Construirea unei identități vizuale și verbale coerente, profesioniste și ușor de recunoscut, care să susțină poziționarea sportivului în mediul online și în relația cu parteneri/sponsori. Include 3 componente: Identitate vizuală (logo profesional), Identitate verbală (bio, pitch, fact sheets) și Social Media Pack (primele 3 postări cu design vizual).',
        fullDescription:
          'Construirea unei identități vizuale și verbale coerente, profesioniste și ușor de recunoscut, care să susțină poziționarea sportivului în mediul online și în relația cu parteneri/sponsori.\n\n○ Componenta 1 - Identitate vizuală — Logo\n\n• Consultare inițială (30 - 45 min): stil dorit, valori, public țintă, culori preferate, referințe.\n• Concept logo: 2-3 direcții grafice inițiale.\n• Revizii: până la 2 runde de ajustări pe direcția aleasă.\n• Livrabile finale:\n  - Variante: principală, secundară, monocrom, invers.\n  - Formate: vector (AI, EPS, PDF), PNG transparent, JPG.\n  - Pachet culori (coduri HEX/RGB/CMYK) și fonturi recomandate.\n  - Mini-guideline de utilizare (dimensiuni minime, spațiu de siguranță, exemple on/off dark).\n\n○ Componenta 2 - Identitate verbală — Texte\n\n• Clarificare poziționare: profil, stil de joc, valori, obiective, ton de comunicare.\n• Bio profesionistă (max 120-150 cuvinte) pentru site/press kit.\n• Bio scurtă pentru social media (Instagram/TikTok/YouTube/LinkedIn, adaptată platformei).\n• Elevator pitch pentru sponsori/parteneri (2-3 fraze și puncte-cheie).\n• 5-7 bullet-uri "fact sheet" (rezultate, clasamente, highlights relevante).\n• Mesaj tip pentru anunț oficial (ex. nou sezon, nou partener, calendar turnee)\n\n○ Componenta 3 - Social Media Pack — primele 3 postări\n\nConținut:\n• Postarea 1: lansare identitate (vizual logo + mesaj storytelling).\n• Postarea 2: sportiv în antrenament/competiție (focus pe diferențiatori, valori).\n• Postarea 3: obiective/roadmap sezon (calendar scurt + call-to-support).\n• Copywriting pentru fiecare postare (caption principal, 2-3 variante de hook, hashtag set).\n\nDesign vizual:\n• 3 vizualuri statice (1080x1350 sau 1080x1080), cu elemente din identitatea nouă.\n• 3 story slides (1080x1920) asociate postărilor.\n\nLivrabile:\n• Fișiere editabile (Figma/Canva) + exporturi PNG/JPG.\n• Template reutilizabil pentru viitoare postări (titlu + foto + CTA).\n\nBeneficii:\n• Imagine unitară și profesionistă în fața sponsorilor și fanilor.\n• Mesaje clare și vizibile de comunicare, cu 3 postări pregătite cap-coadă.\n• Start rapid în comunicare, cu 3 postări pregătite cap-coadă.\n• Template-uri reutilizabile pentru consistență pe termen lung.\n\nOptional (contra cost):\n• Kit extins: bannere web, header pentru platforme, email signature.\n• Plan editorial 30 zile + calendare de postări.\n• Administrare conturi social media (setare, programare, raportare).\n• Mini-press kit PDF (1-2 pagini) pentru sponsori.\n\nSăptămâna 1: consultare, brief, direcții logo + contur identitate verbală.\nSăptămâna 2: finalizare logo, mini-guideline, draft texte (bio, pitch, fact sheet).\nSăptămâna 3: Social Media Pack (vizualuri + copy), revizii finale și livrare pachet complet.\n\nPret standard: 1600 RON\nPret special Athlete Path: 1300 RON',
        amountCents: 28300 // 283 EUR
      },
      {
        id: 'premium-package',
        name: 'Premium "Performanța completă" (3 în 1)',
        description:
          'Pentru sportivii care doresc o dezvoltare completă: mentală, tehnică și de imagine. Include: Coaching mental, Antrenament + Analiză video + evaluare în teren, și Branding personal sportiv. Bonus: 1 sesiune suplimentară gratuită de follow-up (după 30 de zile).',
        fullDescription:
          'Pentru sportivii care doresc o dezvoltare completă: mentală, tehnică și de imagine.\n\nInclude:\n\n○ Coaching mental\n○ Antrenament + Analiză video + evaluare în teren\n○ Branding personal sportiv\n\n\n○ Bonus: 1 sesiune suplimentară gratuită de follow-up (după 30 de zile)',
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
  return packageId ? `${partnerId}::${packageId}` : partnerId
}

export function parseCompositeKey(key: string): { partnerId: string; packageId?: string } {
  const parts = key.split('::')
  if (parts.length === 1) {
    return { partnerId: parts[0] }
  }
  return {
    partnerId: parts[0],
    packageId: parts[1]
  }
}
