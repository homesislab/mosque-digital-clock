# MASTER UI/UX BRIEF V1.0
## MOSQUE DIGITAL ECOSYSTEM

Project: Mosque Digital Clock  
Repository: homesislab/mosque-digital-clock  
Design Direction: Modern Islamic Digital Experience  
Approach: Design System First, Modular, Responsive, Accessible, AI-Ready

## 01. PRODUCT VISION
Membangun ekosistem digital masjid yang mengintegrasikan informasi waktu ibadah, pengelolaan kegiatan, komunikasi jamaah, dan operasional masjid dalam satu platform.

Produk harus memiliki identitas visual yang modern, tenang, profesional, serta tetap menghormati nilai dan karakter lingkungan masjid.

Prinsip utama:
- Function over decoration.
- Clarity over complexity.
- Consistency over individual creativity.
- Accessibility by default.
- Performance first.
- Calm and respectful experience.
- Modular and scalable architecture.

## 02. TARGET USERS
- Super Admin: Mengelola konfigurasi sistem, perangkat, hak akses, dan integrasi.
- Pengurus Masjid / DKM: Mengelola jadwal, pengumuman, agenda, konten, dan informasi masjid.
- Operator: Mengoperasikan layar digital dan memperbarui informasi harian.
- Jamaah: Melihat jadwal salat, kegiatan, pengumuman, dan informasi layanan masjid.

## 03. PRODUCT SURFACES
1. Public Display — TV dan layar digital masjid.
2. Admin Dashboard — pengelolaan sistem dan konten.
3. Mobile Web — informasi dan layanan jamaah.
4. Device Management — monitoring dan konfigurasi perangkat.

Setiap antarmuka memiliki kebutuhan interaksi berbeda, tetapi menggunakan design system yang sama.

## 04. VISUAL DESIGN DIRECTION
Menggabungkan modern minimalism, Islamic contemporary design, professional SaaS interface, calm visual hierarchy, subtle geometric patterns, dan premium digital signage.

Hindari ornamen Islam yang berlebihan, gradient terlalu mencolok, terlalu banyak warna, glassmorphism yang mengurangi keterbacaan, bayangan berlebihan, animasi dekoratif tanpa fungsi, dan dashboard generik yang terlalu padat.

Identitas Islam ditampilkan melalui komposisi, warna, tipografi Arab, dan pola geometris yang digunakan secara proporsional.

## 05. DESIGN SYSTEM
### Color System
- Primary: Emerald Green
- Secondary: Deep Forest Green
- Accent: Muted Gold
- Neutral: Slate dan Warm White

Semantic color tokens: Background, Surface, Foreground, Muted, Border, Primary, Secondary, Success, Warning, Error, Information. Seluruh warna harus mendukung light mode dan dark mode.

### Typography
- Latin: Inter atau Plus Jakarta Sans.
- Arabic: Noto Naskh Arabic.
- Numeric: Tabular numerals.
- Clock: High-legibility numeric typography.

Gunakan hierarki tipografi yang konsisten dan hindari penggunaan terlalu banyak jenis font.

### Spacing
Kelipatan 4 px: 4, 8, 12, 16, 24, 32, 48, 64, 96.

### Border Radius
Small: 6 px; Medium: 10 px; Large: 16 px; Extra Large: 24 px.

### Iconography
Gunakan satu icon library yang konsisten, seperti Lucide Icons.

## 06. PUBLIC DISPLAY EXPERIENCE
Public display merupakan antarmuka utama yang terlihat oleh jamaah.

### Display Requirements
- Mendukung resolusi HD, Full HD, dan 4K.
- Landscape dan portrait.
- Fullscreen kiosk mode.
- Tidak membutuhkan mouse atau keyboard.
- Informasi dapat dibaca dari jarak jauh.
- Layout responsif terhadap ukuran layar.
- Tidak menampilkan kontrol administratif.

