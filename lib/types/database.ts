export interface ProfilDesa {
  id: string
  nama_desa: string
  kecamatan: string
  kabupaten: string
  provinsi: string
  kode_pos: string
  luas_wilayah: number
  jumlah_penduduk: number
  jumlah_kk: number
  sejarah: string
  visi: string
  misi: string[]
  batas_utara: string
  batas_selatan: string
  batas_timur: string
  batas_barat: string
  ketinggian: number
  curah_hujan: number
  suhu_rata_rata: number
  created_at: string
  updated_at: string
}

export interface StrukturPemerintahan {
  id: string
  nama: string
  jabatan: string
  nip?: string
  foto_url: string
  telepon?: string
  email?: string
  urutan: number
  kategori: "kepala_desa" | "perangkat_desa" | "kepala_dusun"
  created_at: string
  updated_at: string
}

export interface Berita {
  id: string
  judul: string
  slug: string
  konten: string
  excerpt: string
  gambar_url: string
  kategori: string
  penulis: string
  tanggal_publish: string
  views: number
  is_published: boolean
  created_at: string
  updated_at: string
}

export interface Artikel {
  id: string
  judul: string
  slug: string
  konten: string
  excerpt: string
  gambar_url: string
  kategori: string
  penulis: string
  tanggal_publish: string
  views: number
  is_published: boolean
  created_at: string
  updated_at: string
}

export interface Galeri {
  id: string
  judul: string
  deskripsi?: string
  url: string
  thumbnail_url?: string
  tipe: "foto" | "video"
  kategori: string
  tanggal: string
  created_at: string
  updated_at: string
}

export interface Agenda {
  id: string
  judul: string
  deskripsi: string
  tanggal_mulai: string
  tanggal_selesai: string
  waktu_mulai?: string
  waktu_selesai?: string
  lokasi: string
  kategori: string
  status: "upcoming" | "ongoing" | "completed"
  created_at: string
  updated_at: string
}

export interface Aduan {
  id: string
  nama: string
  email: string
  telepon: string
  kategori: string
  judul: string
  deskripsi: string
  alamat: string
  file_url?: string
  status: "pending" | "diproses" | "selesai" | "ditolak"
  tanggapan?: string
  created_at: string
  updated_at: string
}

export interface CadarHukum {
  id: string
  judul: string
  nomor: string
  tahun: number
  tentang: string
  file_url: string
  kategori: string
  tanggal_ditetapkan: string
  created_at: string
  updated_at: string
}

export interface Koperasi {
  id: string
  nama_produk: string
  deskripsi: string
  kategori: string
  harga?: number
  gambar_url: string
  stok?: number
  is_available: boolean
  created_at: string
  updated_at: string
}
