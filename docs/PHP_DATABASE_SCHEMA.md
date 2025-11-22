# Database Schema untuk Website Desa Ngombakan
## Backend: PHP + MySQL

---

## 📋 Daftar Tabel

1. **site_settings** - Konfigurasi website
2. **hero_section** - Hero section homepage
3. **profil_desa** - Profil desa
4. **struktur_pemerintahan** - Kepala desa dan perangkat desa
5. **lembaga** - Master data lembaga (RT, RW, BPD, dll)
6. **lembaga_perangkat** - Perangkat/anggota lembaga
7. **berita** - Berita desa
8. **artikel** - Artikel
9. **galeri** - Galeri foto dan video
10. **agenda** - Agenda kegiatan
11. **aduan** - Aduan masyarakat
12. **peraturan_desa** - Peraturan dan dokumen hukum
13. **faq** - Frequently Asked Questions
14. **koperasi** - Informasi koperasi
15. **koperasi_produk** - Produk koperasi
16. **layanan** - Layanan administrasi (KK, KTP, Akta)
17. **jadwal_pelayanan** - Jadwal pelayanan kantor desa
18. **users** - User admin
19. **media_files** - File storage tracking

---

## 📊 Struktur Tabel Detail

### 1. site_settings
Konfigurasi umum website yang bisa diubah dari admin.

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| site_name | VARCHAR(255) | NOT NULL | Nama website (default: "Desa Ngombakan") |
| site_tagline | VARCHAR(255) | NULL | Tagline website |
| site_description | TEXT | NULL | Deskripsi website |
| site_logo | VARCHAR(255) | NULL | Path logo website |
| site_favicon | VARCHAR(255) | NULL | Path favicon |
| contact_email | VARCHAR(255) | NULL | Email kontak |
| contact_phone | VARCHAR(50) | NULL | Nomor telepon |
| contact_address | TEXT | NULL | Alamat lengkap |
| maps_embed_url | TEXT | NULL | URL embed Google Maps |
| facebook_url | VARCHAR(255) | NULL | URL Facebook |
| twitter_url | VARCHAR(255) | NULL | URL Twitter/X |
| instagram_url | VARCHAR(255) | NULL | URL Instagram |
| youtube_url | VARCHAR(255) | NULL | URL YouTube |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Waktu diupdate |

---

### 2. hero_section
Hero section di homepage yang customizable.

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| title | VARCHAR(255) | NOT NULL | Judul hero |
| subtitle | TEXT | NULL | Subtitle/deskripsi |
| background_image | VARCHAR(255) | NULL | Path background image |
| button_primary_text | VARCHAR(100) | NULL | Text button primary |
| button_primary_link | VARCHAR(255) | NULL | Link button primary |
| button_secondary_text | VARCHAR(100) | NULL | Text button secondary |
| button_secondary_link | VARCHAR(255) | NULL | Link button secondary |
| is_active | TINYINT(1) | DEFAULT 1 | Status aktif (1=aktif, 0=nonaktif) |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Waktu diupdate |

---

### 3. profil_desa
Profil desa yang bisa diubah dari admin.

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| nama_desa | VARCHAR(255) | NOT NULL | Nama desa |
| kode_desa | VARCHAR(50) | NULL | Kode desa |
| kecamatan | VARCHAR(255) | NULL | Nama kecamatan |
| kabupaten | VARCHAR(255) | NULL | Nama kabupaten |
| provinsi | VARCHAR(255) | NULL | Nama provinsi |
| kode_pos | VARCHAR(10) | NULL | Kode pos |
| sejarah | TEXT | NULL | Sejarah desa |
| visi | TEXT | NULL | Visi desa |
| misi | TEXT | NULL | Misi desa |
| luas_wilayah | DECIMAL(10,2) | NULL | Luas wilayah (km²) |
| batas_utara | VARCHAR(255) | NULL | Batas wilayah utara |
| batas_selatan | VARCHAR(255) | NULL | Batas wilayah selatan |
| batas_timur | VARCHAR(255) | NULL | Batas wilayah timur |
| batas_barat | VARCHAR(255) | NULL | Batas wilayah barat |
| jumlah_penduduk | INT | NULL | Jumlah penduduk |
| jumlah_kk | INT | NULL | Jumlah kepala keluarga |
| jumlah_laki | INT | NULL | Jumlah penduduk laki-laki |
| jumlah_perempuan | INT | NULL | Jumlah penduduk perempuan |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Waktu diupdate |

