import { ArrowLeft } from 'lucide-react'
import { Button, EmptyState } from '@/components/ui'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'

export function NotFoundPage() {
  useDocumentTitle('Halaman Tidak Ditemukan')

  return (
    <div className="editorial-container py-20">
      <EmptyState
        title="Halaman Tidak Ditemukan (404)"
        description="Maaf, halaman yang Anda tuju tidak tersedia atau alamat URL telah berubah."
        action={
          <Button to="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </Button>
        }
      />
    </div>
  )
}
