import * as React from 'react'
import {
  Badge,
  Button,
  EmptyState,
  PageHero,
  Pagination,
  SearchInput,
} from '@/components/ui'
import { NewsCard } from '@/components/cards'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { newsArticles, newsCategories } from '@/data/news'
import { cn } from '@/lib/utils'

const ITEMS_PER_PAGE = 6

export function NewsListPage() {
  useDocumentTitle(
    'Berita & Informasi',
    'Berita terbaru, liputan kegiatan sekolah, pengumuman akademik, dan prestasi siswa SMA Negeri 1 Parakansalak.',
  )

  const [selectedCategory, setSelectedCategory] = React.useState<string>('Semua')
  const [searchQuery, setSearchQuery] = React.useState<string>('')
  const [currentPage, setCurrentPage] = React.useState<number>(1)

  const publishedNews = React.useMemo(
    () => newsArticles.filter((article) => article.status === 'published'),
    [],
  )

  const featuredArticle = React.useMemo(
    () => publishedNews.find((article) => article.featured) ?? publishedNews[0],
    [publishedNews],
  )

  const filteredNews = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return publishedNews.filter((article) => {
      const matchesCategory =
        selectedCategory === 'Semua' || article.category === selectedCategory
      const matchesQuery =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query)
      return matchesCategory && matchesQuery
    })
  }, [publishedNews, selectedCategory, searchQuery])

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    setCurrentPage(1)
  }

  const totalPages = Math.max(1, Math.ceil(filteredNews.length / ITEMS_PER_PAGE))
  const paginatedNews = filteredNews.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  )

  const showFeatured =
    selectedCategory === 'Semua' && searchQuery.trim() === '' && currentPage === 1 && featuredArticle

  const gridItems = showFeatured
    ? paginatedNews.filter((item) => item.id !== featuredArticle.id)
    : paginatedNews

  return (
    <div className="bg-canvas pb-14 sm:pb-20">
      <PageHero
        breadcrumbs={[{ label: 'Berita' }]}
        eyebrow="Publikasi Sekolah"
        title="Berita & Informasi Sekolah"
        description="Kumpulan kabar kegiatan pembelajaran, pengumuman resmi, dan aktivitas kesiswaan (konten contoh/mock untuk tahap frontend)."
        aside={
          <Badge variant="green" size="md">
            {publishedNews.length} Artikel Terbit
          </Badge>
        }
      />

      <section className="mt-6 sm:mt-8">
        <div className="editorial-container">
          <div className="space-y-8 rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
            {/* Search & Category Filter Bar */}
            <div className="flex flex-col gap-4 rounded-2xl border border-line bg-canvas p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                {newsCategories.map((category) => {
                  const isActive = selectedCategory === category
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => handleCategoryChange(category)}
                      className={cn(
                        'rounded-[var(--radius-full)] px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer sm:text-sm',
                        isActive
                          ? 'bg-primary text-ink shadow-[var(--shadow-xs)]'
                          : 'bg-surface text-ink-secondary hover:bg-line/70 hover:text-ink',
                      )}
                    >
                      {category}
                    </button>
                  )
                })}
              </div>

              <SearchInput
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Cari judul atau topik berita..."
                ariaLabel="Cari berita"
                className="lg:max-w-xs"
              />
            </div>

            {/* Featured Article */}
            {showFeatured && <NewsCard article={featuredArticle} variant="featured" />}

            {/* News Grid or Empty State */}
            {filteredNews.length === 0 ? (
              <EmptyState
                title="Berita Tidak Ditemukan"
                description="Tidak ada artikel yang cocok dengan kata kunci atau kategori yang dipilih."
                action={
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSelectedCategory('Semua')
                      setSearchQuery('')
                    }}
                  >
                    Reset Filter
                  </Button>
                }
              />
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {gridItems.map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            )}

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              className="pt-4"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