---

### 4. struktur_pemerintahan
Struktur pemerintahan desa (Kepala Desa, Sekretaris, Perangkat).

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| nama | VARCHAR(255) | NOT NULL | Nama lengkap |
| jabatan | VARCHAR(255) | NOT NULL | Jabatan |
| kategori | ENUM('kepala_desa', 'perangkat_desa', 'kepala_dusun') | NOT NULL | Kategori jabatan |
| nip | VARCHAR(50) | NULL | NIP |
| foto | VARCHAR(255) | NULL | Path foto |
| email | VARCHAR(255) | NULL | Email |
| telepon | VARCHAR(50) | NULL | Nomor telepon |
| alamat | TEXT | NULL | Alamat rumah |
| facebook | VARCHAR(255) | NULL | Username Facebook |
| twitter | VARCHAR(255) | NULL | Username Twitter/X |
| instagram | VARCHAR(255) | NULL | Username Instagram |
| urutan | INT | DEFAULT 0 | Urutan tampil |
| is_active | TINYINT(1) | DEFAULT 1 | Status aktif |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Waktu diupdate |

---

### 5. lembaga
Master data lembaga desa (RT, RW, BPD, PKK, dll).

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| nama_lembaga | VARCHAR(255) | NOT NULL | Nama lembaga |
| slug | VARCHAR(255) | UNIQUE, NOT NULL | Slug untuk URL |
| tipe | ENUM('rt', 'rw', 'bpd', 'pkk', 'karang_taruna', 'posyandu', 'lainnya') | NOT NULL | Tipe lembaga |
| deskripsi | TEXT | NULL | Deskripsi lembaga |
| jumlah_anggota | INT | DEFAULT 0 | Jumlah anggota |
| alamat_sekretariat | TEXT | NULL | Alamat sekretariat |
| telepon | VARCHAR(50) | NULL | Nomor telepon |
| email | VARCHAR(255) | NULL | Email |
| program_kegiatan | TEXT | NULL | Program dan kegiatan |
| is_active | TINYINT(1) | DEFAULT 1 | Status aktif |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Waktu diupdate |

---

### 6. lembaga_perangkat
Perangkat/anggota lembaga.

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| lembaga_id | INT | FOREIGN KEY → lembaga(id) | ID lembaga |
| nama | VARCHAR(255) | NOT NULL | Nama lengkap |
| jabatan | VARCHAR(255) | NOT NULL | Jabatan |
| foto | VARCHAR(255) | NULL | Path foto |
| email | VARCHAR(255) | NULL | Email |
| telepon | VARCHAR(50) | NULL | Nomor telepon |
| alamat | TEXT | NULL | Alamat |
| facebook | VARCHAR(255) | NULL | Username Facebook |
| twitter | VARCHAR(255) | NULL | Username Twitter/X |
| instagram | VARCHAR(255) | NULL | Username Instagram |
| urutan | INT | DEFAULT 0 | Urutan tampil |
| is_active | TINYINT(1) | DEFAULT 1 | Status aktif |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Waktu diupdate |

**Relasi:**
- `lembaga_id` → `lembaga.id` (ON DELETE CASCADE)

---

