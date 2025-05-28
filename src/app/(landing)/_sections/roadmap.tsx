import { Button } from '@/components/ui/button'
import { SectionWrapper } from './section-wrapper'
import { Rocket, Brain, Megaphone, Target, Dot } from 'lucide-react'
import { cn } from '@/lib/utils'
import Link from 'next/link'

type RoadmapItem = {
  period: string
  title: string
  features: string[]
  icon: React.ElementType
  status: 'current' | 'upcoming' | 'done'
}

const RoadmapCard: React.FC<RoadmapItem> = ({ period, title, features, icon: Icon, status }) => (
  <div
    className={cn('relative flex flex-col m:flex-row gap-4 group', {
      'bg-grau-200': status === 'done'
    })}
  >
    {/* Timeline connector */}
    <div className="hidden m:block absolute left-[30px] top-28 bottom-0 w-0.5 bg-gray-300 z-10" />

    {/* Icon and period */}
    <div className="flex md:flex-col items-center gap-4 md:w-16">
      <div
        className={cn('w-14 h-14 rounded-full flex items-center justify-center', {
          'bg-primaryOrange text-white': status === 'current',
          'bg-primaryOrange/10 text-primaryOrange': status === 'upcoming'
        })}
      >
        <Icon className="w-6 h-6" />
      </div>
      <div className="text-sm font-medium md:text-center whitespace-nowrap">{period}</div>
    </div>

    {/* Content */}
    <div
      className={cn('flex-1 rounded-xl p-6 shadow-sm relative', {
        'bg-gray-200': status === 'done',
        'bg-white hover:bg-gray-50 transition-colors': status !== 'done'
      })}
    >
      <div>
        {status === 'current' && (
          <div className="static 2s:absolute top-5 right-5 border border-primaryOrange rounded-full p-2 w-[120px] text-sm">
            În desfășurare
          </div>
        )}
        {status === 'done' && (
          <div className="static 2s:absolute top-5 right-5 border bg-green-500 rounded-full p-2 w-[120px] text-sm">
            Finalizat
          </div>
        )}
        <h3 className="text-left mb-4">{title}</h3>
      </div>
      <ul className="space-y-3">
        {features.map((feature, index) => (
          <li key={index} className="flex text-left items-start m:items-center">
            <span className="text-primaryOrange">
              <Dot />
            </span>
            {feature}
          </li>
        ))}
      </ul>
    </div>
  </div>
)

export const RoadMap = () => {
  const roadmapItems: RoadmapItem[] = [
    {
      period: '2025 Q2 ',
      title: 'Lansarea platformei (Aprilie - Iunie)',
      icon: Rocket,
      status: 'current',
      features: [
        'Platformă de finanțare care conectează sportivii cu susținătorii',
        'Crearea unei comunități puternice pentru primii utilizatori'
      ]
    },
    {
      period: '2025 Q3',
      title: 'Evoluție și performanță (Iulie - Septembrie)',
      icon: Brain,
      status: 'upcoming',
      features: [
        'Posibilitatea pentru susținători de a se abona la sportivi și de a primi actualizări și beneficii',
        'Parteneriate cu nutriționiști pentru îndrumare personalizată',
        'Coaching mental și suport psihologic sportiv'
        // 'Program de educație financiară adaptat sportivilor',
        // 'Bază de date cu oportunități educaționale și de dezvoltare'
      ]
    },
    {
      period: '2025 Q4',
      title: 'Creștere și promovare (Octombrie - Decembrie)',
      icon: Megaphone,
      status: 'upcoming',
      features: [
        'Parteneriate media strategice pentru vizibilitatea sportivilor',
        'Protocoale de prevenție și recuperare'
        // 'Marketplace exclusiv pentru sponsorizări',
        // 'Sistem de asistență pentru burse sportive',
      ]
    },
    {
      period: '2026 Q1',
      title: 'Ecosistem complet de dezvoltare (Ianuarie - Martie)',
      icon: Target,
      status: 'upcoming',
      features: [
        'Platformă pentru oportunități competiționale internaționale',
        'Program de mentorat cu sportivi de elită'
        // 'Monitorizare personalizată a dezvoltării sportivilor',
      ]
    }
  ]

  return (
    <SectionWrapper
      id="roadmap"
      bgGradient
      title="Misiunea noastră"
      subtitle="Construim viitorul sportului românesc: de la suport financiar la un ecosistem complet de dezvoltare."
    >
      {/* Timeline */}
      <div className="space-y-8 md:space-y-12 mb-16">
        {roadmapItems.map((item, index) => (
          <RoadmapCard key={index} {...item} />
        ))}
      </div>

      {/* CTA */}
      <div className="text-center">
        <h3 className="mb-6">Fii parte din această transformare încă de la început</h3>
        <Button
          variant="link"
          className="bg-primaryOrange hover:bg-orange-700 text-white rounded-lg transition-colors font-medium hover:no-underline"
        >
          <Link href="/athletes">Susține un sportiv</Link>
        </Button>
      </div>
    </SectionWrapper>
  )
}
