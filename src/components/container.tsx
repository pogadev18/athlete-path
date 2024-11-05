import { cn } from '@/lib/utils'

type BoundedProps = {
  as?: React.ElementType
  className?: string
  children: React.ReactNode
}

export default function Container({ as: Component = 'section', className, children, ...restProps }: BoundedProps) {
  return (
    <Component {...restProps}>
      <div className="container">{children}</div>
    </Component>
  )
}
