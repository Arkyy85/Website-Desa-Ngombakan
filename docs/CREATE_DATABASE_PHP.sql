-- ============================================
-- Database Schema untuk Website Desa Ngombakan
-- Backend: PHP + MySQL
-- ============================================

-- Create Database
CREATE DATABASE IF NOT EXISTS desa_ngombakan CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE desa_ngombakan;

-- ============================================
-- 1. SITE SETTINGS
-- ============================================
CREATE TABLE site_settings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    site_name VARCHAR(255) NOT NULL DEFAULT 'Desa Ngombakan',
    site_tagline VARCHAR(255) NULL,
    site_description TEXT NULL,
    site_logo VARCHAR(255) NULL,
    site_favicon VARCHAR(255) NULL,
    contact_email VARCHAR(255) NULL,
    contact_phone VARCHAR(50) NULL,
    contact_address TEXT NULL,
    maps_embed_url TEXT NULL,
    facebook_url VARCHAR(255) NULL,
    twitter_url VARCHAR(255) NULL,
    instagram_url VARCHAR(255) NULL,
    youtube_url VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default settings
INSERT INTO site_settings (site_name, site_tagline, site_description, contact_email, contact_phone, contact_address) 
VALUES (
    'Desa Ngombakan',
    'Desa Maju, Sejahtera, dan Berbudaya',
    'Website resmi Desa Ngombakan untuk memberikan informasi dan layanan kepada masyarakat',
    'info@desangombakan.id',
    '(0274) 123456',
    'Jl. Raya Ngombakan No. 1, Kecamatan Polokarto, Kabupaten Sukoharjo, Jawa Tengah'
);

