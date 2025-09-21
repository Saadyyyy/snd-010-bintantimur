# 📚 Dokumentasi API Blog SDN 10 Bintan Timur

## 🌟 Overview

API Blog ini menyediakan endpoint untuk mengelola sistem blog sekolah dengan struktur yang sederhana dan efisien. API ini dibangun menggunakan Next.js 15 dengan format response JSON yang konsisten dan dilengkapi dengan sistem migration untuk manajemen database.

**Base URL:** `http://localhost:3001/api`

---

## 📝 Posts API

### Endpoint: `/api/posts`

API untuk mengelola artikel/post blog dengan struktur yang disederhanakan tanpa relasi kategori dan author.

#### 📋 Data Model Posts

```json
{
  "id": 1,
  "title": "Judul Artikel",
  "slug": "judul-artikel",
  "content": "<p>Konten artikel dalam format HTML</p>",
  "excerpt": "Ringkasan singkat artikel",
  "thumbnail": "/images/blog/thumbnail.jpg",
  "tags": ["tag1", "tag2", "tag3"],
  "created_at": "2024-12-15T08:00:00Z",
  "updated_at": "2024-12-15T08:00:00Z",
  "published_at": "2024-12-15T09:00:00Z"
}
```

#### 🔍 GET - Mengambil Posts

**Mengambil semua posts:**
```http
GET /api/posts
```

**Mengambil post berdasarkan ID:**
```http
GET /api/posts?id=1
```

**Mengambil post berdasarkan slug:**
```http
GET /api/posts?slug=prestasi-olimpiade-matematika-nasional-2025
```

**Filter dan Search:**
```http
GET /api/posts?status=published&search=matematika&limit=10&page=1
```

**Query Parameters:**
- `id` - ID post spesifik
- `slug` - Slug post spesifik
- `status` - Filter berdasarkan status (draft/published/archived)
- `search` - Pencarian dalam title, content, excerpt, tags
- `limit` - Jumlah data per halaman (default: 10)
- `page` - Halaman yang diminta (default: 1)

**Response:**
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "current_page": 1,
    "per_page": 10,
    "total": 7,
    "total_pages": 1,
    "has_next": false,
    "has_prev": false
  }
}
```

#### ➕ POST - Membuat Post Baru

```http
POST /api/posts
Content-Type: application/json

{
  "title": "Judul Artikel Baru",
  "slug": "judul-artikel-baru", // optional, auto-generated dari title
  "content": "<p>Konten artikel</p>",
  "excerpt": "Ringkasan artikel",
  "thumbnail": "/images/blog/thumbnail.jpg", // optional
  "tags": ["tag1", "tag2"], // optional
  "status": "draft" // optional, default: draft
}
```

**Required Fields:** `title`, `content`

#### ✏️ PUT - Update Post

```http
PUT /api/posts?id=1
Content-Type: application/json

{
  "title": "Judul yang Diperbarui",
  "content": "<p>Konten yang diperbarui</p>",
  "status": "published"
}
```

#### 🗑️ DELETE - Hapus Post

```http
DELETE /api/posts?id=1
```

---

## 🗄️ Database Migration System

### Migration Commands

Sistem migration telah diimplementasikan untuk mengelola struktur database dengan aman dan terorganisir.

#### 🚀 Menjalankan Migration

```bash
# Menjalankan semua migration yang belum dieksekusi
npm run migrate

# Atau menggunakan alias
node migrate.js migrate
node migrate.js up
```

#### 🔄 Rollback Migration

```bash
# Rollback batch migration terakhir
npm run migrate:rollback

# Atau menggunakan alias
node migrate.js rollback
node migrate.js down
```

#### 📊 Status Migration

```bash
# Melihat status semua migration
npm run migrate:status

# Atau menggunakan alias
node migrate.js status
```

#### 📁 Struktur Migration

Migration files disimpan di folder `/migrations/` dengan format:
- `001_create_posts_table.js` - Migration untuk membuat tabel posts
- `002_add_new_column.js` - Contoh migration selanjutnya

Setiap migration file memiliki struktur:
```javascript
export const up = async (db) => {
  // Kode untuk menjalankan migration
};

