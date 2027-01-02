import * as React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { Badge, Button, Card, Input, PageHero, Textarea } from '@/components/ui'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { schoolInfo } from '@/data/school'

const contactSchema = z.object({
  name: z.string().trim().min(3, 'Nama lengkap minimal 3 karakter.'),
  email: z.string().trim().email('Masukkan alamat email yang valid.'),
  subject: z.string().trim().min(4, 'Subjek pesan minimal 4 karakter.'),
  message: z.string().trim().min(12, 'Isi pesan minimal 12 karakter.'),
})

type ContactFormValues = z.infer<typeof contactSchema>

export function ContactPage() {
  useDocumentTitle(
    'Kontak & Lokasi',
    'Informasi alamat, kontak resmi, jam layanan, peta lokasi, dan formulir pertanyaan SMA Negeri 1 Parakansalak.',
  )

  const [submittedDemo, setSubmittedDemo] = React.useState<ContactFormValues | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  })

  const onSubmit = (values: ContactFormValues) => {
    setSubmittedDemo(values)
    reset()
  }

  return (
    <div className="bg-canvas pb-14 sm:pb-20">
      <PageHero
        breadcrumbs={[{ label: 'Kontak' }]}
        eyebrow="Layanan Informasi"
        title="Kontak & Lokasi Sekolah"
        description="Informasi alamat, kanal komunikasi, dan lokasi SMA Negeri 1 Parakansalak di Kabupaten Sukabumi."
      />

      <section className="mt-6 sm:mt-8">
        <div className="editorial-container">
          <div className="rounded-[28px] border border-line bg-surface p-6 shadow-[var(--shadow-sm)] sm:rounded-[32px] sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left: Info & Map */}
              <div className="space-y-6 lg:col-span-5">
                <Card className="space-y-5 bg-canvas p-6">
                  <div>
                    <Badge variant="green" size="sm">
                      Informasi Kontak
                    </Badge>
                    <h2 className="mt-2 font-display text-xl font-bold text-ink">
                      {schoolInfo.name}
                    </h2>
                  </div>

                  <div className="space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                      <div>
                        <p className="font-semibold text-ink">Alamat</p>
                        <p className="text-ink-secondary">{schoolInfo.address}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                      <div>
                        <p className="font-semibold text-ink">Telepon</p>
                        <p className="text-ink-secondary">{schoolInfo.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                      <div>
                        <p className="font-semibold text-ink">Email</p>
                        <p className="text-ink-secondary">{schoolInfo.email}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                      <div>
                        <p className="font-semibold text-ink">Jam Layanan Administrasi</p>
                        <p className="text-ink-secondary">{schoolInfo.operationalHours}</p>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Map Embed */}
                <Card className="overflow-hidden bg-canvas">
                  <div className="border-b border-line px-5 py-3.5">
                    <h3 className="font-display text-sm font-bold text-ink">
                      Peta Wilayah Parakansalak, Sukabumi
                    </h3>
                  </div>
                  <div className="aspect-[4/3] w-full bg-surface-muted">
                    <iframe
                      title="Peta Lokasi Kecamatan Parakansalak Sukabumi"
                      src="https://www.openstreetmap.org/export/embed.html?bbox=106.66%2C-6.82%2C106.76%2C-6.73&layer=mapnik"
                      className="h-full w-full border-0"
                      loading="lazy"
                    />
                  </div>
                </Card>
              </div>

              {/* Right: Contact Form (Frontend Demo State) */}
              <div className="lg:col-span-7">
                <Card className="bg-canvas p-6 sm:p-8">
                  <div className="space-y-2 border-b border-line pb-5">
                    <Badge variant="yellow" size="sm">
                      Simulasi Antarmuka Formulir
                    </Badge>
                    <h2 className="font-display text-2xl font-bold text-ink">
                      Kirim Pesan / Pertanyaan
                    </h2>
                    <p className="text-sm text-ink-secondary">
                      Formulir ini dilengkapi validasi frontend. Pada tahap pengembangan saat ini,
                      pengiriman pesan berjalan sebagai demonstrasi lokal dan belum terhubung ke
                      server email sekolah.
                    </p>
                  </div>

                  {submittedDemo && (
                    <div
                      role="status"
                      className="mt-6 rounded-[var(--radius-lg)] border border-secondary/30 bg-secondary-light p-4 text-sm text-ink"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                        <div className="space-y-1">
                          <p className="font-display font-bold text-secondary-dark">
                            Validasi Formulir Berhasil (Mode Demonstrasi)
                          </p>
                          <p className="text-ink-secondary">
                            Data formulir atas nama <strong>{submittedDemo.name}</strong> (
                            {submittedDemo.email}) dengan subjek “{submittedDemo.subject}” telah
                            divalidasi di sisi frontend. Pesan ini <strong>tidak dikirim</strong> ke
                            server sekolah karena backend belum diintegrasikan pada fase ini.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <Input
                        label="Nama Lengkap"
                        placeholder="Contoh: Ahmad Fauzi"
                        required
                        error={errors.name?.message}
                        {...register('name')}
                      />
                      <Input
                        label="Alamat Email"
                        type="email"
                        placeholder="nama@contoh.id"
                        required
                        error={errors.email?.message}
                        {...register('email')}
                      />
                    </div>

                    <Input
                      label="Subjek Pesan"
                      placeholder="Contoh: Informasi SPMB / Kunjungan Sekolah"
                      required
                      error={errors.subject?.message}
                      {...register('subject')}
                    />

                    <Textarea
                      label="Isi Pesan"
                      placeholder="Tuliskan pertanyaan atau keperluan Anda secara jelas..."
                      required
                      error={errors.message?.message}
                      {...register('message')}
                    />

                    <div className="flex flex-col gap-3 rounded-[var(--radius-md)] border border-line bg-surface p-3.5 text-xs text-ink-secondary sm:flex-row sm:items-center sm:justify-between">
                      <span className="inline-flex items-center gap-1.5">
                        <Info className="h-4 w-4 shrink-0 text-info" />
                        Mode frontend-only: tidak ada data yang dikirim ke database.
                      </span>
                      <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
                        <Send className="h-4 w-4" />
                        <span>Uji Validasi & Kirim Demo</span>
                      </Button>
                    </div>
                  </form>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
