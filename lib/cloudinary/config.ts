export const CLOUDINARY_CONFIG = {
  cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  uploadPreset: process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET,
}

export const CLOUDINARY_FOLDERS = {
  berita: "desa/berita",
  artikel: "desa/artikel",
  galeri: "desa/galeri",
  struktur: "desa/struktur",
  koperasi: "desa/koperasi",
  aduan: "desa/aduan",
  cadar_hukum: "desa/cadar-hukum",
} as const
