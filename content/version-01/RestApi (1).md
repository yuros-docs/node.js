---
Date: 2026-12-28
Title: "REST API Design"
Group: "Node.js"
Sorts: 37
Terms: "Programing"
Owner: Alif Aswangga Sasikirana Firas
Description: "Dokumentasi prinsip perancangan REST API dan implementasi operasi CRUD menggunakan Express.js."
---

## General
REST API (*Representational State Transfer Application Programming Interface*) adalah gaya arsitektur perancangan layanan web yang memanfaatkan metode standar protokol HTTP untuk melakukan operasi CRUD (*Create, Read, Update, Delete*) terhadap sumber daya data. Pendekatan ini memisahkan sisi klien dan server secara mandiri (*stateless*) dengan pertukaran data terstruktur yang umumnya berformat JSON.

## Attribute
Beberapa prinsip dan konvensi utama dalam modul REST API Design meliputi:<br>
• Metode HTTP Standar: `GET` untuk membaca data, `POST` untuk membuat data baru, `PUT`/`PATCH` untuk memperbarui data, dan `DELETE` untuk menghapus data.<br>
• Penamaan Endpoint Berbasis Kata Benda Jamak: Menggunakan nama sumber daya yang konsisten seperti `/api/books` atau `/api/users` daripada kata kerja.<br>
• Kode Status HTTP Tepat Sasaran: Mengembalikan kode status standar seperti `200 OK`, `201 Created`, `400 Bad Request`, `404 Not Found`, dan `500 Internal Server Error`.<br>
• Penyaringan & Paginasi: Menggunakan parameter kueri URL seperti `?page=1&limit=10` atau `?category=sejarah` untuk membatasi dan menyaring daftar data.<br>
• Statelessness: Setiap permintaan dari klien wajib menyertakan seluruh informasi yang diperlukan (seperti token autentikasi) tanpa bergantung pada sesi yang tersimpan di memori server.<br>

## Example

Contain of example of code

### Code Snippet 1
```javascript
// GET: Mengambil seluruh daftar sumber daya (200 OK)
let buku = [{ id: 1, judul: 'Algoritma Dasar' }];

app.get('/api/buku', (req, res) => {
  res.status(200).json({ data: buku });
});
```

### Code Snippet 2
```javascript
// GET by ID: Mengambil satu data spesifik atau mengembalikan 404 Not Found
app.get('/api/buku/:id', (req, res) => {
  const item = buku.find((b) => b.id === Number(req.params.id));
  if (!item) return res.status(404).json({ pesan: 'Buku tidak ditemukan' });
  res.json(item);
});
```

### Code Snippet 3
```javascript
// POST: Menambahkan sumber daya baru dan mengembalikan status 201 Created
app.post('/api/buku', (req, res) => {
  const baru = { id: buku.length + 1, judul: req.body.judul };
  buku.push(baru);
  res.status(201).json(baru);
});
```

### Code Snippet 4
```javascript
// PUT: Memperbarui data sumber daya yang sudah ada berdasarkan ID
app.put('/api/buku/:id', (req, res) => {
  const item = buku.find((b) => b.id === Number(req.params.id));
  if (!item) return res.status(404).json({ pesan: 'Data tidak ada' });
  item.judul = req.body.judul;
  res.json(item);
});
```

### Code Snippet 5
```javascript
// DELETE: Menghapus data sumber daya berdasarkan ID
app.delete('/api/buku/:id', (req, res) => {
  buku = buku.filter((b) => b.id !== Number(req.params.id));
  res.status(200).json({ pesan: 'Buku berhasil dihapus' });
});
```

## Technical Summary
• Pemisahan Lapisan Kode: Pada proyek skala produksi, logika REST API sebaiknya dipisah menjadi lapisan `routes` (definisi jalur), `controllers` (validasi permintaan dan respons HTTP), dan `services`/`models` (akses basis data) agar mudah diuji dan dipelihara.<br>
• Keamanan & Keandalan: Penerapan validasi masukan, pembatasan laju permintaan (*rate limiting*), serta protokol HTTPS wajib digunakan untuk melindungi titik akhir API dari penyalahgunaan.

## Spesifications
• Fielding Architectural Styles (REST Dissertation) — Prinsip dasar arsitektur *client-server*, *stateless*, *cacheable*, dan *uniform interface*.<br>
• RFC 9110 (HTTP Semantics) & OpenAPI Specification — Standar resmi metode permintaan, kode status respons HTTP, dan dokumentasi antarmuka RESTful API.

## Compability
* **Node.js & Express.js:** Mendukung penuh pembuatan API berbasis JSON di seluruh versi Node.js LTS.
* **Klien Lintas Platform:** Dapat dikonsumsi oleh aplikasi web (Fetch/Axios), aplikasi seluler (Android/iOS/Flutter), maupun layanan backend lainnya.
* **Alat Pengujian API:** Kompatibel dengan Postman, Insomnia, cURL, serta kerangka pengujian otomatis seperti Jest dan Supertest.

## Reference
• Refsnes Data. (2026). Node.js REST API. W3Schools. w3schools.com<br>
