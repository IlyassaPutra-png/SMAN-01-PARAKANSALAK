import * as React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, id, ...props }, ref) => {
    const generatedId = React.useId()
    const inputId = id ?? generatedId

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-ink">
            {label}
            {props.required && <span className="ml-1 text-danger">*</span>}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          aria-invalid={Boolean(error)}
          className={cn(
            'flex h-11 w-full rounded-[var(--radius-md)] border bg-surface px-3.5 py-2 text-[15px] text-ink transition-colors placeholder:text-ink-muted focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60',
            error ? 'border-danger focus:border-danger focus:ring-danger/20' : 'border-line',
            className,
          )}
          {...props}
        />
        {error && (
          <p className="text-xs font-medium text-danger" role="alert">
            {error}
          </p>
        )}
        {!error && helperText && <p className="text-xs text-ink-secondary">{helperText}</p>}
      </div>
    )
  },
)
Input.displayName = 'Input'

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  helperText?: string
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helperText, id, ...props }, ref) => {
    const generatedId = React.useId()
    const textareaId = id ?? generatedId

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={textareaId} className="block text-sm font-medium text-ink">
            {label}
            {props.required && <span className="ml-1 text-danger">*</span>}
          </label>
        )}
        <textarea
          id={textareaId}
          ref={ref}
          aria-invalid={Boolean(error)}
          className={cn(
            'flex min-h-[120px] w-full rounded-[var(--radius-md)] border bg-surface px-3.5 py-2.5 text-[15px] text-ink transition-colors placeholder:text-ink-muted focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20 disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-60',
            error ? 'border-danger focus:border-danger focus:ring-danger/20' : 'border-line',
            className,
          )}
          {...props}
        />
        {error && (
          <p className="text-xs font-medium text-danger" role="alert">
            {error}
          </p>
        )}
        {!error && helperText && <p className="text-xs text-ink-secondary">{helperText}</p>}
      </div>
    )
  },
)
Textarea.displayName = 'Textarea'
