'use client'

import { cn } from '@/lib/utils'

interface GradientTextProps {
  children: React.ReactNode
  className?: string
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

export function GradientText({ 
  children, 
  className,
  as: Component = 'span' 
}: GradientTextProps) {
  return (
    <Component 
      className={cn(
        'bg-[linear-gradient(135deg,#5B5FEF_0%,#00D9A5_100%)] bg-clip-text text-transparent',
        className
      )}
    >
      {children}
    </Component>
  )
}
