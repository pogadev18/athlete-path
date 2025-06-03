import React from 'react'
import { env } from '@/env'
import Image from 'next/image'
// import { Clock, MapPin, Monitor, RotateCcw, Lightbulb } from 'lucide-react'
import {
  Clock,
  MapPin,
  Monitor,
  RotateCcw,
  Lightbulb,
  Target,
  Eye,
  Brain,
  Zap,
  Shield,
  Activity,
  Timer,
  Move
} from 'lucide-react'

// Types for the psychological assessment tools
interface CognitiveAbility {
  name: string
  description: string
}

interface PersonalityTrait {
  name: string
  description?: string
}

interface Benefit {
  target: 'antrenori' | 'sportivi' | 'părinți'
  icon: string
  description: string
}

interface AssessmentTool {
  id: string
  title: string
  icon: string
  description: string
  cognitiveAbilities?: CognitiveAbility[]
  personalityTraits?: PersonalityTrait[]
  evaluationDomains?: string[]
  testingDetails?: {
    duration?: string
    location: string
    environment: string
    retestingInterval?: string
  }
  usageExamples?: string[]
  benefits?: Benefit[]
  additionalInfo?: string[]
}

// Main data structure
const psychologicalAssessmentTools: AssessmentTool[] = [
  {
    id: 'sfteam',
    title: 'SFTEAM',
    icon: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/svg/icons/team_sports.svg`,
    description:
      'SFTEAM este un instrument psihologic validat științific, dezvoltat în cadrul Vienna Test System și oferă o imagine clară și detaliată a potențialului psihologic al unui sportiv, punând accent pe abilitățile cognitive și trăsăturile de personalitate relevante pentru performanța sportivă.',
    cognitiveAbilities: [
      {
        name: 'Atenția focalizată',
        description:
          'Capacitatea de a rămâne concentrat pe informațiile cu adevărat importante, ignorând ceea ce este inutil.'
      },
      {
        name: 'Anticiparea mișcării',
        description:
          'Abilitatea de a prevedea ce va face adversarul sau unde va ajunge mingea, în fracțiuni de secundă.'
      },
      {
        name: 'Memoria vizuală pe termen scurt',
        description: 'Abilitatea de a reține indici și stimuli vizuali relevanți pentru performanța.'
      },
      {
        name: 'Viteza de procesare a informației',
        description:
          'Capacitatea sportivului de a percepe rapid stimuli relevanți și de a lua decizii eficiente într-un timp foarte scurt.'
      },
      {
        name: 'Interferența cognitivă',
        description:
          'Măsura în care un sportiv reușește să-și mențină concentrarea asupra unei sarcini, chiar și atunci când este expus simultan la stimuli care pot distrage atenția sau induce confuzie.'
      },
      {
        name: 'Toleranța la stres reactiv',
        description:
          'Reprezintă capacitatea sportivului de a-și păstra eficiența și acuratețea în răspunsuri chiar și atunci când este supus unui volum mare de stimuli într-un timp scurt.'
      },
      {
        name: 'Viteza de reacție mentală',
        description:
          'Se referă la intervalul de timp dintre apariția unui stimul și inițierea răspunsului, reflectând promptitudinea cu care sportivul recunoaște și procesează informația.'
      },
      {
        name: 'Viteza de reacție motrică',
        description:
          'Indică rapiditatea cu care sportivul execută efectiv o acțiune fizică odată ce a fost declanșată mental, adică timpul necesar pentru ca mișcarea să fie dusă la capăt după inițiere.'
      }
    ],
    personalityTraits: [
      { name: 'disciplina' },
      { name: 'ambiția' },
      { name: 'robustețea emoțională' },
      { name: 'modestia' },
      { name: 'simțul datoriei' },
      { name: 'încrederea socială' },
      { name: 'deschiderea către norme și valori' },
      { name: 'dorința de a ajuta' },
      { name: 'dinamismul' }
    ],
    testingDetails: {
      duration: '120 de minute',
      location: 'cabinet psihologic specializat',
      environment: 'mediu liniștit, cu un calculator și un set de instrucțiuni clare',
      retestingInterval: '6 până la 12 luni, în funcție de vârstă și de ritmul de dezvoltare al sportivului'
    },
    usageExamples: [
      'Cluburi de fotbal de top din Europa, inclusiv în academiile unor echipe precum RB Salzburg și Rapid Viena',
      'Programe naționale de dezvoltare sportivă din Austria și Germania',
      'Evaluarea sportivilor echipelor naționale de fotbal cu vârste cuprinse între 15 și 19 ani din România',
      'Centre de excelență care doresc o selecție mai riguroasă și un sprijin psihologic profesionist pentru sportivi'
    ],
    benefits: [
      {
        target: 'antrenori',
        icon: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/svg/icons/coach.svg`,
        description:
          'Rezultatele permit identificarea clară a punctelor forte și a ariilor care necesită dezvoltare, iar acest lucru facilitează proiectarea unor antrenamente personalizate, adaptate nevoilor psihologice și cognitive ale fiecărui jucător. Astfel, antrenorul nu mai lucrează doar „pe intuiție", ci are un instrument obiectiv care îl ajută să-și construiască strategia de pregătire mentală a sportivilor.'
      },
      {
        target: 'sportivi',
        icon: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/svg/icons/athlete.svg`,
        description:
          'Testul aduce o oportunitate de autocunoaștere, oferindu-le o imagine detaliată a propriei funcționări mentale în context sportiv. Acest tip de feedback nu este doar informativ, ci devine o sursă de motivație și dă claritate în ceea ce privește propriul parcurs sportiv. Sportivul înțelege mai bine de ce i se cere un anumit tip de antrenament sau poziționare și capătă încredere în procesul de selecție, știind că acesta se bazează pe date obiective și nu pe păreri subiective.'
      },
      {
        target: 'părinți',
        icon: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/svg/icons/parents.svg`,
        description:
          'SFTEAM oferă transparență și siguranță în evaluarea copilului lor. Faptul că testul analizează în mod riguros și comparativ profilul psihologic al sportivului le permite părinților să înțeleagă mai bine nevoile copilului, să ofere sprijinul potrivit acasă și să evite presiunea inutilă. În plus, rezultatele pot arăta clar ce tip de intervenție sau de susținere ar putea contribui cel mai bine la progresul copilului, nu doar în sport, ci și în planul dezvoltării personale.'
      }
    ],
    additionalInfo: [
      'Rezultatele sunt prezentate sub forma unui profil individualizat, care compară scorurile sportivului cu profiluri ideale ale altor sportivi evaluați la nivel european.',
      'Pentru sportivii care practică fotbalul, se analizează și potrivirea dintre abilitățile sale și postul din teren (de ex. Dacă abilitățile pe care le are sunt mai bune pentru o poziție de portar sau de atacant).',
      'Întregul proces este structurat astfel încât să fie intuitiv chiar și pentru copii sau adolescenți care nu sunt familiarizați cu testele pe calculator.'
    ]
  },
  {
    id: 'smhat1',
    title: 'SMHAT-1',
    icon: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/svg/icons/mental_health.svg`,
    description:
      'SMHAT-1 este un instrument dezvoltat de Comitetul Olimpic Internațional pentru a sprijini identificarea timpurie a sportivilor care pot prezenta riscuri de dificultăți psihologice sau tulburări de sănătate mintală. Este conceput ca parte a unei strategii de screening și intervenție timpurie în mediile de sport de performanță.',
    evaluationDomains: [
      'Tulburări de dispoziție (anxietate și depresie)',
      'Tulburări de somn',
      'Alimentație',
      'Uz de substanțe',
      'Nivelul general de bunăstare psihologică'
    ],
    additionalInfo: [
      'Instrumentul este alcătuit dintr-un set de chestionare standardizate, validate științific.',
      'SMHAT-1 nu este un instrument diagnostic, ci un instrument de screening, menit să semnaleze cazurile în care e nevoie de o evaluare clinică amănunțită, preferabil realizată de un psiholog sau psihiatru sportiv.',
      'Este recomandat în contexte de loturi naționale, academii și cluburi profesioniste, fiind integrat în programele de sănătate mentală pentru sportivi de performanță.'
    ]
  },
  {
    id: 'restq72',
    title: 'RESTQ-72',
    icon: `${env.NEXT_PUBLIC_R2_ASSETS_BASE_URL}/svg/icons/stress_recovery.svg`,
    description:
      'RESTQ-Sport 72 este un chestionar psihologic validat, utilizat pentru a evalua echilibrul dintre stres și recuperare în rândul sportivilor.',
    evaluationDomains: [
      'Sursele de stres',
      'Resursele de recuperare',
      'Scale generale (legate de viața de zi cu zi: stres social, conflicte, oboseală)',
      'Scale sport-specifice (cum ar fi efortul fizic perceput, somnul, regenerarea activă, satisfacția sportivă)'
    ],
    additionalInfo: [
      'Chestionarul cuprinde 72 de itemi care măsoară atât sursele de stres, cât și resursele de recuperare, pe o perioadă de referință de 3 zile sau o săptămână.',
      'RESTQ-Sport 72 oferă un profil detaliat al modului în care sportivul răspunde la cerințele vieții cotidiene și ale sportului de performanță.',
      'Ajută antrenorii, psihologii și personalul medical să identifice stări de suprasolicitare, burnout sau risc de accidentare.',
      'Permite urmărirea eficienței strategiilor de recuperare fizică și psihologică (ex. somn, relaxare, sprijin social).'
    ]
  }
]

// Individual Components for different sections
const CognitiveAbilitiesSection = ({ abilities }: { abilities: CognitiveAbility[] }) => {
  const getAbilityConfig = (name: string, index: number) => {
    const configs = [
      {
        icon: Target,
        gradient: 'from-blue-500 to-blue-600',
        bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100',
        borderColor: 'border-blue-200',
        iconBg: 'bg-blue-100',
        iconColor: 'text-blue-600'
      },
      {
        icon: Eye,
        gradient: 'from-purple-500 to-purple-600',
        bgColor: 'bg-gradient-to-br from-purple-50 to-purple-100',
        borderColor: 'border-purple-200',
        iconBg: 'bg-purple-100',
        iconColor: 'text-purple-600'
      },
      {
        icon: Brain,
        gradient: 'from-green-500 to-green-600',
        bgColor: 'bg-gradient-to-br from-green-50 to-green-100',
        borderColor: 'border-green-200',
        iconBg: 'bg-green-100',
        iconColor: 'text-green-600'
      },
      {
        icon: Zap,
        gradient: 'from-yellow-500 to-orange-500',
        bgColor: 'bg-gradient-to-br from-yellow-50 to-orange-100',
        borderColor: 'border-yellow-200',
        iconBg: 'bg-yellow-100',
        iconColor: 'text-orange-600'
      },
      {
        icon: Shield,
        gradient: 'from-red-500 to-red-600',
        bgColor: 'bg-gradient-to-br from-red-50 to-red-100',
        borderColor: 'border-red-200',
        iconBg: 'bg-red-100',
        iconColor: 'text-red-600'
      },
      {
        icon: Activity,
        gradient: 'from-teal-500 to-teal-600',
        bgColor: 'bg-gradient-to-br from-teal-50 to-teal-100',
        borderColor: 'border-teal-200',
        iconBg: 'bg-teal-100',
        iconColor: 'text-teal-600'
      },
      {
        icon: Timer,
        gradient: 'from-indigo-500 to-indigo-600',
        bgColor: 'bg-gradient-to-br from-indigo-50 to-indigo-100',
        borderColor: 'border-indigo-200',
        iconBg: 'bg-indigo-100',
        iconColor: 'text-indigo-600'
      },
      {
        icon: Move,
        gradient: 'from-pink-500 to-pink-600',
        bgColor: 'bg-gradient-to-br from-pink-50 to-pink-100',
        borderColor: 'border-pink-200',
        iconBg: 'bg-pink-100',
        iconColor: 'text-pink-600'
      }
    ]
    return configs[index] || configs[0]
  }

  return (
    <div className="mb-8">
      <h3 className="mb-6">Abilități cognitive evaluate</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {abilities.map((ability, index) => {
          const config = getAbilityConfig(ability.name, index)
          const IconComponent = config.icon

          return (
            <div
              key={index}
              className={`${config.bgColor} ${config.borderColor} border rounded-xl p-5 transition-all duration-300 hover:shadow-lg group relative overflow-hidden`}
            >
              {/* Decorative background element */}
              <div
                className={`absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br ${config.gradient} opacity-10 rounded-full`}
              ></div>

              {/* Icon and title */}
              <div className="flex items-start space-x-4 mb-3">
                <div
                  className={`${config.iconBg} p-3 rounded-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}
                >
                  <IconComponent className={`${config.iconColor} w-5 h-5`} />
                </div>
                <div className="flex-1">
                  <p className="font-bold mb-2">{ability.name}</p>
                </div>
              </div>

              {/* Description */}
              <p className="ml-16 relative z-10">{ability.description}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const PersonalityTraitsSection = ({ traits }: { traits: PersonalityTrait[] }) => (
  <div className="mb-8">
    <h3 className="mb-4">Trăsături de personalitate</h3>
    <div className="flex flex-wrap gap-2">
      {traits.map((trait, index) => (
        <span key={index} className="border border-primaryOrange px-3 py-1 rounded-full text-sm font-medium">
          {trait.name}
        </span>
      ))}
    </div>
  </div>
)

