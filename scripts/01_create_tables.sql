-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profil Desa Table
CREATE TABLE IF NOT EXISTS profil_desa (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nama_desa VARCHAR(255) NOT NULL,
  kecamatan VARCHAR(255) NOT NULL,
  kabupaten VARCHAR(255) NOT NULL,
  provinsi VARCHAR(255) NOT NULL,
  kode_pos VARCHAR(10),
  luas_wilayah DECIMAL(10, 2),
  jumlah_penduduk INTEGER,
  jumlah_kk INTEGER,
  sejarah TEXT,
  visi TEXT,
  misi TEXT[],
  batas_utara VARCHAR(255),
  batas_selatan VARCHAR(255),
  batas_timur VARCHAR(255),
  batas_barat VARCHAR(255),
  ketinggian INTEGER,
  curah_hujan INTEGER,
  suhu_rata_rata DECIMAL(5, 2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Struktur Pemerintahan Table
CREATE TABLE IF NOT EXISTS struktur_pemerintahan (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nama VARCHAR(255) NOT NULL,
  jabatan VARCHAR(255) NOT NULL,
  nip VARCHAR(50),
  foto_url TEXT,
  telepon VARCHAR(20),
  email VARCHAR(255),
  urutan INTEGER DEFAULT 0,
  kategori VARCHAR(50) CHECK (kategori IN ('kepala_desa', 'perangkat_desa', 'kepala_dusun')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Berita Table
CREATE TABLE IF NOT EXISTS berita (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  judul VARCHAR(500) NOT NULL,
  slug VARCHAR(500) UNIQUE NOT NULL,
  konten TEXT NOT NULL,
  excerpt TEXT,
  gambar_url TEXT,
  kategori VARCHAR(100),
  penulis VARCHAR(255),
  tanggal_publish TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  views INTEGER DEFAULT 0,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Artikel Table
CREATE TABLE IF NOT EXISTS artikel (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  judul VARCHAR(500) NOT NULL,
  slug VARCHAR(500) UNIQUE NOT NULL,
  konten TEXT NOT NULL,
  excerpt TEXT,
  gambar_url TEXT,
  kategori VARCHAR(100),
  penulis VARCHAR(255),
  tanggal_publish TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  views INTEGER DEFAULT 0,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Galeri Table
CREATE TABLE IF NOT EXISTS galeri (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  judul VARCHAR(255) NOT NULL,
  deskripsi TEXT,
  url TEXT NOT NULL,
  thumbnail_url TEXT,
  tipe VARCHAR(20) CHECK (tipe IN ('foto', 'video')),
  kategori VARCHAR(100),
  tanggal DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Agenda Table
CREATE TABLE IF NOT EXISTS agenda (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  judul VARCHAR(500) NOT NULL,
  deskripsi TEXT,
  tanggal_mulai DATE NOT NULL,
  tanggal_selesai DATE NOT NULL,
  waktu_mulai TIME,
  waktu_selesai TIME,
  lokasi VARCHAR(500),
  kategori VARCHAR(100),
  status VARCHAR(20) CHECK (status IN ('upcoming', 'ongoing', 'completed')) DEFAULT 'upcoming',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Aduan Table
CREATE TABLE IF NOT EXISTS aduan (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nama VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  telepon VARCHAR(20) NOT NULL,
  kategori VARCHAR(100) NOT NULL,
  judul VARCHAR(500) NOT NULL,
  deskripsi TEXT NOT NULL,
  alamat TEXT NOT NULL,
  file_url TEXT,
  status VARCHAR(20) CHECK (status IN ('pending', 'diproses', 'selesai', 'ditolak')) DEFAULT 'pending',
  tanggapan TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Cadar Hukum Table
CREATE TABLE IF NOT EXISTS cadar_hukum (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  judul VARCHAR(500) NOT NULL,
  nomor VARCHAR(100) NOT NULL,
  tahun INTEGER NOT NULL,
  tentang TEXT NOT NULL,
  file_url TEXT NOT NULL,
  kategori VARCHAR(100),
  tanggal_ditetapkan DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Koperasi Table
CREATE TABLE IF NOT EXISTS koperasi (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nama_produk VARCHAR(255) NOT NULL,
  deskripsi TEXT,
  kategori VARCHAR(100),
  harga DECIMAL(15, 2),
  gambar_url TEXT,
  stok INTEGER,
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_berita_slug ON berita(slug);
CREATE INDEX idx_berita_kategori ON berita(kategori);
CREATE INDEX idx_berita_tanggal ON berita(tanggal_publish DESC);

CREATE INDEX idx_artikel_slug ON artikel(slug);
CREATE INDEX idx_artikel_kategori ON artikel(kategori);
CREATE INDEX idx_artikel_tanggal ON artikel(tanggal_publish DESC);

CREATE INDEX idx_galeri_tipe ON galeri(tipe);
CREATE INDEX idx_galeri_kategori ON galeri(kategori);

CREATE INDEX idx_agenda_tanggal ON agenda(tanggal_mulai, tanggal_selesai);
CREATE INDEX idx_agenda_status ON agenda(status);

CREATE INDEX idx_aduan_status ON aduan(status);
CREATE INDEX idx_aduan_kategori ON aduan(kategori);

CREATE INDEX idx_struktur_kategori ON struktur_pemerintahan(kategori);
CREATE INDEX idx_struktur_urutan ON struktur_pemerintahan(urutan);