-- ============================================
-- 2. HERO SECTION
-- ============================================
CREATE TABLE hero_section (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    subtitle TEXT NULL,
    background_image VARCHAR(255) NULL,
    button_primary_text VARCHAR(100) NULL,
    button_primary_link VARCHAR(255) NULL,
    button_secondary_text VARCHAR(100) NULL,
    button_secondary_link VARCHAR(255) NULL,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default hero
INSERT INTO hero_section (title, subtitle, button_primary_text, button_primary_link, button_secondary_text, button_secondary_link) 
VALUES (
    'Selamat Datang di Desa Ngombakan',
    'Desa yang maju, sejahtera, dan berbudaya dengan pelayanan terbaik untuk masyarakat',
    'Profil Desa',
    '/profil',
    'Berita Terbaru',
    '/berita'
);

-- ============================================
-- 3. PROFIL DESA
-- ============================================
CREATE TABLE profil_desa (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nama_desa VARCHAR(255) NOT NULL,
    kode_desa VARCHAR(50) NULL,
    kecamatan VARCHAR(255) NULL,
    kabupaten VARCHAR(255) NULL,
    provinsi VARCHAR(255) NULL,
    kode_pos VARCHAR(10) NULL,
    sejarah TEXT NULL,
    visi TEXT NULL,
    misi TEXT NULL,
    luas_wilayah DECIMAL(10,2) NULL,
    batas_utara VARCHAR(255) NULL,
    batas_selatan VARCHAR(255) NULL,
    batas_timur VARCHAR(255) NULL,
    batas_barat VARCHAR(255) NULL,
    jumlah_penduduk INT NULL,
    jumlah_kk INT NULL,
    jumlah_laki INT NULL,
    jumlah_perempuan INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default profil
INSERT INTO profil_desa (nama_desa, kecamatan, kabupaten, provinsi, kode_pos, sejarah, visi, misi, luas_wilayah, jumlah_penduduk, jumlah_kk, jumlah_laki, jumlah_perempuan) 
VALUES (
    'Ngombakan',
    'Polokarto',
    'Sukoharjo',
    'Jawa Tengah',
    '57555',
    'Desa Ngombakan memiliki sejarah panjang sebagai desa yang berkembang dengan pertanian sebagai mata pencaharian utama masyarakat.',
    'Terwujudnya Desa Ngombakan yang maju, sejahtera, dan berbudaya',
    'Meningkatkan kualitas pelayanan publik, Mengembangkan potensi ekonomi desa, Melestarikan budaya lokal',
    12.50,
    5420,
    1580,
    2710,
    2710
);

-- ============================================
-- 4. STRUKTUR PEMERINTAHAN
-- ============================================
CREATE TABLE struktur_pemerintahan (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nama VARCHAR(255) NOT NULL,
    jabatan VARCHAR(255) NOT NULL,
    kategori ENUM('kepala_desa', 'perangkat_desa', 'kepala_dusun') NOT NULL,
    nip VARCHAR(50) NULL,
    foto VARCHAR(255) NULL,
    email VARCHAR(255) NULL,
    telepon VARCHAR(50) NULL,
    alamat TEXT NULL,
    facebook VARCHAR(255) NULL,
    twitter VARCHAR(255) NULL,
    instagram VARCHAR(255) NULL,
    urutan INT DEFAULT 0,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_kategori (kategori),
    INDEX idx_urutan (urutan)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 5. LEMBAGA
-- ============================================
CREATE TABLE lembaga (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nama_lembaga VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    tipe ENUM('rt', 'rw', 'bpd', 'pkk', 'karang_taruna', 'posyandu', 'lainnya') NOT NULL,
    deskripsi TEXT NULL,
    jumlah_anggota INT DEFAULT 0,
    alamat_sekretariat TEXT NULL,
    telepon VARCHAR(50) NULL,
    email VARCHAR(255) NULL,
    program_kegiatan TEXT NULL,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug),
    INDEX idx_tipe (tipe)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 6. LEMBAGA PERANGKAT
-- ============================================
CREATE TABLE lembaga_perangkat (
    id INT PRIMARY KEY AUTO_INCREMENT,
    lembaga_id INT NOT NULL,
    nama VARCHAR(255) NOT NULL,
    jabatan VARCHAR(255) NOT NULL,
    foto VARCHAR(255) NULL,
    email VARCHAR(255) NULL,
    telepon VARCHAR(50) NULL,
    alamat TEXT NULL,
    facebook VARCHAR(255) NULL,
    twitter VARCHAR(255) NULL,
    instagram VARCHAR(255) NULL,
    urutan INT DEFAULT 0,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (lembaga_id) REFERENCES lembaga(id) ON DELETE CASCADE,
    INDEX idx_lembaga (lembaga_id),
    INDEX idx_urutan (urutan)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 7. BERITA
-- ============================================
CREATE TABLE berita (
    id INT PRIMARY KEY AUTO_INCREMENT,
    judul VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    kategori VARCHAR(100) NULL,
    ringkasan TEXT NULL,
    konten LONGTEXT NOT NULL,
    gambar_utama VARCHAR(255) NULL,
    penulis VARCHAR(255) NULL,
    views INT DEFAULT 0,
    is_published TINYINT(1) DEFAULT 1,
    published_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug),
    INDEX idx_published (is_published, published_at),
    INDEX idx_kategori (kategori),
    FULLTEXT idx_search (judul, ringkasan, konten)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 8. ARTIKEL
-- ============================================
CREATE TABLE artikel (
    id INT PRIMARY KEY AUTO_INCREMENT,
    judul VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    kategori VARCHAR(100) NULL,
    ringkasan TEXT NULL,
    konten LONGTEXT NOT NULL,
    gambar_utama VARCHAR(255) NULL,
    penulis VARCHAR(255) NULL,
    views INT DEFAULT 0,
    is_published TINYINT(1) DEFAULT 1,
    published_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug),
    INDEX idx_published (is_published, published_at),
    INDEX idx_kategori (kategori),
    FULLTEXT idx_search (judul, ringkasan, konten)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 9. GALERI
-- ============================================
CREATE TABLE galeri (
    id INT PRIMARY KEY AUTO_INCREMENT,
    judul VARCHAR(255) NOT NULL,
    deskripsi TEXT NULL,
    tipe ENUM('foto', 'video') NOT NULL,
    file_path VARCHAR(255) NULL,
    video_url VARCHAR(255) NULL,
    thumbnail VARCHAR(255) NULL,
    kategori VARCHAR(100) NULL,
    urutan INT DEFAULT 0,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_tipe (tipe),
    INDEX idx_kategori (kategori),
    INDEX idx_urutan (urutan)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 10. AGENDA
-- ============================================
CREATE TABLE agenda (
    id INT PRIMARY KEY AUTO_INCREMENT,
    judul VARCHAR(255) NOT NULL,
    deskripsi TEXT NULL,
    tanggal_mulai DATE NOT NULL,
    tanggal_selesai DATE NULL,
    waktu_mulai TIME NULL,
    waktu_selesai TIME NULL,
    lokasi VARCHAR(255) NULL,
    kategori VARCHAR(100) NULL,
    penyelenggara VARCHAR(255) NULL,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_tanggal (tanggal_mulai, tanggal_selesai),
    INDEX idx_kategori (kategori)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 11. ADUAN
-- ============================================
CREATE TABLE aduan (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nama_pelapor VARCHAR(255) NOT NULL,
    email VARCHAR(255) NULL,
    telepon VARCHAR(50) NULL,
    kategori VARCHAR(100) NOT NULL,
    judul VARCHAR(255) NOT NULL,
    deskripsi TEXT NOT NULL,
    lokasi VARCHAR(255) NULL,
    lampiran VARCHAR(255) NULL,
    status ENUM('pending', 'diproses', 'selesai', 'ditolak') DEFAULT 'pending',
    tanggapan TEXT NULL,
    tanggal_tanggapan TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_kategori (kategori),
    INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 12. PERATURAN DESA
-- ============================================
CREATE TABLE peraturan_desa (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nomor_peraturan VARCHAR(100) NOT NULL,
    judul VARCHAR(255) NOT NULL,
    deskripsi TEXT NULL,
    kategori VARCHAR(100) NULL,
    tanggal_penetapan DATE NULL,
    file_path VARCHAR(255) NULL,
    file_size INT NULL,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_kategori (kategori),
    INDEX idx_tanggal (tanggal_penetapan)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 13. FAQ
-- ============================================
CREATE TABLE faq (
    id INT PRIMARY KEY AUTO_INCREMENT,
    pertanyaan TEXT NOT NULL,
    jawaban TEXT NOT NULL,
    kategori VARCHAR(100) NULL,
    urutan INT DEFAULT 0,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_kategori (kategori),
    INDEX idx_urutan (urutan)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 14. KOPERASI
-- ============================================
CREATE TABLE koperasi (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nama_koperasi VARCHAR(255) NOT NULL,
    deskripsi TEXT NULL,
    visi TEXT NULL,
    misi TEXT NULL,
    alamat TEXT NULL,
    telepon VARCHAR(50) NULL,
    email VARCHAR(255) NULL,
    jam_operasional TEXT NULL,
    layanan TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 15. KOPERASI PRODUK
-- ============================================
CREATE TABLE koperasi_produk (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nama_produk VARCHAR(255) NOT NULL,
    deskripsi TEXT NULL,
    kategori VARCHAR(100) NULL,
    harga DECIMAL(15,2) NULL,
    satuan VARCHAR(50) NULL,
    gambar VARCHAR(255) NULL,
    stok INT DEFAULT 0,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_kategori (kategori)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 16. LAYANAN
-- ============================================
CREATE TABLE layanan (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nama_layanan VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    deskripsi TEXT NULL,
    icon VARCHAR(100) NULL,
    waktu_proses VARCHAR(100) NULL,
    biaya VARCHAR(100) NULL,
    syarat TEXT NULL COMMENT 'JSON array',
    prosedur TEXT NULL COMMENT 'JSON array',
    catatan TEXT NULL,
    urutan INT DEFAULT 0,
    is_active TINYINT(1) DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug),
    INDEX idx_urutan (urutan)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- 17. JADWAL PELAYANAN
-- ============================================
CREATE TABLE jadwal_pelayanan (
    id INT PRIMARY KEY AUTO_INCREMENT,
    hari ENUM('senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu') NOT NULL,
    jam_buka TIME NULL,
    jam_tutup TIME NULL,
    is_buka TINYINT(1) DEFAULT 1,
    keterangan VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_hari (hari)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default jadwal
INSERT INTO jadwal_pelayanan (hari, jam_buka, jam_tutup, is_buka) VALUES
('senin', '08:00:00', '16:00:00', 1),
('selasa', '08:00:00', '16:00:00', 1),
('rabu', '08:00:00', '16:00:00', 1),
('kamis', '08:00:00', '16:00:00', 1),
('jumat', '08:00:00', '16:00:00', 1),
('sabtu', '08:00:00', '12:00:00', 1),
('minggu', NULL, NULL, 0);

-- ============================================
-- 18. USERS
-- ============================================
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    nama_lengkap VARCHAR(255) NULL,
    role ENUM('superadmin', 'admin', 'editor') DEFAULT 'admin',
    foto VARCHAR(255) NULL,
    is_active TINYINT(1) DEFAULT 1,
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default admin (password: admin123)
INSERT INTO users (username, email, password, nama_lengkap, role) 
VALUES (
    'admin',
    'admin@desangombakan.id',
    '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
    'Administrator',
    'superadmin'
);

-- ============================================
-- 19. MEDIA FILES
-- ============================================
CREATE TABLE media_files (
    id INT PRIMARY KEY AUTO_INCREMENT,
    file_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(255) NOT NULL,
    file_type VARCHAR(100) NULL,
    file_size INT NULL,
    kategori VARCHAR(100) NULL,
    uploaded_by INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_kategori (kategori),
    INDEX idx_uploaded_by (uploaded_by)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- VIEWS (Optional - untuk kemudahan query)
-- ============================================

-- View untuk statistik dashboard
CREATE VIEW v_dashboard_stats AS
SELECT 
    (SELECT COUNT(*) FROM berita WHERE is_published = 1) as total_berita,
    (SELECT COUNT(*) FROM artikel WHERE is_published = 1) as total_artikel,
    (SELECT COUNT(*) FROM galeri WHERE is_active = 1) as total_galeri,
    (SELECT COUNT(*) FROM agenda WHERE is_active = 1) as total_agenda,
    (SELECT COUNT(*) FROM aduan WHERE status = 'pending') as aduan_pending,
    (SELECT COUNT(*) FROM aduan WHERE status = 'diproses') as aduan_diproses,
    (SELECT COUNT(*) FROM struktur_pemerintahan WHERE is_active = 1) as total_perangkat,
    (SELECT COUNT(*) FROM lembaga WHERE is_active = 1) as total_lembaga;

-- View untuk berita terbaru dengan kategori
CREATE VIEW v_berita_terbaru AS
SELECT 
    id,
    judul,
    slug,
    kategori,
    ringkasan,
    gambar_utama,
    penulis,
    views,
    published_at
FROM berita
WHERE is_published = 1
ORDER BY published_at DESC
LIMIT 10;

-- ============================================
-- STORED PROCEDURES (Optional)
-- ============================================

DELIMITER //

-- Procedure untuk increment views berita
CREATE PROCEDURE sp_increment_berita_views(IN berita_id INT)
BEGIN
    UPDATE berita SET views = views + 1 WHERE id = berita_id;
END //

-- Procedure untuk increment views artikel
CREATE PROCEDURE sp_increment_artikel_views(IN artikel_id INT)
BEGIN
    UPDATE artikel SET views = views + 1 WHERE id = artikel_id;
END //

-- Procedure untuk get statistik aduan
CREATE PROCEDURE sp_get_aduan_stats()
BEGIN
    SELECT 
        status,
        COUNT(*) as jumlah,
        ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM aduan), 2) as persentase
    FROM aduan
    GROUP BY status;
END //

DELIMITER ;

-- ============================================
-- TRIGGERS (Optional - untuk audit trail)
-- ============================================

-- Trigger untuk auto-generate slug dari judul berita
DELIMITER //
CREATE TRIGGER before_insert_berita
BEFORE INSERT ON berita
FOR EACH ROW
BEGIN
    IF NEW.slug IS NULL OR NEW.slug = '' THEN
        SET NEW.slug = LOWER(REPLACE(REPLACE(NEW.judul, ' ', '-'), '.', ''));
    END IF;
END //
DELIMITER ;

-- ============================================
-- INDEXES untuk Performance
-- ============================================

-- Additional indexes untuk optimasi query
CREATE INDEX idx_berita_views ON berita(views DESC);
CREATE INDEX idx_artikel_views ON artikel(views DESC);
CREATE INDEX idx_aduan_created ON aduan(created_at DESC);

-- ============================================
-- GRANTS (Optional - untuk security)
-- ============================================

-- Create user untuk aplikasi (ganti password sesuai kebutuhan)
-- CREATE USER 'desa_app'@'localhost' IDENTIFIED BY 'password_aman_123';
-- GRANT SELECT, INSERT, UPDATE, DELETE ON desa_ngombakan.* TO 'desa_app'@'localhost';
-- FLUSH PRIVILEGES;

-- ============================================
-- SELESAI
-- ============================================

SELECT 'Database desa_ngombakan berhasil dibuat!' as status;