### 7. berita
Berita desa.

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| judul | VARCHAR(255) | NOT NULL | Judul berita |
| slug | VARCHAR(255) | UNIQUE, NOT NULL | Slug untuk URL |
| kategori | VARCHAR(100) | NULL | Kategori berita |
| ringkasan | TEXT | NULL | Ringkasan berita |
| konten | LONGTEXT | NOT NULL | Konten berita |
| gambar_utama | VARCHAR(255) | NULL | Path gambar utama |
| penulis | VARCHAR(255) | NULL | Nama penulis |
| views | INT | DEFAULT 0 | Jumlah views |
| is_published | TINYINT(1) | DEFAULT 1 | Status publish |
| published_at | TIMESTAMP | NULL | Waktu publish |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Waktu diupdate |

---

### 8. artikel
Artikel.

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| judul | VARCHAR(255) | NOT NULL | Judul artikel |
| slug | VARCHAR(255) | UNIQUE, NOT NULL | Slug untuk URL |
| kategori | VARCHAR(100) | NULL | Kategori artikel |
| ringkasan | TEXT | NULL | Ringkasan artikel |
| konten | LONGTEXT | NOT NULL | Konten artikel |
| gambar_utama | VARCHAR(255) | NULL | Path gambar utama |
| penulis | VARCHAR(255) | NULL | Nama penulis |
| views | INT | DEFAULT 0 | Jumlah views |
| is_published | TINYINT(1) | DEFAULT 1 | Status publish |
| published_at | TIMESTAMP | NULL | Waktu publish |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Waktu diupdate |

---

### 9. galeri
Galeri foto dan video.

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| judul | VARCHAR(255) | NOT NULL | Judul media |
| deskripsi | TEXT | NULL | Deskripsi media |
| tipe | ENUM('foto', 'video') | NOT NULL | Tipe media |
| file_path | VARCHAR(255) | NULL | Path file (untuk foto) |
| video_url | VARCHAR(255) | NULL | URL video (YouTube/Vimeo) |
| thumbnail | VARCHAR(255) | NULL | Path thumbnail |
| kategori | VARCHAR(100) | NULL | Kategori galeri |
| urutan | INT | DEFAULT 0 | Urutan tampil |
| is_active | TINYINT(1) | DEFAULT 1 | Status aktif |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Waktu diupdate |

---

### 10. agenda
Agenda kegiatan desa.

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| judul | VARCHAR(255) | NOT NULL | Judul agenda |
| deskripsi | TEXT | NULL | Deskripsi agenda |
| tanggal_mulai | DATE | NOT NULL | Tanggal mulai |
| tanggal_selesai | DATE | NULL | Tanggal selesai |
| waktu_mulai | TIME | NULL | Waktu mulai |
| waktu_selesai | TIME | NULL | Waktu selesai |
| lokasi | VARCHAR(255) | NULL | Lokasi kegiatan |
| kategori | VARCHAR(100) | NULL | Kategori agenda |
| penyelenggara | VARCHAR(255) | NULL | Penyelenggara |
| is_active | TINYINT(1) | DEFAULT 1 | Status aktif |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Waktu diupdate |

---

### 11. aduan
Aduan masyarakat.

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| nama_pelapor | VARCHAR(255) | NOT NULL | Nama pelapor |
| email | VARCHAR(255) | NULL | Email pelapor |
| telepon | VARCHAR(50) | NULL | Nomor telepon |
| kategori | VARCHAR(100) | NOT NULL | Kategori aduan |
| judul | VARCHAR(255) | NOT NULL | Judul aduan |
| deskripsi | TEXT | NOT NULL | Deskripsi aduan |
| lokasi | VARCHAR(255) | NULL | Lokasi kejadian |
| lampiran | VARCHAR(255) | NULL | Path file lampiran |
| status | ENUM('pending', 'diproses', 'selesai', 'ditolak') | DEFAULT 'pending' | Status aduan |
| tanggapan | TEXT | NULL | Tanggapan dari admin |
| tanggal_tanggapan | TIMESTAMP | NULL | Waktu tanggapan |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Waktu diupdate |

---

