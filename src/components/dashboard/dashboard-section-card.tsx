import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'

interface DashboardSectionCardProps {
  title: string
  description: string
  href: string
  icon: LucideIcon
  status: {
    type: 'incomplete' | 'in-progress' | 'complete' | 'count' | 'empty'
    value?: string | number
  }
  disabled?: boolean
  mandatory?: boolean
}

export function DashboardSectionCard({
  title,
  description,
  href,
  icon: Icon,
  status,
  disabled = false,
  mandatory = false
}: DashboardSectionCardProps) {
  const getStatusBadge = () => {
    switch (status.type) {
      case 'incomplete':
        return (
          <Badge variant="destructive" className="text-xs">
            Incomplet
          </Badge>
        )
      case 'in-progress':
        return (
          <Badge variant="secondary" className="text-xs">
            {status.value || 'În progres'}
          </Badge>
        )
      case 'complete':
        return <Badge className="text-xs bg-green-100 text-green-800">Complet</Badge>
      case 'count':
        return (
          <Badge variant="outline" className="text-xs">
            {status.value || 0}
          </Badge>
        )
      case 'empty':
        return null
    }
  }

  const CardWrapper = disabled ? 'div' : Link

  return (
    <CardWrapper
      href={disabled ? '' : href}
      className={cn(
        'block transition-all',
        !disabled && 'hover:scale-[1.02] hover:shadow-lg cursor-pointer',
        disabled && 'cursor-not-allowed opacity-70'
      )}
    >
      <Card className="h-full rounded-md">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="p-2 bg-primaryOrange/10 rounded-lg">
              <Icon className="h-6 w-6 text-primaryOrange" />
            </div>
            <div className="flex flex-col items-end gap-1">
              {mandatory && (
                <Badge variant="outline" className="text-xs bg-orange-50  border-primaryOrange mb-2">
                  Obligatoriu
                </Badge>
              )}
              {getStatusBadge()}
            </div>
          </div>
          <h3 className="mb-2">{title}</h3>
          <p>{description}</p>
          {disabled && (
            <p className="text-sm my-2 bg-primaryOrange text-white rounded-md p-2 text-center">
              Campaniile vor fi active doar după aprobarea profilului.
            </p>
          )}
        </CardContent>
      </Card>
    </CardWrapper>
  )
}
