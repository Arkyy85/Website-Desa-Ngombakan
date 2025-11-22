# API Structure untuk Website Desa Ngombakan

## Base URL
\`\`\`
http://localhost/api
\`\`\`

## Response Format

### Success Response
\`\`\`json
{
  "success": true,
  "message": "Success message",
  "data": { ... }
}
\`\`\`

### Error Response
\`\`\`json
{
  "success": false,
  "message": "Error message",
  "errors": { ... }
}
\`\`\`

---

## Public Endpoints (No Authentication Required)

### 1. Site Settings
\`\`\`
GET /api/settings
\`\`\`
**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "site_name": "Desa Ngombakan",
    "site_tagline": "...",
    "contact_email": "...",
    "contact_phone": "...",
    "social_media": { ... }
  }
}
\`\`\`

### 2. Hero Section
\`\`\`
GET /api/hero
\`\`\`

### 3. Profil Desa
\`\`\`
GET /api/profil
\`\`\`

### 4. Struktur Pemerintahan
\`\`\`
GET /api/struktur?kategori=kepala_desa|perangkat_desa|kepala_dusun
\`\`\`

### 5. Lembaga
\`\`\`
GET /api/lembaga
GET /api/lembaga/{slug}
GET /api/lembaga/{slug}/perangkat
\`\`\`

### 6. Berita
\`\`\`
GET /api/berita?page=1&limit=10&kategori=...&search=...
GET /api/berita/{slug}
POST /api/berita/{id}/view (increment views)
\`\`\`

### 7. Artikel
\`\`\`
GET /api/artikel?page=1&limit=10&kategori=...&search=...
GET /api/artikel/{slug}
POST /api/artikel/{id}/view
\`\`\`

### 8. Galeri
\`\`\`
GET /api/galeri?tipe=foto|video&kategori=...
\`\`\`

### 9. Agenda
\`\`\`
GET /api/agenda?bulan=2025-01
\`\`\`

### 10. Aduan
\`\`\`
POST /api/aduan
\`\`\`
**Request Body:**
\`\`\`json
{
  "nama_pelapor": "...",
  "email": "...",
  "telepon": "...",
  "kategori": "...",
  "judul": "...",
  "deskripsi": "...",
  "lokasi": "...",
  "lampiran": "file"
}
\`\`\`

### 11. Peraturan Desa
\`\`\`
GET /api/peraturan?kategori=...
GET /api/peraturan/{id}/download
\`\`\`

### 12. FAQ
\`\`\`
GET /api/faq?kategori=...
\`\`\`

### 13. Koperasi
\`\`\`
GET /api/koperasi
GET /api/koperasi/produk?kategori=...
\`\`\`

### 14. Layanan
\`\`\`
GET /api/layanan
GET /api/layanan/{slug}
\`\`\`

### 15. Jadwal Pelayanan
\`\`\`
GET /api/jadwal-pelayanan
\`\`\`

---

## Admin Endpoints (Authentication Required)

### Authentication
\`\`\`
POST /api/admin/login
POST /api/admin/logout
POST /api/admin/refresh-token
\`\`\`

### Dashboard
\`\`\`
GET /api/admin/dashboard/stats
\`\`\`

### CRUD Operations (Generic Pattern)
\`\`\`
GET    /api/admin/{resource}           # List
GET    /api/admin/{resource}/{id}      # Detail
POST   /api/admin/{resource}           # Create
PUT    /api/admin/{resource}/{id}      # Update
DELETE /api/admin/{resource}/{id}      # Delete
\`\`\`

### File Upload
\`\`\`
POST /api/admin/upload
\`\`\`
**Request:** multipart/form-data
**Response:**
\`\`\`json
{
  "success": true,
  "data": {
    "file_path": "/uploads/...",
    "file_url": "http://..."
  }
}
\`\`\`

---

## PHP File Structure

\`\`\`
/api
  /config
    database.php          # Database connection
    cors.php             # CORS configuration
  /controllers
    SettingsController.php
    BeritaController.php
    ArtikelController.php
    ...
  /models
    Settings.php
    Berita.php
    Artikel.php
    ...
  /middleware
    AuthMiddleware.php
    CorsMiddleware.php
  /helpers
    Response.php         # Response helper
    Validator.php        # Validation helper
    Upload.php          # File upload helper
  /routes
    api.php             # Route definitions
  index.php             # Entry point
\`\`\`

---

## Example PHP Code

### database.php
\`\`\`php
<?php
class Database {
    private $host = "localhost";
    private $db_name = "desa_ngombakan";
    private $username = "root";
    private $password = "";
    public $conn;

    public function getConnection() {
        $this->conn = null;
        try {
            $this->conn = new PDO(
                "mysql:host=" . $this->host . ";dbname=" . $this->db_name,
                $this->username,
                $this->password
            );
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $this->conn->exec("set names utf8mb4");
        } catch(PDOException $e) {
            echo "Connection error: " . $e->getMessage();
        }
        return $this->conn;
    }
}
\`\`\`

### Response.php
\`\`\`php
<?php
class Response {
    public static function success($data = null, $message = "Success") {
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => $message,
            'data' => $data
        ]);
        exit;
    }

    public static function error($message = "Error", $code = 400, $errors = null) {
        http_response_code($code);
        echo json_encode([
            'success' => false,
            'message' => $message,
            'errors' => $errors
        ]);
        exit;
    }
}
\`\`\`

### BeritaController.php
\`\`\`php
<?php
require_once '../models/Berita.php';
require_once '../helpers/Response.php';

class BeritaController {
    private $db;
    private $berita;

    public function __construct($db) {
        $this->db = $db;
        $this->berita = new Berita($db);
    }

    public function index() {
        $page = isset($_GET['page']) ? (int)$_GET['page'] : 1;
        $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 10;
        $kategori = isset($_GET['kategori']) ? $_GET['kategori'] : null;
        $search = isset($_GET['search']) ? $_GET['search'] : null;

        $result = $this->berita->getAll($page, $limit, $kategori, $search);
        Response::success($result);
    }

    public function show($slug) {
        $result = $this->berita->getBySlug($slug);
        if ($result) {
            Response::success($result);
        } else {
            Response::error("Berita tidak ditemukan", 404);
        }
    }
}
\`\`\`

---

## Security Checklist

- [ ] Use prepared statements (PDO)
- [ ] Validate all inputs
- [ ] Sanitize outputs
- [ ] Implement CSRF protection
- [ ] Use password_hash() for passwords
- [ ] Implement rate limiting
- [ ] Use HTTPS in production
- [ ] Validate file uploads
- [ ] Implement proper error handling
- [ ] Use environment variables for sensitive data