const EvaluationDomainsSection = ({ domains }: { domains: string[] }) => (
  <div className="mb-8">
    <h3 className="mb-4">Domenii de evaluare</h3>
    <ul className="space-y-2">
      {domains.map((domain, index) => (
        <li key={index} className="flex items-start">
          <span className="w-2 h-2 bg-primaryOrange rounded-full mt-2 mr-3 flex-shrink-0"></span>
          <span>{domain}</span>
        </li>
      ))}
    </ul>
  </div>
)

const TestingDetailsSection = ({ details }: { details: AssessmentTool['testingDetails'] }) => {
  if (!details) return null

  return (
    <div className="mb-8">
      <h3 className="mb-4">Detalii Testare</h3>
      <div className="">
        {details.duration && (
          <div className="flex items-center gap-2 mb-4">
            <div>
              <Clock />
            </div>
            <div>
              <p className="font-bold">Durată</p>
              <p>{details.duration}</p>
            </div>
          </div>
        )}
        <div className="flex items-center gap-2 mb-4">
          <div>
            <MapPin />
          </div>
          <div>
            <p className="font-bold">Locație</p>
            <p>{details.location}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 mb-4">
          <div>
            <Monitor />
          </div>
          <div>
            <p className="font-bold">Mediu</p>
            <p>{details.environment}</p>
          </div>
        </div>
        {details.retestingInterval && (
          <div className="flex items-center gap-2 mb-4">
            <div>
              <RotateCcw />
            </div>
            <div>
              <p className="font-bold">Re-evaluare</p>
              <p>{details.retestingInterval}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

const BenefitsSection = ({ benefits }: { benefits: Benefit[] }) => (
  <div className="mb-8 ">
    <div className="grid grid-cols-1 m:grid-cols-3 gap-10">
      {benefits.map((benefit, index) => {
        return (
          <div key={index} className="">
            <Image src={benefit.icon} alt="Mental Health Icon" width={100} height={60} />
            <p className="font-bold mb-2 capitalize">Beneficii - {benefit.target}</p>
            <p className="">{benefit.description}</p>
          </div>
        )
      })}
    </div>
  </div>
)

const UsageExamplesSection = ({ examples }: { examples: string[] }) => (
  <div className="mb-8">
    <h3 className="mb-4">Exemple de utilizare</h3>
    <ul className="space-y-2">
      {examples.map((example, index) => (
        <li key={index} className="flex items-start">
          <span className="w-2 h-2 bg-primaryOrange rounded-full mt-2 mr-3 flex-shrink-0"></span>
          <span>{example}</span>
        </li>
      ))}
    </ul>
  </div>
)

const AdditionalInfoSection = ({ info }: { info: string[] }) => (
  <div className="mb-8">
    <h3 className="mb-4">Informații Suplimentare</h3>
    <div className="space-y-4">
      {info.map((item, index) => (
        <div
          key={index}
          className="bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-lg p-4 transition-all duration-300 hover:shadow-md hover:from-amber-100 hover:to-yellow-100 group"
        >
          <div className="flex items-start space-x-3">
            <div className="bg-amber-100 p-2 rounded-lg group-hover:bg-amber-200 transition-colors duration-300 flex-shrink-0 mt-0.5">
              <Lightbulb className="w-5 h-5 text-amber-600" />
            </div>
            <div className="flex-1">
              <p className="">{item}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
)

// Individual Tool Component
const AssessmentToolCard = ({ tool }: { tool: AssessmentTool }) => {
  return (
    <div className="overflow-hidden mb-20">
      {/* Header */}
      <div className="text-center">
        <div className="flex justify-start flex-col items-center">
          <Image src={tool.icon} alt="Mental Health Icon" width={100} height={60} />
          <h2 className="">{tool.title}</h2>
        </div>
        <p className="mt-5 mb-10">{tool.description}</p>
      </div>

      {/* Content */}
      <div className="space-y-8">
        {tool.cognitiveAbilities && <CognitiveAbilitiesSection abilities={tool.cognitiveAbilities} />}

        {tool.personalityTraits && <PersonalityTraitsSection traits={tool.personalityTraits} />}

        {tool.evaluationDomains && <EvaluationDomainsSection domains={tool.evaluationDomains} />}

        {tool.testingDetails && <TestingDetailsSection details={tool.testingDetails} />}

        {tool.benefits && <BenefitsSection benefits={tool.benefits} />}

        {tool.usageExamples && <UsageExamplesSection examples={tool.usageExamples} />}

        {tool.additionalInfo && <AdditionalInfoSection info={tool.additionalInfo} />}
      </div>
    </div>
  )
}

// Main Component
export function DetailedAssessmentDescriptions() {
  return (
    <section className="mb-16">
      <div>
        {psychologicalAssessmentTools.map((tool) => (
          <AssessmentToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </section>
  )
}