export const down = async (db) => {
  // Kode untuk rollback migration
};

export const migrationName = 'nama_migration';
```

#### 🗃️ Tabel Migration

Sistem menggunakan tabel `migrations` untuk tracking:
- `id` - Auto increment ID
- `migration` - Nama migration file
- `batch` - Batch number untuk grouping
- `executed_at` - Timestamp eksekusi

---

## 📊 Response Format

### Success Response

```json
{
  "success": true,
  "data": {...} | [...],
  "message": "Pesan sukses", // untuk POST, PUT, DELETE
  "pagination": { // untuk GET dengan pagination
    "current_page": 1,
    "per_page": 10,
    "total": 50,
    "total_pages": 5,
    "has_next": true,
    "has_prev": false
  }
}
```

### Error Response

```json
{
  "error": "Pesan error",
  "details": "Detail error (jika ada)"
}
```

### HTTP Status Codes

- `200` - OK (GET, PUT berhasil)
- `201` - Created (POST berhasil)
- `400` - Bad Request (validasi gagal)
- `404` - Not Found (data tidak ditemukan)
- `500` - Internal Server Error

---

## 🧪 Contoh Penggunaan

### Mengambil Artikel Terbaru

```bash
curl -X GET "http://localhost:3001/api/posts?status=published&limit=5" \
  -H "Content-Type: application/json"
```

### Membuat Artikel Baru

```bash
curl -X POST "http://localhost:3001/api/posts" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Kegiatan Baru Sekolah",
    "content": "<p>Deskripsi kegiatan...</p>",
    "excerpt": "Ringkasan kegiatan",
    "category_id": 3,
    "author_id": 1,
    "tags": ["kegiatan", "sekolah"],
    "status": "published"
  }'
```

### Mencari Artikel

```bash
curl -X GET "http://localhost:3001/api/posts?search=matematika&category=1" \
  -H "Content-Type: application/json"
```

---

## 🔧 Fitur Khusus

### Auto-Generated Slug
- Slug otomatis dibuat dari title jika tidak disediakan
- Format: lowercase, spasi diganti dengan `-`, karakter khusus dihapus
- Contoh: "Prestasi Gemilang Siswa" → "prestasi-gemilang-siswa"

### Relasi Data
- Posts otomatis menyertakan data category dan author
- Categories menampilkan jumlah posts (`post_count`)
- Authors menampilkan jumlah posts yang ditulis

### Validasi
- Field required divalidasi sebelum menyimpan
- Email author harus unik
- Slug harus unik untuk posts dan categories

### Pagination
- Default limit: 10 items per halaman
- Menyediakan informasi lengkap tentang pagination
- Mendukung navigasi halaman berikutnya/sebelumnya

---

## 📝 Data Dummy

API sudah dilengkapi dengan data dummy untuk testing:

### Posts (7 artikel)
1. Prestasi Olimpiade Matematika
2. Program Literasi Digital
3. Bakti Sosial Peduli Lingkungan
4. Workshop Parenting
5. Pentas Seni dan Budaya
6. Kunjungan Edukatif ke Museum
7. Persiapan Ujian Akhir Semester

### Categories (7 kategori)
- Prestasi, Program, Kegiatan, Workshop, Seni, Edukatif, Pengumuman

### Authors (5 penulis)
- Budi Santoso (Kepala Sekolah)
- Siti Nurhaliza (Guru Kelas)
- Ahmad Fauzi (Guru BK)
- Dewi Sartika (Guru Olahraga)
- Rudi Hartono (Guru Seni)

---

## 🚀 Cara Menjalankan

1. Pastikan development server berjalan:
   ```bash
   npm run dev
   ```

2. API dapat diakses di: `http://localhost:3001/api`

3. Test endpoint menggunakan curl, Postman, atau tools API lainnya

---

## 📞 Support

Untuk pertanyaan atau bantuan terkait API ini, silakan hubungi tim pengembang atau buat issue di repository project.

---

*Dokumentasi ini dibuat untuk API Blog SDN 10 Bintan Timur - Version 1.0*