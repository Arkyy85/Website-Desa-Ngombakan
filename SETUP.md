# Setup Guide - Website Profil Desa

## Environment Variables

Anda perlu menambahkan environment variables berikut ke project Anda:

### Supabase
\`\`\`
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
\`\`\`

### Cloudinary
\`\`\`
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your_upload_preset (optional)
\`\`\`

## Setup Supabase

1. Buat project baru di [Supabase](https://supabase.com)
2. Jalankan SQL scripts di folder `scripts/` secara berurutan:
   - `01_create_tables.sql` - Membuat semua tables
   - `02_enable_rls.sql` - Mengaktifkan Row Level Security
3. Copy URL dan Anon Key dari Settings > API ke environment variables

## Setup Cloudinary

1. Buat account di [Cloudinary](https://cloudinary.com)
2. Dapatkan Cloud Name, API Key, dan API Secret dari Dashboard
3. (Optional) Buat Upload Preset di Settings > Upload untuk unsigned uploads
4. Copy credentials ke environment variables

## Database Schema

Database terdiri dari 9 tables utama:
- `profil_desa` - Informasi profil desa
- `struktur_pemerintahan` - Data perangkat desa
- `berita` - Berita dan pengumuman
- `artikel` - Artikel
- `galeri` - Foto dan video
- `agenda` - Jadwal kegiatan
- `aduan` - Aduan masyarakat
- `cadar_hukum` - Dokumen hukum desa
- `koperasi` - Produk koperasi

## Cara Upload File

### Upload Gambar/File
\`\`\`typescript
import { uploadToCloudinary } from '@/lib/cloudinary/upload'

const file = event.target.files[0]
const result = await uploadToCloudinary(file, 'desa/berita')
console.log(result.secure_url) // URL gambar
\`\`\`

### Delete File
\`\`\`typescript
import { deleteFromCloudinary } from '@/lib/cloudinary/upload'

await deleteFromCloudinary('desa/berita/image_id')
\`\`\`

## Cara Query Database

### Client Component
\`\`\`typescript
import { createBrowserClient } from '@/lib/supabase/client'

const supabase = createBrowserClient()
const { data, error } = await supabase
  .from('berita')
  .select('*')
  .order('tanggal_publish', { ascending: false })
\`\`\`

### Server Component
\`\`\`typescript
import { createServerSupabaseClient } from '@/lib/supabase/server'

const supabase = await createServerSupabaseClient()
const { data, error } = await supabase
  .from('berita')
  .select('*')
  .order('tanggal_publish', { ascending: false })
\`\`\`

## Security Notes

- Row Level Security (RLS) sudah diaktifkan untuk semua tables
- Public dapat membaca semua data (kecuali draft)
- Public dapat submit aduan
- Untuk operasi admin (create, update, delete), Anda perlu setup authentication dan admin role