### 12. peraturan_desa
Peraturan dan dokumen hukum desa.

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| nomor_peraturan | VARCHAR(100) | NOT NULL | Nomor peraturan |
| judul | VARCHAR(255) | NOT NULL | Judul peraturan |
| deskripsi | TEXT | NULL | Deskripsi peraturan |
| kategori | VARCHAR(100) | NULL | Kategori peraturan |
| tanggal_penetapan | DATE | NULL | Tanggal penetapan |
| file_path | VARCHAR(255) | NULL | Path file PDF |
| file_size | INT | NULL | Ukuran file (bytes) |
| is_active | TINYINT(1) | DEFAULT 1 | Status aktif |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Waktu diupdate |

---

### 13. faq
Frequently Asked Questions.

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| pertanyaan | TEXT | NOT NULL | Pertanyaan |
| jawaban | TEXT | NOT NULL | Jawaban |
| kategori | VARCHAR(100) | NULL | Kategori FAQ |
| urutan | INT | DEFAULT 0 | Urutan tampil |
| is_active | TINYINT(1) | DEFAULT 1 | Status aktif |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Waktu diupdate |

---

### 14. koperasi
Informasi koperasi desa.

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| nama_koperasi | VARCHAR(255) | NOT NULL | Nama koperasi |
| deskripsi | TEXT | NULL | Deskripsi koperasi |
| visi | TEXT | NULL | Visi koperasi |
| misi | TEXT | NULL | Misi koperasi |
| alamat | TEXT | NULL | Alamat koperasi |
| telepon | VARCHAR(50) | NULL | Nomor telepon |
| email | VARCHAR(255) | NULL | Email |
| jam_operasional | TEXT | NULL | Jam operasional |
| layanan | TEXT | NULL | Layanan yang ditawarkan |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Waktu diupdate |

---

### 15. koperasi_produk
Produk koperasi.

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| nama_produk | VARCHAR(255) | NOT NULL | Nama produk |
| deskripsi | TEXT | NULL | Deskripsi produk |
| kategori | VARCHAR(100) | NULL | Kategori produk |
| harga | DECIMAL(15,2) | NULL | Harga produk |
| satuan | VARCHAR(50) | NULL | Satuan (kg, liter, dll) |
| gambar | VARCHAR(255) | NULL | Path gambar produk |
| stok | INT | DEFAULT 0 | Stok tersedia |
| is_active | TINYINT(1) | DEFAULT 1 | Status aktif |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Waktu diupdate |

---

### 16. layanan
Layanan administrasi desa (KK, KTP, Akta).

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| nama_layanan | VARCHAR(255) | NOT NULL | Nama layanan |
| slug | VARCHAR(255) | UNIQUE, NOT NULL | Slug untuk URL |
| deskripsi | TEXT | NULL | Deskripsi layanan |
| icon | VARCHAR(100) | NULL | Icon class (lucide-react) |
| waktu_proses | VARCHAR(100) | NULL | Estimasi waktu proses |
| biaya | VARCHAR(100) | NULL | Biaya layanan |
| syarat | TEXT | NULL | Syarat-syarat (JSON array) |
| prosedur | TEXT | NULL | Prosedur/langkah (JSON array) |
| catatan | TEXT | NULL | Catatan tambahan |
| urutan | INT | DEFAULT 0 | Urutan tampil |
| is_active | TINYINT(1) | DEFAULT 1 | Status aktif |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Waktu diupdate |

---

### 17. jadwal_pelayanan
Jadwal pelayanan kantor desa.

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| hari | ENUM('senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu') | NOT NULL | Hari |
| jam_buka | TIME | NULL | Jam buka |
| jam_tutup | TIME | NULL | Jam tutup |
| is_buka | TINYINT(1) | DEFAULT 1 | Status buka (1=buka, 0=tutup) |
| keterangan | VARCHAR(255) | NULL | Keterangan tambahan |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Waktu diupdate |

---

