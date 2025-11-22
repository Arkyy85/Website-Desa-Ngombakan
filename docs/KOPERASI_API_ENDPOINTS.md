# API Endpoints untuk Koperasi Merah Putih

Dokumentasi endpoint API PHP untuk mengakses data Koperasi Merah Putih.

## Base URL
\`\`\`
http://your-domain.com/api/koperasi/
\`\`\`

## 1. Koperasi Info

### GET /api/koperasi/info
Mendapatkan informasi umum koperasi (hanya 1 data)

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "id": 1,
    "deskripsi": "Koperasi Merah Putih didirikan...",
    "tahun_berdiri": 2015,
    "visi": "Menjadi koperasi terpercaya...",
    "misi": "Memberikan layanan terbaik...",
    "alamat": "Jl. Raya Desa No. 45",
    "telepon": "(021) 9876-5432",
    "email": "koperasi@desangombakan.id",
    "jam_operasional": "Senin - Sabtu: 08:00 - 16:00",
    "jumlah_anggota": 234,
    "omzet_bulanan": 125000000.00
  }
}
\`\`\`

### PUT /api/koperasi/info
Update informasi koperasi (Admin only)

**Request Body:**
\`\`\`json
{
  "deskripsi": "string",
  "visi": "string",
  "misi": "string",
  "alamat": "string",
  "telepon": "string",
  "email": "string",
  "jam_operasional": "string",
  "jumlah_anggota": 234,
  "omzet_bulanan": 125000000.00
}
\`\`\`

## 2. Kepengurusan & Anggota

### GET /api/koperasi/kepengurusan
Mendapatkan daftar pengurus dan anggota koperasi

**Query Parameters:**
- `status` (optional): aktif | nonaktif
- `jabatan` (optional): filter by jabatan (Ketua, Bendahara, Sekretaris, Pengawas, Anggota)
- `type` (optional): pengurus | anggota
  - pengurus: semua kecuali jabatan 'Anggota'
  - anggota: hanya jabatan 'Anggota'
- `limit` (optional): number
- `page` (optional): number

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nama": "Suryanto, SE",
      "jabatan": "Ketua",
      "foto": "/uploads/kepengurusan/ketua.jpg",
      "telepon": "0821-3456-7890",
      "email": "ketua@koperasimerahputih.id",
      "alamat": "Jl. Raya Desa No. 45",
      "urutan": 1,
      "status": "aktif"
    }
  ],
  "pagination": {
    "total": 10,
    "page": 1,
    "limit": 10,
    "total_pages": 1
  }
}
\`\`\`

**Example Requests:**
\`\`\`
GET /api/koperasi/kepengurusan?type=pengurus&limit=5
GET /api/koperasi/kepengurusan?type=anggota
GET /api/koperasi/kepengurusan?jabatan=Ketua
\`\`\`

### GET /api/koperasi/kepengurusan/pengurus
Shortcut untuk mendapatkan hanya pengurus (bukan anggota)

### GET /api/koperasi/kepengurusan/anggota
Shortcut untuk mendapatkan hanya anggota

### POST /api/koperasi/kepengurusan
Tambah pengurus/anggota baru (Admin only)

**Request Body:**
\`\`\`json
{
  "nama": "string",
  "jabatan": "Ketua|Bendahara|Sekretaris|Pengawas|Anggota",
  "foto": "string (path)",
  "telepon": "string",
  "email": "string",
  "alamat": "string",
  "urutan": 1
}
\`\`\`

### PUT /api/koperasi/kepengurusan/{id}
Update data pengurus/anggota (Admin only)

### DELETE /api/koperasi/kepengurusan/{id}
Hapus pengurus/anggota (Admin only)

## 3. Layanan

### GET /api/koperasi/layanan
Mendapatkan daftar layanan koperasi

**Query Parameters:**
- `status` (optional): aktif | nonaktif

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "judul": "Simpan Pinjam",
      "deskripsi": "Layanan simpanan dan pinjaman...",
      "icon": "TrendingUp",
      "urutan": 1,
      "status": "aktif"
    }
  ]
}
\`\`\`

### POST /api/koperasi/layanan
Tambah layanan baru (Admin only)

### PUT /api/koperasi/layanan/{id}
Update layanan (Admin only)

### DELETE /api/koperasi/layanan/{id}
Hapus layanan (Admin only)

## 4. Produk

### GET /api/koperasi/produk
Mendapatkan daftar produk

**Query Parameters:**
- `kategori` (optional): string
- `status` (optional): tersedia | habis | nonaktif
- `is_unggulan` (optional): true | false
- `search` (optional): string (search by nama)
- `limit` (optional): number
- `page` (optional): number

**Response:**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "nama": "Beras Premium",
      "deskripsi": "Beras berkualitas tinggi...",
      "kategori": "Sembako",
      "harga": 12000,
      "satuan": "kg",
      "stok": 500,
      "foto": "/uploads/produk/beras.jpg",
      "is_unggulan": true,
      "status": "tersedia"
    }
  ],
  "pagination": {
    "total": 45,
    "page": 1,
    "limit": 12,
    "total_pages": 4
  }
}
\`\`\`

### GET /api/koperasi/produk/{id}
Mendapatkan detail produk

### POST /api/koperasi/produk
Tambah produk baru (Admin only)

### PUT /api/koperasi/produk/{id}
Update produk (Admin only)

### DELETE /api/koperasi/produk/{id}
Hapus produk (Admin only)

## 5. Statistik

### GET /api/koperasi/statistik
Mendapatkan statistik koperasi untuk stats cards

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "total_anggota": 234,
    "total_pengurus": 5,
    "total_produk": 45,
    "omzet_bulanan": 125000000.00,
    "total_layanan": 5
  }
}
\`\`\`

## Error Response Format

\`\`\`json
{
  "success": false,
  "message": "Error message here",
  "errors": {
    "field_name": ["Error detail"]
  }
}
\`\`\`

## Authentication

Untuk endpoint yang memerlukan autentikasi (Admin only), gunakan Bearer Token:

\`\`\`
Authorization: Bearer {your_token}
\`\`\`

## File Upload

Untuk upload foto (kepengurusan, anggota, produk), gunakan multipart/form-data:

\`\`\`
POST /api/koperasi/upload
Content-Type: multipart/form-data

{
  "file": [binary],
  "type": "kepengurusan" | "produk"
}
\`\`\`

**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "path": "/uploads/kepengurusan/filename.jpg",
    "url": "http://your-domain.com/uploads/kepengurusan/filename.jpg"
  }
}
