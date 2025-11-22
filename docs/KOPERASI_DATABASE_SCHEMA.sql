-- ============================================
-- KOPERASI MERAH PUTIH DATABASE SCHEMA
-- ============================================
-- Database schema untuk mendinamiskan halaman Koperasi Merah Putih
-- Menggunakan tabel terpisah untuk fleksibilitas dan kemudahan query

-- ============================================
-- 1. TABEL IDENTITAS KOPERASI
-- ============================================
-- Tabel ini hanya memiliki 1 baris data (single row)
-- Berisi informasi umum koperasi yang dapat diubah dari admin

CREATE TABLE koperasi_info (
    id INT PRIMARY KEY AUTO_INCREMENT,
    deskripsi TEXT NOT NULL COMMENT 'Deskripsi tentang koperasi',
    tahun_berdiri YEAR NOT NULL COMMENT 'Tahun pendirian koperasi',
    visi TEXT COMMENT 'Visi koperasi',
    misi TEXT COMMENT 'Misi koperasi',
    alamat VARCHAR(255) NOT NULL COMMENT 'Alamat lengkap koperasi',
    telepon VARCHAR(20) COMMENT 'Nomor telepon koperasi',
    email VARCHAR(100) COMMENT 'Email koperasi',
    jam_operasional VARCHAR(100) COMMENT 'Jam operasional koperasi',
    jumlah_anggota INT DEFAULT 0 COMMENT 'Total jumlah anggota',
    omzet_bulanan DECIMAL(15,2) DEFAULT 0 COMMENT 'Omzet rata-rata per bulan',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert default data (hanya 1 baris)
INSERT INTO koperasi_info (
    deskripsi, 
    tahun_berdiri, 
    visi, 
    misi, 
    alamat, 
    telepon, 
    email, 
    jam_operasional,
    jumlah_anggota,
    omzet_bulanan
) VALUES (
    'Koperasi Merah Putih didirikan dengan tujuan meningkatkan kesejahteraan anggota dan masyarakat desa. Koperasi ini bergerak di bidang simpan pinjam, penyediaan kebutuhan pokok, dan pemasaran produk lokal.',
    2015,
    'Menjadi koperasi terpercaya yang memberdayakan ekonomi masyarakat desa',
    'Memberikan layanan terbaik untuk anggota, Meningkatkan kesejahteraan ekonomi desa, Mengembangkan UMKM lokal',
    'Jl. Raya Desa No. 45, Desa Ngombakan',
    '(021) 9876-5432',
    'koperasi@desangombakan.id',
    'Senin - Sabtu: 08:00 - 16:00',
    234,
    125000000.00
);

-- ============================================
-- 2. TABEL KEPENGURUSAN & KEANGGOTAAN KOPERASI
-- ============================================
-- Menggabungkan tabel kepengurusan dan anggota menjadi satu
-- Jabatan digunakan untuk membedakan antara pengurus (Ketua, Bendahara, dll) dan anggota biasa
-- Pengurus: jabatan = 'Ketua', 'Bendahara', 'Sekretaris', 'Pengawas', dll
-- Anggota biasa: jabatan = 'Anggota'

CREATE TABLE koperasi_kepengurusan (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nama VARCHAR(100) NOT NULL COMMENT 'Nama lengkap',
    jabatan VARCHAR(50) NOT NULL COMMENT 'Jabatan: Ketua, Bendahara, Sekretaris, Pengawas, atau Anggota',
    foto VARCHAR(255) COMMENT 'Path/URL foto',
    telepon VARCHAR(20) COMMENT 'Nomor telepon',
    email VARCHAR(100) COMMENT 'Email',
    alamat TEXT COMMENT 'Alamat lengkap',
    urutan INT DEFAULT 0 COMMENT 'Urutan tampilan (untuk sorting, pengurus urutan lebih kecil)',
    status ENUM('aktif', 'nonaktif') DEFAULT 'aktif',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_jabatan (jabatan),
    INDEX idx_urutan (urutan)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample data kepengurusan (pengurus dengan jabatan spesifik)
INSERT INTO koperasi_kepengurusan (nama, jabatan, foto, telepon, email, alamat, urutan) VALUES
('Suryanto, SE', 'Ketua', '/uploads/kepengurusan/ketua.jpg', '0821-3456-7890', 'ketua@koperasimerahputih.id', 'Jl. Raya Desa No. 45, Desa Ngombakan', 1),
('Rina Wati, S.Ak', 'Bendahara', '/uploads/kepengurusan/bendahara.jpg', '0822-4567-8901', 'bendahara@koperasimerahputih.id', 'Jl. Merdeka No. 12, Desa Ngombakan', 2),
('Agus Setiawan', 'Sekretaris', '/uploads/kepengurusan/sekretaris.jpg', '0823-5678-9012', 'sekretaris@koperasimerahputih.id', 'Jl. Sudirman No. 8, Desa Ngombakan', 3),
('Dewi Sartika', 'Pengawas', '/uploads/kepengurusan/pengawas.jpg', '0824-6789-0123', 'pengawas@koperasimerahputih.id', 'Jl. Diponegoro No. 15, Desa Ngombakan', 4),
('Hadi Prasetyo', 'Pengawas', '/uploads/kepengurusan/pengawas2.jpg', '0825-7890-1234', 'pengawas2@koperasimerahputih.id', 'Jl. Gatot Subroto No. 20, Desa Ngombakan', 5);

-- Sample data anggota (dengan jabatan 'Anggota')
INSERT INTO koperasi_kepengurusan (nama, jabatan, foto, telepon, alamat, urutan) VALUES
('Budi Hartono', 'Anggota', '/uploads/anggota/001.jpg', '0831-1111-2222', 'Jl. Mawar No. 1, Desa Ngombakan', 100),
('Siti Nurhaliza', 'Anggota', '/uploads/anggota/002.jpg', '0832-2222-3333', 'Jl. Melati No. 5, Desa Ngombakan', 101),
('Ahmad Fauzi', 'Anggota', '/uploads/anggota/003.jpg', '0833-3333-4444', 'Jl. Anggrek No. 10, Desa Ngombakan', 102),
('Lina Marlina', 'Anggota', '/uploads/anggota/004.jpg', '0834-4444-5555', 'Jl. Kenanga No. 15, Desa Ngombakan', 103),
('Rudi Hermawan', 'Anggota', '/uploads/anggota/005.jpg', '0835-5555-6666', 'Jl. Cempaka No. 20, Desa Ngombakan', 104),
('Yuni Astuti', 'Anggota', '/uploads/anggota/006.jpg', '0836-6666-7777', 'Jl. Sakura No. 25, Desa Ngombakan', 105);

-- ============================================
-- 3. TABEL LAYANAN KOPERASI
-- ============================================
-- Berisi layanan yang ditawarkan koperasi

CREATE TABLE koperasi_layanan (
    id INT PRIMARY KEY AUTO_INCREMENT,
    judul VARCHAR(100) NOT NULL COMMENT 'Judul layanan',
    deskripsi TEXT NOT NULL COMMENT 'Deskripsi layanan',
    icon VARCHAR(50) COMMENT 'Nama icon (untuk frontend)',
    urutan INT DEFAULT 0 COMMENT 'Urutan tampilan',
    status ENUM('aktif', 'nonaktif') DEFAULT 'aktif',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_urutan (urutan)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample data layanan
INSERT INTO koperasi_layanan (judul, deskripsi, icon, urutan) VALUES
('Simpan Pinjam', 'Layanan simpanan dan pinjaman dengan bunga rendah untuk anggota koperasi', 'TrendingUp', 1),
('Toko Kebutuhan Pokok', 'Menyediakan berbagai kebutuhan pokok dengan harga terjangkau', 'Store', 2),
('Pemasaran Produk Lokal', 'Membantu memasarkan produk UMKM dan hasil pertanian warga desa', 'Package', 3),
('Konsultasi Usaha', 'Memberikan konsultasi dan pendampingan untuk pengembangan usaha anggota', 'Users', 4),
('Pelatihan Kewirausahaan', 'Menyelenggarakan pelatihan untuk meningkatkan keterampilan usaha', 'TrendingUp', 5);

-- ============================================
-- 4. TABEL PRODUK KOPERASI
-- ============================================
-- Berisi produk yang dijual koperasi

CREATE TABLE koperasi_produk (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nama VARCHAR(100) NOT NULL COMMENT 'Nama produk',
    deskripsi TEXT COMMENT 'Deskripsi produk',
    kategori VARCHAR(50) NOT NULL COMMENT 'Kategori produk (Sembako, Protein, Sayuran, dll)',
    harga DECIMAL(15,2) NOT NULL COMMENT 'Harga produk',
    satuan VARCHAR(20) NOT NULL COMMENT 'Satuan (kg, liter, ikat, dll)',
    stok INT DEFAULT 0 COMMENT 'Jumlah stok tersedia',
    foto VARCHAR(255) COMMENT 'Path/URL foto produk',
    is_unggulan BOOLEAN DEFAULT FALSE COMMENT 'Apakah produk unggulan (ditampilkan di homepage)',
    status ENUM('tersedia', 'habis', 'nonaktif') DEFAULT 'tersedia',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_kategori (kategori),
    INDEX idx_status (status),
    INDEX idx_unggulan (is_unggulan)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample data produk
INSERT INTO koperasi_produk (nama, deskripsi, kategori, harga, satuan, stok, is_unggulan, status) VALUES
('Beras Premium', 'Beras berkualitas tinggi dengan butiran pulen dan wangi', 'Sembako', 12000, 'kg', 500, TRUE, 'tersedia'),
('Telur Ayam Kampung', 'Telur ayam kampung segar dari peternak lokal', 'Protein', 35000, 'kg', 100, TRUE, 'tersedia'),
('Sayuran Organik', 'Sayuran segar tanpa pestisida dari kebun organik desa', 'Sayuran', 8000, 'ikat', 50, TRUE, 'tersedia'),
('Madu Murni', 'Madu asli 100% dari lebah hutan tanpa campuran', 'Kesehatan', 75000, 'botol', 30, TRUE, 'tersedia'),
('Gula Merah', 'Gula merah alami dari nira kelapa pilihan', 'Sembako', 15000, 'kg', 200, FALSE, 'tersedia'),
('Kopi Robusta', 'Kopi robusta pilihan dari perkebunan lokal', 'Minuman', 45000, 'kg', 80, FALSE, 'tersedia'),
('Tempe Segar', 'Tempe segar dibuat setiap hari dari kedelai berkualitas', 'Protein', 5000, 'papan', 150, FALSE, 'tersedia'),
('Tahu Putih', 'Tahu putih lembut dan segar produksi harian', 'Protein', 4000, 'papan', 150, FALSE, 'tersedia'),
('Minyak Goreng', 'Minyak goreng berkualitas untuk kebutuhan memasak', 'Sembako', 14000, 'liter', 300, FALSE, 'tersedia'),
('Garam Dapur', 'Garam dapur beryodium untuk kesehatan keluarga', 'Sembako', 3000, 'kg', 400, FALSE, 'tersedia'),
('Cabai Merah', 'Cabai merah segar dengan tingkat kepedasan pas', 'Sayuran', 25000, 'kg', 40, FALSE, 'tersedia'),
('Bawang Merah', 'Bawang merah berkualitas untuk bumbu masakan', 'Sayuran', 30000, 'kg', 60, FALSE, 'tersedia');

-- ============================================
-- QUERY EXAMPLES UNTUK FRONTEND
-- ============================================

-- 1. Get Koperasi Info (untuk header dan about section)
-- SELECT * FROM koperasi_info WHERE id = 1;

-- 2. Get Pengurus Koperasi (untuk section struktur kepengurusan, limit 5 di homepage)
-- SELECT * FROM koperasi_kepengurusan 
-- WHERE status = 'aktif' AND jabatan != 'Anggota' 
-- ORDER BY urutan ASC 
-- LIMIT 5;

-- 3. Get All Pengurus (untuk halaman lengkap)
-- SELECT * FROM koperasi_kepengurusan 
-- WHERE status = 'aktif' AND jabatan != 'Anggota' 
-- ORDER BY urutan ASC;

-- 4. Get Anggota Koperasi (untuk halaman lengkap)
-- SELECT * FROM koperasi_kepengurusan 
-- WHERE status = 'aktif' AND jabatan = 'Anggota' 
-- ORDER BY urutan ASC;

-- 5. Get Layanan (untuk section layanan dengan horizontal scroll)
-- SELECT * FROM koperasi_layanan WHERE status = 'aktif' ORDER BY urutan ASC;

-- 6. Get Produk Unggulan (untuk homepage, limit 4)
-- SELECT * FROM koperasi_produk 
-- WHERE is_unggulan = TRUE AND status = 'tersedia' 
-- ORDER BY created_at DESC 
-- LIMIT 4;

-- 7. Get All Produk (untuk halaman produk lengkap)
-- SELECT * FROM koperasi_produk 
-- WHERE status = 'tersedia' 
-- ORDER BY kategori, nama ASC;

-- 8. Get Produk by Kategori
-- SELECT * FROM koperasi_produk 
-- WHERE kategori = 'Sembako' AND status = 'tersedia' 
-- ORDER BY nama ASC;

-- 9. Search Produk
-- SELECT * FROM koperasi_produk 
-- WHERE nama LIKE '%beras%' AND status = 'tersedia' 
-- ORDER BY nama ASC;

-- 10. Get Statistik untuk Stats Cards
-- SELECT 
--     (SELECT COUNT(*) FROM koperasi_kepengurusan WHERE status = 'aktif' AND jabatan = 'Anggota') as total_anggota,
--     (SELECT COUNT(*) FROM koperasi_produk WHERE status = 'tersedia') as total_produk,
--     (SELECT omzet_bulanan FROM koperasi_info WHERE id = 1) as omzet_bulanan;

-- 11. Count Pengurus dan Anggota
-- SELECT 
--     COUNT(CASE WHEN jabatan != 'Anggota' THEN 1 END) as total_pengurus,
--     COUNT(CASE WHEN jabatan = 'Anggota' THEN 1 END) as total_anggota
-- FROM koperasi_kepengurusan 
-- WHERE status = 'aktif';

-- ============================================
-- INDEXES UNTUK PERFORMA
-- ============================================
-- Indexes sudah ditambahkan di setiap tabel untuk optimasi query

-- ============================================
-- NOTES
-- ============================================
-- 1. Tabel koperasi_info hanya memiliki 1 baris data (id = 1)
-- 2. Tabel koperasi_kepengurusan digunakan untuk pengurus DAN anggota
--    - Pengurus: jabatan = 'Ketua', 'Bendahara', 'Sekretaris', 'Pengawas'
--    - Anggota: jabatan = 'Anggota'
-- 3. Urutan untuk pengurus lebih kecil (1-99), anggota lebih besar (100+)
-- 4. Semua tabel menggunakan soft delete dengan status field
-- 5. Foto/gambar disimpan sebagai path/URL ke storage server
-- 6. Timestamps (created_at, updated_at) otomatis dikelola MySQL