### 18. users
User admin untuk login dashboard.

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| username | VARCHAR(100) | UNIQUE, NOT NULL | Username |
| email | VARCHAR(255) | UNIQUE, NOT NULL | Email |
| password | VARCHAR(255) | NOT NULL | Password (hashed) |
| nama_lengkap | VARCHAR(255) | NULL | Nama lengkap |
| role | ENUM('superadmin', 'admin', 'editor') | DEFAULT 'admin' | Role user |
| foto | VARCHAR(255) | NULL | Path foto profil |
| is_active | TINYINT(1) | DEFAULT 1 | Status aktif |
| last_login | TIMESTAMP | NULL | Waktu login terakhir |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu dibuat |
| updated_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Waktu diupdate |

---

### 19. media_files
Tracking file yang diupload ke server.

| Field | Type | Constraint | Description |
|-------|------|------------|-------------|
| id | INT | PRIMARY KEY, AUTO_INCREMENT | ID unik |
| file_name | VARCHAR(255) | NOT NULL | Nama file asli |
| file_path | VARCHAR(255) | NOT NULL | Path file di server |
| file_type | VARCHAR(100) | NULL | Tipe file (image/jpeg, application/pdf) |
| file_size | INT | NULL | Ukuran file (bytes) |
| kategori | VARCHAR(100) | NULL | Kategori file |
| uploaded_by | INT | NULL | ID user yang upload |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Waktu upload |

**Relasi:**
- `uploaded_by` → `users.id` (ON DELETE SET NULL)

---

## 🔗 Relasi Antar Tabel

### One-to-Many
1. **lembaga** → **lembaga_perangkat** (1 lembaga memiliki banyak perangkat)
2. **users** → **media_files** (1 user dapat upload banyak file)

### Standalone Tables (No Relations)
- site_settings
- hero_section
- profil_desa
- struktur_pemerintahan
- berita
- artikel
- galeri
- agenda
- aduan
- peraturan_desa
- faq
- koperasi
- koperasi_produk
- layanan
- jadwal_pelayanan

---

## 📁 Struktur Folder Storage

