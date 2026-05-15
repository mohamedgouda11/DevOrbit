import { forwardRef } from 'react'
import { cn } from '../lib/utils'

const variants = {
  primary:
    'bg-teal-600 text-white hover:bg-teal-700 shadow-sm dark:bg-teal-500 dark:hover:bg-teal-600',
  secondary:
    'bg-slate-200 text-slate-900 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700',
  outline:
    'border-2 border-teal-600 text-teal-700 hover:bg-teal-50 dark:border-teal-500 dark:text-teal-300 dark:hover:bg-teal-950/50',
  ghost: 'text-teal-700 hover:bg-teal-50 dark:text-teal-300 dark:hover:bg-slate-800',
  danger: 'bg-red-600 text-white hover:bg-red-700',
}

export const Button = forwardRef(function Button(
  { className, variant = 'primary', size = 'md', children, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center font-medium rounded-xl transition-transform duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        size === 'sm' && 'text-sm px-3 py-1.5',
        size === 'md' && 'text-sm px-5 py-2.5',
        size === 'lg' && 'text-base px-7 py-3',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
})
