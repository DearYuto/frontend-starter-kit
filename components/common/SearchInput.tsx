'use client'

import * as React from 'react'

import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'

import { IconInput } from './IconInput'

interface SearchInputProps
  extends Omit<React.ComponentProps<'input'>, 'type' | 'onChange'> {
  onClear?: () => void
  onSearch?: (value: string) => void
  showSearchButton?: boolean
  value?: string
  onChange?: (value: string) => void
}

const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  (
    {
      onClear,
      onSearch,
      // showSearchButton is reserved for future use
      showSearchButton: _showSearchButton = false,
      value: controlledValue,
      onChange,
      className,
      ...props
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = React.useState('')
    const isControlled = controlledValue !== undefined
    const value = isControlled ? controlledValue : internalValue

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value
      if (!isControlled) {
        setInternalValue(newValue)
      }
      onChange?.(newValue)
    }

    const handleClear = () => {
      if (!isControlled) {
        setInternalValue('')
      }
      onClear?.()
      onChange?.('')
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter' && onSearch) {
        e.preventDefault()
        onSearch(value)
      }
    }

    return (
      <div className="relative">
        <IconInput
          ref={ref}
          type="search"
          icon={Search}
          iconPosition="left"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          className={className}
          {...props}
        />

        {/* Clear Button */}
        <AnimatePresence>
          {value && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              onClick={handleClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="size-4" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    )
  }
)

SearchInput.displayName = 'SearchInput'

export { SearchInput }
