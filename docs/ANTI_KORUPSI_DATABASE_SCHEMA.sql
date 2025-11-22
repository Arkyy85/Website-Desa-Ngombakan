-- =====================================================
-- DATABASE SCHEMA: DESA ANTI KORUPSI
-- =====================================================
-- Struktur database untuk mengelola data Desa Anti Korupsi
-- yang terdiri dari 5 kategori dengan indikator, jenis bukti, dan link bukti

-- =====================================================
-- 1. TABEL KATEGORI ANTI KORUPSI
-- =====================================================
-- Menyimpan 5 kategori utama Desa Anti Korupsi
CREATE TABLE kategori_anti_korupsi (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_kategori VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    deskripsi TEXT,
    urutan INT DEFAULT 0,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug),
    INDEX idx_active (is_active),
    INDEX idx_urutan (urutan)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert 5 kategori default
INSERT INTO kategori_anti_korupsi (nama_kategori, slug, deskripsi, urutan) VALUES
('Penguatan Tata Laksana', 'penguatan-tata-laksana', 'Indikator terkait penguatan tata kelola dan administrasi desa', 1),
('Penguatan Pengawasan', 'penguatan-pengawasan', 'Indikator terkait penguatan sistem pengawasan internal dan eksternal', 2),
('Penguatan Kualitas Pelayanan Publik', 'penguatan-kualitas-pelayanan-publik', 'Indikator terkait peningkatan kualitas pelayanan kepada masyarakat', 3),
('Penguatan Partisipasi Masyarakat', 'penguatan-partisipasi-masyarakat', 'Indikator terkait peningkatan partisipasi dan keterlibatan masyarakat', 4),
('Kearifan Lokal', 'kearifan-lokal', 'Indikator terkait pelestarian dan penerapan kearifan lokal dalam tata kelola desa', 5);