### Primary Information Hierarchy
1. Waktu saat ini.
2. Waktu salat berikutnya.
3. Countdown menuju azan atau iqamah.
4. Jadwal salat harian.
5. Tanggal Hijriah dan Masehi.
6. Identitas masjid.
7. Pengumuman dan agenda.

### Display States
Normal, Pre-Adhan, Adhan, Iqamah Countdown, Prayer Mode, Post-Prayer, Friday Mode, Ramadan Mode, Announcement Mode, Emergency Announcement, Offline Mode.

Setiap state harus memiliki aturan prioritas, transisi, durasi, dan mekanisme fallback yang jelas. Prayer Mode harus mengurangi distraksi visual selama ibadah.

## 07. ADMIN DASHBOARD EXPERIENCE
Gunakan pendekatan modern SaaS dashboard.

### Navigation Architecture
Overview, Prayer Times, Display Layout, Announcements, Events & Programs, Ramadan Management, Content & Media, Devices, Mosque Profile, Users & Permissions, System Settings, Activity Logs.

### Dashboard Overview
Waktu salat berikutnya, status perangkat, jadwal kegiatan, pengumuman aktif, konten terjadwal, status sinkronisasi, peringatan sistem, quick actions.

Dashboard harus membantu pengurus mengambil tindakan, bukan sekadar menampilkan statistik.

### Interaction Requirements
Sidebar collapsible, breadcrumb navigation, search dan filtering, contextual actions, inline validation, autosave jika sesuai, confirmation untuk tindakan destruktif, toast notifications, preview sebelum publikasi, draft dan published state, undo jika memungkinkan.

## 08. DISPLAY BUILDER
Sediakan visual display builder sebagai fitur pengelolaan layar.

Kemampuan yang direncanakan: template selection, live preview, widget configuration, drag and drop, layout grid, theme customization, background customization, font scaling, display orientation, content scheduling, device assignment, preview berbagai resolusi.

Gunakan sistem draft, preview, publish, dan rollback agar perubahan tidak langsung mengganggu layar aktif.

## 09. MOBILE EXPERIENCE
Mobile web berfokus pada kebutuhan jamaah.

Fitur yang direncanakan: jadwal salat, informasi masjid, kalender kegiatan, program Ramadan, pengumuman, informasi kajian, informasi donasi, kontak pengurus.

Gunakan mobile-first design dengan navigasi sederhana, ukuran teks nyaman, dan akses informasi tanpa login jika tidak diperlukan.

## 10. RAMADAN EXPERIENCE
Sediakan mode khusus Ramadan yang dapat diaktifkan berdasarkan konfigurasi.

Komponen: countdown berbuka, jadwal imsak, jadwal sahur, jadwal tarawih, agenda kajian, program takjil, program iktikaf, informasi zakat, informasi kegiatan harian, jadwal imam dan penceramah.

Ramadan Mode tetap menggunakan design system utama dengan aksen visual khusus yang tidak berlebihan.

## 11. COMPONENT ARCHITECTURE
Bangun reusable components: Button, Input, Select, Checkbox, Switch, Dialog, Drawer, Tooltip, Dropdown, Tabs, Data Table, Card, Badge, Skeleton, Empty State, Error State, Date Picker, Time Picker, Media Uploader, Prayer Time Card, Digital Clock, Countdown Timer, Announcement Banner, Device Status, Display Preview.

Setiap komponen harus memiliki state default, hover, focus, active, disabled, loading, dan error jika relevan.

## 12. RESPONSIVE DESIGN
- Mobile: 360–767 px.
- Tablet: 768–1023 px.
- Desktop: 1024–1439 px.
- Wide Desktop: 1440 px ke atas.
- Public Display: 720p, 1080p, 4K.

Public display harus menggunakan strategi scaling tersendiri dan tidak hanya memperbesar layout desktop.

## 13. MOTION DESIGN
Animasi harus halus, ringan, dan memiliki fungsi.
- Micro-interaction: 100–200 ms.
- Standard transition: 200–300 ms.
- Display transition: 300–500 ms.

