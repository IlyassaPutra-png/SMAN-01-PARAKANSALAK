import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { PublicLayout } from '@/layouts/PublicLayout'
import { HomePage } from '@/pages/HomePage'
import { ProfilePage } from '@/pages/ProfilePage'
import { AcademicPage } from '@/pages/AcademicPage'
import { NewsListPage } from '@/pages/NewsListPage'
import { NewsDetailPage } from '@/pages/NewsDetailPage'
import { AchievementsPage } from '@/pages/AchievementsPage'
import { ExtracurricularPage } from '@/pages/ExtracurricularPage'
import { GalleryPage } from '@/pages/GalleryPage'
import { CalendarPage } from '@/pages/CalendarPage'
import { PpdbPage } from '@/pages/PpdbPage'
import { ContactPage } from '@/pages/ContactPage'
import { AlumniPage } from '@/pages/AlumniPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/profil" element={<ProfilePage />} />
          <Route path="/alumni" element={<AlumniPage />} />
          <Route path="/akademik" element={<AcademicPage />} />
          <Route path="/berita" element={<NewsListPage />} />
          <Route path="/berita/:slug" element={<NewsDetailPage />} />
          <Route path="/prestasi" element={<AchievementsPage />} />
          <Route path="/ekstrakurikuler" element={<ExtracurricularPage />} />
          <Route path="/galeri" element={<GalleryPage />} />
          <Route path="/kalender-akademik" element={<CalendarPage />} />
          <Route path="/ppdb" element={<PpdbPage />} />
          <Route path="/kontak" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