-- =====================================================
-- 2. TABEL INDIKATOR ANTI KORUPSI
-- =====================================================
-- Menyimpan indikator untuk setiap kategori (Jenis/Judul Indikator)
CREATE TABLE indikator_anti_korupsi (
    id INT AUTO_INCREMENT PRIMARY KEY,
    kategori_id INT NOT NULL,
    judul_indikator VARCHAR(500) NOT NULL,
    deskripsi TEXT,
    urutan INT DEFAULT 0,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (kategori_id) REFERENCES kategori_anti_korupsi(id) ON DELETE CASCADE,
    INDEX idx_kategori (kategori_id),
    INDEX idx_active (is_active),
    INDEX idx_urutan (urutan)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Contoh data indikator
INSERT INTO indikator_anti_korupsi (kategori_id, judul_indikator, urutan) VALUES
-- Penguatan Tata Laksana (kategori_id = 1)
(1, 'Adanya Layanan Pengaduan Bagi Masyarakat', 1),
(1, 'Transparansi Pengelolaan Keuangan Desa', 2),
(1, 'Sistem Informasi Desa Digital', 3),

-- Penguatan Pengawasan (kategori_id = 2)
(2, 'Laporan Pertanggungjawaban Keuangan Desa', 1),
(2, 'Audit Internal dan Eksternal', 2),
(2, 'Sistem Monitoring dan Evaluasi Program Desa', 3),

-- Penguatan Kualitas Pelayanan Publik (kategori_id = 3)
(3, 'Standar Operasional Prosedur (SOP) Pelayanan', 1),
(3, 'Survey Kepuasan Masyarakat', 2),
(3, 'Inovasi Pelayanan Publik', 3),

-- Penguatan Partisipasi Masyarakat (kategori_id = 4)
(4, 'Musyawarah Desa (Musdes)', 1),
(4, 'Forum Warga dan Kelompok Masyarakat', 2),
(4, 'Keterlibatan Perempuan dan Kelompok Rentan', 3),

-- Kearifan Lokal (kategori_id = 5)
(5, 'Pelestarian Budaya Lokal', 1),
(5, 'Penerapan Nilai-Nilai Gotong Royong', 2),
(5, 'Ekonomi Berbasis Kearifan Lokal', 3);

-- =====================================================
-- 3. TABEL JENIS BUKTI ANTI KORUPSI
-- =====================================================
-- Menyimpan jenis bukti/dokumen untuk setiap indikator
-- Satu indikator bisa punya beberapa jenis bukti
CREATE TABLE jenis_bukti_anti_korupsi (
    id INT AUTO_INCREMENT PRIMARY KEY,
    indikator_id INT NOT NULL,
    nama_jenis_bukti VARCHAR(500) NOT NULL,
    deskripsi TEXT,
    urutan INT DEFAULT 0,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (indikator_id) REFERENCES indikator_anti_korupsi(id) ON DELETE CASCADE,
    INDEX idx_indikator (indikator_id),
    INDEX idx_active (is_active),
    INDEX idx_urutan (urutan)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Contoh data jenis bukti
INSERT INTO jenis_bukti_anti_korupsi (indikator_id, nama_jenis_bukti, urutan) VALUES
-- Untuk "Adanya Layanan Pengaduan Bagi Masyarakat" (indikator_id = 1)
(1, 'Prosedur Baku Penerimaan, Penanganan dan Tindaklanjut Pengaduan', 1),
(1, 'Dokumentasi Penanganan Pengaduan Masyarakat', 2),

-- Untuk "Transparansi Pengelolaan Keuangan Desa" (indikator_id = 2)
(2, 'APBDes dan Laporan Realisasi', 1),
(2, 'Publikasi Informasi Keuangan Desa', 2),

-- Untuk "Sistem Informasi Desa Digital" (indikator_id = 3)
(3, 'Website atau Portal Informasi Desa', 1),
(3, 'Aplikasi Layanan Digital Desa', 2),

-- Untuk "Laporan Pertanggungjawaban Keuangan Desa" (indikator_id = 4)
(4, 'Laporan Keuangan Semester dan Tahunan', 1),
(4, 'Berita Acara Penyampaian Laporan', 2),

-- Untuk "Audit Internal dan Eksternal" (indikator_id = 5)
(5, 'Laporan Hasil Audit BPK/Inspektorat', 1),
(5, 'Tindak Lanjut Hasil Audit', 2),

-- Untuk "Sistem Monitoring dan Evaluasi Program Desa" (indikator_id = 6)
(6, 'SOP Monitoring dan Evaluasi', 1),
(6, 'Laporan Monev Program Desa', 2),

-- Untuk "Standar Operasional Prosedur (SOP) Pelayanan" (indikator_id = 7)
(7, 'Dokumen SOP Pelayanan Administrasi Desa', 1),
(7, 'Sosialisasi SOP kepada Masyarakat', 2),

-- Untuk "Survey Kepuasan Masyarakat" (indikator_id = 8)
(8, 'Instrumen Survey Kepuasan Masyarakat', 1),
(8, 'Hasil Survey dan Tindak Lanjut', 2),

-- Untuk "Inovasi Pelayanan Publik" (indikator_id = 9)
(9, 'Dokumentasi Inovasi Pelayanan', 1),
(9, 'Penghargaan dan Apresiasi Inovasi', 2),

-- Untuk "Musyawarah Desa (Musdes)" (indikator_id = 10)
(10, 'Jadwal dan Undangan Musdes', 1),
(10, 'Berita Acara dan Daftar Hadir Musdes', 2),

-- Untuk "Forum Warga dan Kelompok Masyarakat" (indikator_id = 11)
(11, 'SK Pembentukan Forum Warga', 1),
(11, 'Dokumentasi Kegiatan Forum Warga', 2),

-- Untuk "Keterlibatan Perempuan dan Kelompok Rentan" (indikator_id = 12)
(12, 'Data Partisipasi Perempuan dalam Musdes', 1),
(12, 'Program Pemberdayaan Kelompok Rentan', 2),

-- Untuk "Pelestarian Budaya Lokal" (indikator_id = 13)
(13, 'Dokumentasi Kegiatan Budaya', 1),
(13, 'SK dan Program Pelestarian Budaya', 2),

-- Untuk "Penerapan Nilai-Nilai Gotong Royong" (indikator_id = 14)
(14, 'Dokumentasi Kegiatan Gotong Royong', 1),
(14, 'Peraturan Desa tentang Gotong Royong', 2),

-- Untuk "Ekonomi Berbasis Kearifan Lokal" (indikator_id = 15)
(15, 'Program Ekonomi Kreatif Berbasis Lokal', 1),
(15, 'Dokumentasi Produk Unggulan Desa', 2);

-- =====================================================
-- 4. TABEL LINK BUKTI ANTI KORUPSI
-- =====================================================
-- Menyimpan link-link bukti (Google Drive) untuk setiap jenis bukti
-- Dikelompokkan berdasarkan tahun
CREATE TABLE link_bukti_anti_korupsi (
    id INT AUTO_INCREMENT PRIMARY KEY,
    jenis_bukti_id INT NOT NULL,
    judul_dokumen VARCHAR(500) NOT NULL,
    link_url TEXT NOT NULL,
    tahun INT NOT NULL,
    deskripsi TEXT,
    urutan INT DEFAULT 0,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (jenis_bukti_id) REFERENCES jenis_bukti_anti_korupsi(id) ON DELETE CASCADE,
    INDEX idx_jenis_bukti (jenis_bukti_id),
    INDEX idx_tahun (tahun),
    INDEX idx_active (is_active),
    INDEX idx_urutan (urutan)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Contoh data link bukti
INSERT INTO link_bukti_anti_korupsi (jenis_bukti_id, judul_dokumen, link_url, tahun, urutan) VALUES
-- Untuk jenis bukti "Prosedur Baku Penerimaan..." (jenis_bukti_id = 1)
(1, 'SOP Pengaduan Masyarakat 2024', 'https://drive.google.com/file/d/example-2024-sop', 2024, 1),
(1, 'Daftar Hadir Sosialisasi SOP 2024', 'https://drive.google.com/file/d/example-2024-hadir', 2024, 2),
(1, 'SOP Pengaduan Masyarakat 2023', 'https://drive.google.com/file/d/example-2023-sop', 2023, 1),

-- Untuk jenis bukti "Dokumentasi Penanganan Pengaduan..." (jenis_bukti_id = 2)
(2, 'Laporan Penanganan Pengaduan Januari-Juni 2024', 'https://drive.google.com/file/d/example-2024-laporan-s1', 2024, 1),
(2, 'Laporan Penanganan Pengaduan Juli-Desember 2024', 'https://drive.google.com/file/d/example-2024-laporan-s2', 2024, 2),
(2, 'Foto Dokumentasi Penanganan Pengaduan 2024', 'https://drive.google.com/file/d/example-2024-foto', 2024, 3),
(2, 'Laporan Penanganan Pengaduan 2023', 'https://drive.google.com/file/d/example-2023-laporan', 2023, 1),

-- Untuk jenis bukti "APBDes dan Laporan Realisasi" (jenis_bukti_id = 3)
(3, 'APBDes Tahun 2024', 'https://drive.google.com/file/d/example-apbdes-2024', 2024, 1),
(3, 'Laporan Realisasi APBDes Semester 1 Tahun 2024', 'https://drive.google.com/file/d/example-realisasi-s1-2024', 2024, 2),
(3, 'Laporan Realisasi APBDes Semester 2 Tahun 2024', 'https://drive.google.com/file/d/example-realisasi-s2-2024', 2024, 3),
(3, 'APBDes Tahun 2023', 'https://drive.google.com/file/d/example-apbdes-2023', 2023, 1),

-- Untuk jenis bukti "Publikasi Informasi Keuangan Desa" (jenis_bukti_id = 4)
(4, 'Baliho Transparansi APBDes 2024', 'https://drive.google.com/file/d/example-baliho-2024', 2024, 1),
(4, 'Screenshot Website Transparansi Keuangan', 'https://drive.google.com/file/d/example-website-2024', 2024, 2),
(4, 'Publikasi Media Sosial Keuangan Desa', 'https://drive.google.com/file/d/example-medsos-2024', 2024, 3),

-- Untuk jenis bukti "Website atau Portal Informasi Desa" (jenis_bukti_id = 5)
(5, 'Screenshot Website Desa Ngombakan', 'https://drive.google.com/file/d/example-website-screenshot', 2024, 1),
(5, 'Dokumen Maintenance Website 2024', 'https://drive.google.com/file/d/example-maintenance', 2024, 2),

-- Untuk jenis bukti "Aplikasi Layanan Digital Desa" (jenis_bukti_id = 6)
(6, 'User Manual Aplikasi Layanan Desa', 'https://drive.google.com/file/d/example-user-manual', 2024, 1),
(6, 'Sosialisasi Aplikasi kepada Warga', 'https://drive.google.com/file/d/example-sosialisasi-app', 2024, 2);

-- =====================================================
-- 5. VIEW UNTUK MEMPERMUDAH QUERY
-- =====================================================

-- View untuk mendapatkan semua data lengkap per kategori
CREATE VIEW view_anti_korupsi_lengkap AS
SELECT 
    k.id AS kategori_id,
    k.nama_kategori,
    k.slug AS kategori_slug,
    i.id AS indikator_id,
    i.judul_indikator,
    i.urutan AS indikator_urutan,
    jb.id AS jenis_bukti_id,
    jb.nama_jenis_bukti,
    jb.urutan AS jenis_bukti_urutan,
    lb.id AS link_bukti_id,
    lb.judul_dokumen,
    lb.link_url,
    lb.tahun,
    lb.urutan AS link_bukti_urutan
FROM kategori_anti_korupsi k
LEFT JOIN indikator_anti_korupsi i ON k.id = i.kategori_id AND i.is_active = 1
LEFT JOIN jenis_bukti_anti_korupsi jb ON i.id = jb.indikator_id AND jb.is_active = 1
LEFT JOIN link_bukti_anti_korupsi lb ON jb.id = lb.jenis_bukti_id AND lb.is_active = 1
WHERE k.is_active = 1
ORDER BY k.urutan, i.urutan, jb.urutan, lb.tahun DESC, lb.urutan;

-- =====================================================
-- 6. STORED PROCEDURE UNTUK GET DATA PER KATEGORI
-- =====================================================

DELIMITER //

CREATE PROCEDURE sp_get_anti_korupsi_by_kategori(IN p_kategori_slug VARCHAR(255))
BEGIN
    SELECT 
        k.id AS kategori_id,
        k.nama_kategori,
        k.slug AS kategori_slug,
        k.deskripsi AS kategori_deskripsi,
        i.id AS indikator_id,
        i.judul_indikator,
        i.urutan AS indikator_urutan,
        jb.id AS jenis_bukti_id,
        jb.nama_jenis_bukti,
        jb.urutan AS jenis_bukti_urutan,
        lb.id AS link_bukti_id,
        lb.judul_dokumen,
        lb.link_url,
        lb.tahun,
        lb.urutan AS link_bukti_urutan
    FROM kategori_anti_korupsi k
    LEFT JOIN indikator_anti_korupsi i ON k.id = i.kategori_id AND i.is_active = 1
    LEFT JOIN jenis_bukti_anti_korupsi jb ON i.id = jb.indikator_id AND jb.is_active = 1
    LEFT JOIN link_bukti_anti_korupsi lb ON jb.id = lb.jenis_bukti_id AND lb.is_active = 1
    WHERE k.slug = p_kategori_slug AND k.is_active = 1
    ORDER BY i.urutan, jb.urutan, lb.tahun DESC, lb.urutan;
END //

DELIMITER ;

-- =====================================================
-- PENJELASAN PENGGUNAAN
-- =====================================================
/*
STRUKTUR RELASI DATABASE:
1. kategori_anti_korupsi (5 kategori)
   └── indikator_anti_korupsi (banyak indikator per kategori)
       └── jenis_bukti_anti_korupsi (banyak jenis bukti per indikator)
           └── link_bukti_anti_korupsi (banyak link per jenis bukti)

CARA PENGGUNAAN:
1. Query untuk mendapatkan data kategori tertentu:
   CALL sp_get_anti_korupsi_by_kategori('penguatan-tata-laksana');

2. Query manual untuk data lengkap:
   SELECT * FROM view_anti_korupsi_lengkap 
   WHERE kategori_slug = 'penguatan-tata-laksana';

3. Query untuk admin - list semua kategori:
   SELECT * FROM kategori_anti_korupsi WHERE is_active = 1 ORDER BY urutan;

4. Query untuk admin - list indikator per kategori:
   SELECT * FROM indikator_anti_korupsi WHERE kategori_id = 1 AND is_active = 1 ORDER BY urutan;

5. Query untuk admin - list jenis bukti per indikator:
   SELECT * FROM jenis_bukti_anti_korupsi WHERE indikator_id = 1 AND is_active = 1 ORDER BY urutan;

6. Query untuk admin - list link bukti per jenis bukti:
   SELECT * FROM link_bukti_anti_korupsi 
   WHERE jenis_bukti_id = 1 AND is_active = 1 
   ORDER BY tahun DESC, urutan;

FIELD PENTING:
- urutan: untuk sorting data
- is_active: untuk soft delete (1 = aktif, 0 = nonaktif)
- tahun: untuk grouping link bukti berdasarkan tahun
- slug: untuk URL-friendly routing

CATATAN UNTUK ADMIN SITE:
- Semua tabel memiliki field is_active untuk soft delete
- Semua tabel memiliki field urutan untuk mengatur urutan tampilan
- Link bukti dikelompokkan berdasarkan tahun dan disortir descending (terbaru dulu)
- Foreign key menggunakan ON DELETE CASCADE untuk menjaga integritas data
*/