Hindari animasi terus-menerus yang mengganggu konsentrasi jamaah. Hormati prefers-reduced-motion.

## 14. ACCESSIBILITY
Target WCAG 2.2 AA untuk antarmuka interaktif.

Persyaratan: kontras warna yang memadai, keyboard navigation, visible focus indicator, accessible form labels, screen reader compatibility, semantic HTML, touch target yang nyaman, tidak menggunakan warna sebagai satu-satunya indikator, dukungan bahasa Indonesia dan Arab, dukungan RTL untuk konten yang memerlukannya.

## 15. SYSTEM STATES
Setiap halaman harus mempertimbangkan initial state, loading state, empty state, success state, error state, offline state, permission denied, partial data, session expired, maintenance state.

Jangan membiarkan pengguna menghadapi layar kosong tanpa penjelasan.

## 16. PERFORMANCE & RELIABILITY
- Optimalkan penggunaan CPU dan memori.
- Hindari unnecessary re-render.
- Gunakan lazy loading jika relevan.
- Optimalkan gambar dan media.
- Gunakan caching yang sesuai.
- Sediakan fallback ketika koneksi terputus.
- Pertahankan jadwal salat terakhir yang valid.
- Sinkronisasi waktu secara berkala.
- Tampilkan status jika data tidak lagi mutakhir.
- Pastikan countdown tidak mengalami drift yang signifikan.

Public display dirancang untuk operasional jangka panjang dan harus diuji untuk penggunaan 24/7.

## 17. AI-READY EXPERIENCE
Siapkan antarmuka untuk pengembangan fitur AI di masa depan: AI Announcement Generator, AI Content Assistant, AI Ramadan Program Planner, AI Poster Assistant, AI Activity Summary, AI Mosque Knowledge Assistant.

Konten yang dihasilkan AI harus dapat ditinjau, diedit, dan disetujui pengurus sebelum dipublikasikan. Informasi keagamaan dan jadwal ibadah harus menggunakan sumber yang dapat diverifikasi.

## 18. IMPLEMENTATION RULES FOR AI AGENTS
Sebelum melakukan implementasi:
1. Audit struktur repository.
2. Identifikasi framework dan dependencies existing.
3. Identifikasi komponen yang dapat digunakan kembali.
4. Petakan halaman, routes, state, dan data flow.
5. Identifikasi risiko perubahan.
6. Susun implementation plan.

Selama implementasi:
- Jangan mengganti framework tanpa alasan teknis.
- Jangan melakukan rewrite total tanpa persetujuan.
- Jangan menghapus fitur existing.
- Jangan menggunakan mock data pada production flow.
- Jangan hardcode konfigurasi masjid.
- Gunakan reusable components dan design tokens.
- Pertahankan kompatibilitas API.
- Pisahkan business logic dari presentation layer.
- Gunakan branch pengembangan terpisah.
- Dokumentasikan setiap perubahan signifikan.

Lakukan pengujian integrasi dan visual menyeluruh pada tahap akhir, dengan validasi dasar selama implementasi.

## 19. DEFINITION OF DONE
- Design system konsisten.
- Semua halaman target responsif.
- Tidak ada layout overflow.
- Seluruh state utama tersedia.
- Fitur existing tetap berfungsi.
- Public display dapat berjalan stabil.
- Jadwal salat dan countdown tervalidasi.
- Light dan dark mode berfungsi.
- Accessibility telah diperiksa.
- Build berhasil.
- Pengujian utama berhasil.
- Dokumentasi diperbarui.
- Perubahan siap direview sebelum merge.

## 20. FINAL DESIGN PRINCIPLE
The interface should feel modern without being distracting, Islamic without being excessive, powerful without being complicated, and reliable enough for everyday mosque operations.

Every design decision must serve the mosque, its administrators, and its congregation.
