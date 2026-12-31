import * as React from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  description?: string
  children: React.ReactNode
  maxWidth?: 'md' | 'lg' | 'xl' | '4xl'
  className?: string
}

const maxWidthClasses: Record<NonNullable<ModalProps['maxWidth']>, string> = {
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '4xl': 'max-w-4xl',
}

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  maxWidth = 'lg',
  className,
}: ModalProps) {
  React.useEffect(() => {
    if (!open) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title ?? 'Dialog'}
    >
      <div
        className="fixed inset-0 bg-ink/75 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={cn(
          'relative z-10 w-full overflow-hidden rounded-[var(--radius-xl)] border border-line bg-surface shadow-[var(--shadow-lg)]',
          maxWidthClasses[maxWidth],
          className,
        )}
      >
        {(title || description) && (
          <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-4">
            <div>
              {title && <h3 className="font-display text-lg font-bold text-ink">{title}</h3>}
              {description && <p className="mt-1 text-sm text-ink-secondary">{description}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup dialog"
              className="rounded-[var(--radius-md)] p-1.5 text-ink-secondary transition-colors hover:bg-surface-muted hover:text-ink cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        )}
        {!title && !description && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="absolute right-3 top-3 z-20 rounded-full bg-ink/70 p-2 text-white transition-colors hover:bg-ink cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        <div className="max-h-[85vh] overflow-y-auto">{children}</div>
      </div>
    </div>
  )
}
