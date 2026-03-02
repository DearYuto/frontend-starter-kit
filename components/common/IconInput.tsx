import * as React from 'react'

import { type LucideIcon } from 'lucide-react'

import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface IconInputProps extends React.ComponentProps<'input'> {
  icon?: LucideIcon
  iconPosition?: 'left' | 'right'
  iconClassName?: string
}

const IconInput = React.forwardRef<HTMLInputElement, IconInputProps>(
  ({ icon: Icon, iconPosition = 'left', iconClassName, className, ...props }, ref) => {
    return (
      <div className="group relative">
        {Icon && (
          <div
            className={cn(
              'pointer-events-none absolute top-1/2 -translate-y-1/2',
              iconPosition === 'left' ? 'left-3' : 'right-3'
            )}
          >
            <Icon
              className={cn(
                'size-4 text-muted-foreground transition-colors group-focus-within:text-primary',
                iconClassName
              )}
            />
          </div>
        )}
        <Input
          ref={ref}
          className={cn(
            Icon && iconPosition === 'left' && 'pl-10',
            Icon && iconPosition === 'right' && 'pr-10',
            className
          )}
          {...props}
        />
      </div>
    )
  }
)

IconInput.displayName = 'IconInput'

export { IconInput }