\`\`\`
/storage
  /uploads
    /hero              # Background hero section
    /profil            # Foto profil desa
    /struktur          # Foto struktur pemerintahan
    /lembaga           # Foto perangkat lembaga
    /berita            # Gambar berita
    /artikel           # Gambar artikel
    /galeri
      /foto            # Foto galeri
      /thumbnail       # Thumbnail video
    /aduan             # Lampiran aduan
    /peraturan         # File PDF peraturan
    /koperasi          # Gambar produk koperasi
    /users             # Foto profil user admin
\`\`\`

---

## 🎯 Fitur Customizable dari Admin

### 1. **Site Settings**
- Nama website, tagline, deskripsi
- Logo dan favicon
- Kontak (email, telepon, alamat)
- Social media links
- Google Maps embed

### 2. **Hero Section**
- Judul dan subtitle
- Background image (upload custom)
- Button text dan link (customizable)

### 3. **Profil Desa**
- Semua informasi desa dapat diubah
- Sejarah, visi, misi
- Data demografi

### 4. **Struktur Pemerintahan**
- CRUD perangkat desa
- Upload foto, tambah kontak dan social media

### 5. **Lembaga**
- CRUD lembaga dan perangkatnya
- Customizable program dan kegiatan

### 6. **Konten Dinamis**
- Berita, artikel, galeri, agenda (full CRUD)
- Publish/unpublish content
- Kategori dan tags

### 7. **Layanan**
- Customizable syarat dan prosedur
- Biaya dan waktu proses

### 8. **Jadwal Pelayanan**
- Atur jam buka/tutup per hari
- Status buka/tutup

### 9. **FAQ & Peraturan**
- CRUD FAQ dan peraturan desa
- Upload dokumen PDF

### 10. **Koperasi**
- Informasi koperasi dan produk
- CRUD produk dengan harga dan stok

---

## 🔐 Keamanan

1. **Password Hashing**: Gunakan `password_hash()` dan `password_verify()` di PHP
2. **SQL Injection Prevention**: Gunakan prepared statements
3. **File Upload Validation**: Validasi tipe dan ukuran file
4. **Session Management**: Gunakan session untuk autentikasi admin
5. **CSRF Protection**: Implementasi CSRF token untuk form
6. **XSS Prevention**: Sanitize input dan escape output

---

## 📝 Catatan Implementasi

1. **Slug Generation**: Otomatis generate slug dari judul untuk SEO-friendly URL
2. **Image Optimization**: Resize dan compress image saat upload
3. **Soft Delete**: Pertimbangkan soft delete untuk data penting (tambah field `deleted_at`)
4. **Audit Trail**: Pertimbangkan tambah field `created_by` dan `updated_by`
5. **Caching**: Implementasi caching untuk data yang jarang berubah (profil desa, settings)
6. **API Response**: Gunakan format JSON konsisten untuk API response
7. **Pagination**: Implementasi pagination untuk list data (berita, artikel, dll)
8. **Search**: Implementasi full-text search untuk berita dan artikel

---

## 🚀 Endpoint API Suggestion

\`\`\`
GET  /api/settings                    # Get site settings
GET  /api/hero                        # Get hero section
GET  /api/profil                      # Get profil desa
GET  /api/struktur                    # Get struktur pemerintahan
GET  /api/lembaga                     # Get all lembaga
GET  /api/lembaga/{slug}              # Get lembaga detail
GET  /api/berita                      # Get berita list
GET  /api/berita/{slug}               # Get berita detail
GET  /api/artikel                     # Get artikel list
GET  /api/artikel/{slug}              # Get artikel detail
GET  /api/galeri                      # Get galeri
GET  /api/agenda                      # Get agenda
POST /api/aduan                       # Submit aduan
GET  /api/peraturan                   # Get peraturan list
GET  /api/faq                         # Get FAQ list
GET  /api/koperasi                    # Get koperasi info
GET  /api/koperasi/produk             # Get produk koperasi
GET  /api/layanan                     # Get layanan list
GET  /api/layanan/{slug}              # Get layanan detail
GET  /api/jadwal-pelayanan            # Get jadwal pelayanan

# Admin endpoints (require authentication)
POST /api/admin/login                 # Admin login
POST /api/admin/logout                # Admin logout
POST /api/admin/upload                # Upload file
GET  /api/admin/dashboard             # Dashboard stats
CRUD /api/admin/berita                # CRUD berita
CRUD /api/admin/artikel               # CRUD artikel
... (dan seterusnya untuk semua resource)
\`\`\`

---

## 📊 Contoh Query SQL

### Get Latest Berita
\`\`\`sql
SELECT * FROM berita 
WHERE is_published = 1 
ORDER BY published_at DESC 
LIMIT 5;
\`\`\`

### Get Struktur Pemerintahan by Kategori
\`\`\`sql
SELECT * FROM struktur_pemerintahan 
WHERE kategori = 'perangkat_desa' AND is_active = 1 
ORDER BY urutan ASC;
\`\`\`

### Get Lembaga with Perangkat Count
\`\`\`sql
SELECT l.*, COUNT(lp.id) as jumlah_perangkat
FROM lembaga l
LEFT JOIN lembaga_perangkat lp ON l.id = lp.lembaga_id
WHERE l.is_active = 1
GROUP BY l.id;
\`\`\`

### Get Aduan Statistics
\`\`\`sql
SELECT 
  status,
  COUNT(*) as jumlah
FROM aduan
GROUP BY status;
\`\`\`

---

## ✅ Checklist Implementasi

- [ ] Create database dan semua tabel
- [ ] Setup folder structure untuk file storage
- [ ] Implementasi API endpoints
- [ ] Implementasi authentication & authorization
- [ ] Implementasi file upload handler
- [ ] Implementasi CRUD operations
- [ ] Implementasi validation
- [ ] Implementasi error handling
- [ ] Testing API endpoints
- [ ] Security audit
- [ ] Performance optimization
- [ ] Documentation API

---

**Database ini dirancang untuk:**
✅ Fully customizable dari admin dashboard
✅ Dynamic data untuk frontend
✅ Scalable dan maintainable
✅ SEO-friendly dengan slug
✅ Secure dengan proper validation
✅ Support untuk file storage tracking
