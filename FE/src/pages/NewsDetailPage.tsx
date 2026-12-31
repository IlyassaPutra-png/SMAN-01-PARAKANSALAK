import { useParams } from 'react-router-dom'
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react'
import {
  Badge,
  Breadcrumb,
  Button,
  EmptyState,
  ImageContainer,
} from '@/components/ui'
import { NewsCard } from '@/components/cards'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { newsArticles } from '@/data/news'
import { formatIndonesianDate } from '@/utils/date'

export function NewsDetailPage() {
  const { slug } = useParams<{ slug: string }>()

  const publishedNews = newsArticles.filter((item) => item.status === 'published')
  const article = publishedNews.find((item) => item.slug === slug)

  useDocumentTitle(
    article ? article.title : 'Berita Tidak Ditemukan',
    article?.excerpt,
  )

  if (!article) {
    return (
      <div className="editorial-container py-16">
        <EmptyState
          title="Artikel Berita Tidak Ditemukan"
          description="Artikel yang Anda cari mungkin telah dipindahkan atau tautannya tidak sesuai."
          action={
            <Button to="/berita" variant="primary">
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Daftar Berita</span>
            </Button>
          }
        />
      </div>
    )
  }

  const relatedNews = publishedNews
    .filter((item) => item.id !== article.id)
    .sort((a, b) => (a.category === article.category ? -1 : b.category === article.category ? 1 : 0))
    .slice(0, 3)

  return (
    <article className="pb-16">
      {/* Header */}
      <header className="border-b border-line bg-surface py-10 sm:py-12">
        <div className="editorial-container max-w-4xl">
          <Breadcrumb
            items={[
              { label: 'Berita', to: '/berita' },
              { label: article.category },
            ]}
            className="mb-6"
          />

          <div className="space-y-4">
            <Badge variant="yellow" size="md">
              {article.category}
            </Badge>

            <h1 className="text-h1">{article.title}</h1>

            <p className="text-lead">{article.excerpt}</p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-4 text-sm text-ink-secondary">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4 text-secondary" />
                <span>
                  {article.author} <span className="text-ink-muted">({article.authorRole})</span>
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-secondary" />
                <time dateTime={article.publishedAt}>
                  {formatIndonesianDate(article.publishedAt)}
                </time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-secondary" />
                <span>{article.readingTime}</span>
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Body & Sidebar */}
      <div className="editorial-container pt-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Article Content */}
          <div className="space-y-8 lg:col-span-8">
            <ImageContainer
              src={article.image}
              alt={article.title}
              aspectRatio="16/9"
              priority
              caption={article.imageCaption}
            />

            <div className="editorial-prose rounded-[var(--radius-xl)] border border-line bg-surface p-6 sm:p-8">
              {article.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-line pt-6">
              <Button to="/berita" variant="outline" size="md">
                <ArrowLeft className="h-4 w-4" />
                <span>Kembali ke Berita</span>
              </Button>
            </div>
          </div>

          {/* Related News Sidebar */}
          <aside className="space-y-4 lg:col-span-4">
            <div className="rounded-[var(--radius-xl)] border border-line bg-surface p-5">
              <h2 className="font-display text-lg font-bold text-ink">Berita Terkait Lainnya</h2>
              <div className="mt-4 space-y-3">
                {relatedNews.map((item) => (
                  <NewsCard key={item.id} article={item} variant="compact" />
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  )
}
