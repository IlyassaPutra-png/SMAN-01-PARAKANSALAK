import * as React from 'react'
import { ImageOff } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface ImageContainerProps {
  src: string
  alt: string
  aspectRatio?: '16/9' | '4/3' | '3/2' | '1/1' | '4/5' | 'auto'
  className?: string
  imgClassName?: string
  caption?: string
  priority?: boolean
}

const ratioClasses: Record<NonNullable<ImageContainerProps['aspectRatio']>, string> = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '3/2': 'aspect-[3/2]',
  '1/1': 'aspect-square',
  '4/5': 'aspect-[4/5]',
  auto: '',
}

export function ImageContainer({
  src,
  alt,
  aspectRatio = '16/9',
  className,
  imgClassName,
  caption,
  priority = false,
}: ImageContainerProps) {
  const [hasError, setHasError] = React.useState(false)

  return (
    <figure className={cn('overflow-hidden', className)}>
      <div
        className={cn(
          'relative w-full overflow-hidden rounded-[var(--radius-lg)] bg-surface-muted',
          ratioClasses[aspectRatio],
        )}
      >
        {hasError ? (
          <div className="flex h-full min-h-[160px] w-full flex-col items-center justify-center gap-2 bg-surface-muted p-4 text-center text-ink-muted">
            <ImageOff className="h-6 w-6" />
            <span className="text-xs">Dokumentasi belum tersedia</span>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setHasError(true)}
            className={cn('h-full w-full object-cover object-center', imgClassName)}
          />
        )}
      </div>
      {caption && (
        <figcaption className="mt-2 text-xs leading-relaxed text-ink-secondary">{caption}</figcaption>
      )}
    </figure>
  )
}
