import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, Clock } from 'lucide-react'
import { Badge, Card, ImageContainer } from '@/components/ui'
import { formatIndonesianDate } from '@/utils/date'
import type { NewsArticle } from '@/types'
import { cn } from '@/lib/utils'

export interface NewsCardProps {
  article: NewsArticle
  variant?: 'default' | 'featured' | 'compact'
  className?: string
}

export function NewsCard({ article, variant = 'default', className }: NewsCardProps) {
  if (variant === 'featured') {
    return (
      <Card
        interactive
        accent="left-yellow"
        className={cn(
          'group overflow-hidden grid grid-cols-1 lg:grid-cols-12 border-line',
          className,
        )}
      >
        <Link
          to={`/berita/${article.slug}`}
          className="lg:col-span-7 overflow-hidden block bg-surface-muted"
        >
          <ImageContainer
            src={article.image}
            alt={article.title}
            aspectRatio="16/9"
            className="h-full"
            imgClassName="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="yellow" size="md">
                {article.category}
              </Badge>
              <span className="inline-flex items-center gap-1.5 text-xs text-ink-secondary">
                <Calendar className="h-3.5 w-3.5" />
                {formatIndonesianDate(article.publishedAt)}
              </span>
            </div>

            <Link to={`/berita/${article.slug}`} className="block">
              <h3 className="font-display text-2xl font-bold leading-snug text-ink transition-colors group-hover:text-secondary sm:text-[26px]">
                {article.title}
              </h3>
            </Link>

            <p className="text-[15px] leading-relaxed text-ink-secondary line-clamp-3">
              {article.excerpt}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
            <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
              <Clock className="h-3.5 w-3.5" />
              {article.readingTime}
            </span>
            <Link
              to={`/berita/${article.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary transition-colors hover:text-secondary-dark"
            >
              <span>Baca Selengkapnya</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </Card>
    )
  }

  if (variant === 'compact') {
    return (
      <Link
        to={`/berita/${article.slug}`}
        className={cn(
          'group flex gap-4 rounded-[var(--radius-lg)] border border-line bg-surface p-3.5 transition-all hover:border-ink/25 hover:shadow-[var(--shadow-sm)]',
          className,
        )}
      >
        <div className="h-20 w-24 shrink-0 overflow-hidden rounded-[var(--radius-md)] bg-surface-muted">
          <img
            src={article.image}
            alt={article.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
            {article.category}
          </span>
          <h4 className="font-display text-sm font-bold leading-snug text-ink line-clamp-2 group-hover:text-secondary">
            {article.title}
          </h4>
          <p className="text-xs text-ink-muted">{formatIndonesianDate(article.publishedAt)}</p>
        </div>
      </Link>
    )
  }

  return (
    <Card
      interactive
      accent="top-green"
      className={cn('group flex h-full flex-col overflow-hidden', className)}
    >
      <Link to={`/berita/${article.slug}`} className="block overflow-hidden">
        <ImageContainer
          src={article.image}
          alt={article.title}
          aspectRatio="16/9"
          className="rounded-none"
          imgClassName="rounded-none transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <Badge variant="green" size="sm">
              {article.category}
            </Badge>
            <span className="text-xs text-ink-muted">
              {formatIndonesianDate(article.publishedAt, 'd MMM yyyy')}
            </span>
          </div>

          <Link to={`/berita/${article.slug}`} className="block">
            <h3 className="font-display text-lg font-bold leading-snug text-ink line-clamp-2 transition-colors group-hover:text-secondary">
              {article.title}
            </h3>
          </Link>

          <p className="text-sm leading-relaxed text-ink-secondary line-clamp-3">
            {article.excerpt}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-line pt-3.5">
          <span className="text-xs text-ink-muted">{article.readingTime}</span>
          <Link
            to={`/berita/${article.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-secondary hover:text-secondary-dark"
          >
            <span>Baca</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </Card>
  )
}
