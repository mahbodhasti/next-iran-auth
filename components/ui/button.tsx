'use client'

import * as React from 'react'
import { Loader2 } from 'lucide-react'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean
  variant?: 'primary' | 'ghost'
}

export function Button({ className = '', loading, disabled, children, variant = 'primary', ...props }: ButtonProps) {
  const isDisabled = disabled || loading
  const base = 'inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium transition focus-ring'
  const styles = variant === 'primary'
    ? 'bg-neutral-900 text-white hover:bg-neutral-800 disabled:bg-neutral-300 disabled:text-white/80'
    : 'bg-transparent text-neutral-900 hover:bg-neutral-100 disabled:text-neutral-400'
  return (
    <button
      className={`${base} ${styles} ${className}`}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      {...props}
    >
      {loading && <Loader2 className="ms-2 me-2 h-4 w-4 animate-spin" aria-hidden="true" />}
      <span>{children}</span>
    </button>
  )
}
