import { useParams } from 'react-router-dom'
import { Calendar, Clock, User } from 'lucide-react'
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
    <article className="bg-canvas pb-14 sm:pb-20">
      {/* Full-Bleed Dark Editorial Header */}
      <header className="relative overflow-hidden border-b border-line bg-[#14171a] pt-28 pb-12 sm:pt-32 sm:pb-14">
        <img
          src="/bg-sman.webp"
          alt="Gedung SMA Negeri 1 Parakansalak"
          className="absolute inset-0 h-full w-full scale-[1.03] object-cover object-center blur-[2px]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111316]/94 via-[#16191d]/84 to-[#111316]/65"
          aria-hidden="true"
        />
        <div className="editorial-container relative z-10 max-w-4xl">
          <Breadcrumb
            items={[
              { label: 'Berita', to: '/berita' },
              { label: article.category },
            ]}
            className="mb-5 text-white/70 [&_a]:text-white/75 [&_a:hover]:text-primary [&_span]:text-white [&_svg]:text-white/45"
          />

          <div className="space-y-4">
            <Badge variant="yellow" size="md">
              {article.category}
            </Badge>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {article.title}
            </h1>

            <p className="text-base leading-relaxed text-white/80 sm:text-lg">{article.excerpt}</p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-4 text-sm text-white/80">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4 text-primary" />
                <span>
                  {article.author} <span className="text-white/60">({article.authorRole})</span>
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-primary" />
                <time dateTime={article.publishedAt}>
                  {formatIndonesianDate(article.publishedAt)}
                </time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-primary" />
                <span>{article.readingTime}</span>
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Body & Sidebar in Boxed Container */}
      <div className="editorial-container mt-6 sm:mt-8">
        <div className="rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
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

              <div className="editorial-prose rounded-2xl border border-line bg-canvas p-6 sm:p-8">
                {article.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-line pt-6">
                <Button to="/berita" variant="outline" size="md">
                  <span>Kembali ke Berita</span>
                </Button>
              </div>
            </div>

            {/* Related News Sidebar */}
            <aside className="space-y-4 lg:col-span-4">
              <div className="rounded-2xl border border-line bg-canvas p-5">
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
      </div>
    </article>
  )
}
