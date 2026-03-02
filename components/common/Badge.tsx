import * as React from 'react'

import { type VariantProps, cva } from 'class-variance-authority'
import { type LucideIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full font-medium transition-all',
  {
    variants: {
      variant: {
        default:
          'bg-primary/10 text-primary border border-primary/20 dark:bg-primary/20',
        secondary:
          'bg-secondary/50 text-secondary-foreground border border-secondary/20',
        outline:
          'border border-border bg-background text-foreground hover:bg-accent',
        destructive:
          'bg-destructive/10 text-destructive border border-destructive/20 dark:bg-destructive/20',
        success:
          'bg-green-500/10 text-green-700 border border-green-500/20 dark:bg-green-500/20 dark:text-green-400',
      },
      size: {
        sm: 'text-xs px-1.5 py-0.5',
        default: 'text-xs px-2 py-1',
        lg: 'text-sm px-2.5 py-1',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

interface BadgeProps
  extends React.ComponentProps<'span'>,
    VariantProps<typeof badgeVariants> {
  icon?: LucideIcon
  dot?: boolean
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, icon: Icon, dot, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(badgeVariants({ variant, size }), className)}
        {...props}
      >
        {dot && (
          <span
            className={cn(
              'size-1.5 rounded-full',
              variant === 'default' && 'bg-primary',
              variant === 'secondary' && 'bg-secondary-foreground',
              variant === 'outline' && 'bg-foreground',
              variant === 'destructive' && 'bg-destructive',
              variant === 'success' && 'bg-green-600 dark:bg-green-400'
            )}
            aria-hidden="true"
          />
        )}
        {Icon && <Icon className="size-3" />}
        {children}
      </span>
    )
  }
)

Badge.displayName = 'Badge'

export { Badge, badgeVariants }
