import { clsx } from 'clsx'

interface MenuIconProps {
  className?: string
  color?: string
  strokeWidth?: number
  size?: 'sm' | 'md' | 'lg' | 'custom'
  customSize?: string
  variant?: 'default' | 'minimal' | 'dots'
}

export const MenuIcon = ({
  className = '',
  color = 'currentColor',
  strokeWidth = 2,
  size = 'md',
  customSize = '',
  variant = 'default'
}: MenuIconProps) => {
  // Size mappings
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
    custom: customSize
  }

  // Determine which lines to show based on variant
  const showFirstLine = true // Always show first line
  const showSecondLine = true // Always show middle line
  const showThirdLine = true // Always show third line

  // All lines should have rounded corners
  const lineCap = 'round'

  // Third line length varies by variant
  const thirdLineWidth = variant === 'minimal' ? '50%' : '100%'

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={clsx(sizeClasses[size], 'transition-colors duration-200', className)}
      aria-hidden="true"
    >
      {showFirstLine && (
        <path d="M4 8H20" stroke={color} strokeWidth={strokeWidth} strokeLinecap={lineCap} strokeLinejoin="round" />
      )}

      <path d="M4 12H20" stroke={color} strokeWidth={strokeWidth} strokeLinecap={lineCap} strokeLinejoin="round" />

      {showThirdLine && (
        <path
          d={variant === 'minimal' ? 'M4 16H12' : 'M4 16H20'}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap={lineCap}
          strokeLinejoin="round"
        />
      )}
    </svg>
  )
}
