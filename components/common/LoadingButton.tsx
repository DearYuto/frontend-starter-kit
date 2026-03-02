'use client'

import * as React from 'react'

import { motion } from 'framer-motion'
import { type LucideIcon, Loader2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

import { buttonVariants } from '../ui/button'

interface LoadingButtonProps
  extends React.ComponentProps<typeof Button>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean
  loadingText?: string
  loadingIcon?: LucideIcon
}

const LoadingButton = React.forwardRef<HTMLButtonElement, LoadingButtonProps>(
  (
    {
      children,
      isLoading = false,
      loadingText,
      loadingIcon: LoadingIcon = Loader2,
      disabled,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <motion.div whileTap={{ scale: isLoading ? 1 : 0.98 }}>
        <Button
          ref={ref}
          disabled={isLoading || disabled}
          className={cn(className)}
          {...props}
        >
          {isLoading ? (
            <>
              <LoadingIcon className="mr-2 size-4 animate-spin" />
              {loadingText || children}
            </>
          ) : (
            children
          )}
        </Button>
      </motion.div>
    )
  }
)

LoadingButton.displayName = 'LoadingButton'

export { LoadingButton }
