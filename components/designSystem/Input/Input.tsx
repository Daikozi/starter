// Adapted from shadcn/ui (MIT). See docs/licenses/shadcn.md.
import { ComponentProps, FC } from 'react'

import { cn } from 'cn'

export const Input: FC<ComponentProps<'input'>> = ({ className, ...props }) => (
  <input
    data-slot="input"
    className={cn(
      'h-10 w-full min-w-0 rounded-md border border-input bg-background px-3 py-1 text-base text-foreground shadow-xs transition-[color,box-shadow] outline-none md:text-sm',
      'selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground',
      'focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50',
      'aria-invalid:border-destructive aria-invalid:ring-destructive/30',
      className,
    )}
    {...props}
  />
)
