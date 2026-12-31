---
date: 2026-12-28
title: "Express.js"
group: "Node.js"
sorts: 35
terms: "Programing"
owner: Alif Aswangga Sasikirana Firas
description: "Dokumentasi penggunaan kerangka kerja Express.js di atas Node.js untuk membangun server web, routing, dan API."
---

## General
Express.js adalah kerangka kerja (*framework*) aplikasi web untuk Node.js yang minimalis, cepat, dan fleksibel. Kerangka kerja ini menyederhanakan pembuatan server HTTP, pengelolaan rute (*routing*), pembacaan parameter permintaan, hingga penyajian berkas statis dan API tanpa konfigurasi yang rumit.

## Attribute
Beberapa metode dan komponen utama dalam modul Express.js meliputi:<br>
• express(): Fungsi pabrik untuk membuat instance aplikasi Express utama.<br>
• app.get() / app.post() / app.put() / app.delete(): Metode *routing* untuk menangani permintaan HTTP berdasarkan metode dan jalur URL tertentu.<br>
• req.params & req.query: Properti pada objek `request` untuk mengambil parameter dinamis dari jalur URL maupun string kueri.<br>
• res.send() & res.json(): Metode pada objek `response` untuk mengirimkan balasan berupa teks, HTML, atau data JSON ke klien.<br>
• express.Router(): Kelas untuk membuat penangan rute modular yang dapat dipisahkan ke dalam beberapa berkas.<br>

## Example

### Code Snippet 1
```javascript
// Setup server dasar Express.js
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Halo dari Express.js!');
});

app.listen(3000, () => {
  console.log('Server berjalan di http://localhost:3000');
});
```

### Code Snippet 2
```javascript
// Menangani berbagai metode HTTP Routing (GET & POST)
const express = require('express');
const app = express();

app.get('/profil', (req, res) => {
  res.send('Halaman Profil');
});

app.post('/kirim', (req, res) => {
  res.send('Data berhasil dikirim');
});
```

### Code Snippet 3
```javascript
// Mengambil Route Parameters (req.params) dan Query Strings (req.query)
const express = require('express');
const app = express();

app.get('/mahasiswa/:nim', (req, res) => {
  const nim = req.params.nim;
  const semester = req.query.semester || 1;
  res.json({ nim: nim, semester: semester });
});
```

### Code Snippet 4
```javascript
// Menyajikan berkas statis (HTML, CSS, gambar) menggunakan express.static()
const express = require('express');
const app = express();

app.use(express.static('public'));
```

### Code Snippet 5
```javascript
// Membuat rute modular menggunakan express.Router()
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.send('Daftar semua buku');
});

router.get('/:id', (req, res) => {
  res.send(`Detail buku ID: \${req.params.id}`);
});

module.exports = router;
```

## Security and Privacy

- **Matikan header identitas server**: Nonaktifkan header `X-Powered-By` (misalnya `app.disable('x-powered-by')`) dan gunakan `helmet` untuk mengurangi eksposur informasi versi framework serta *header attack* umum.
- **Batasi ukuran payload & rate limiting**: Terapkan batas ukuran *body parser* dan *rate limiter* agar endpoint Express tidak mudah tumbang akibat *request flooding* atau *Denial of Service* (DoS).
- **Pisahkan konfigurasi rahasia**: Simpan *API key*, *secret*, dan kredensial database di *environment variables* (`.env` di luar Git), jangan pernah di-*hardcode* di file kode maupun log.

## Technical Summary
• Arsitektur Unopinionated: Express.js tidak memaksakan struktur folder atau ORM tertentu, sehingga pengembang bebas menyusun pola arsitektur seperti MVC (*Model-View-Controller*) atau layanan mikro sesuai kebutuhan proyek.<br>
• Ekosistem Terbuka: Dapat diperluas dengan mudah menggunakan ribuan pustaka *middleware* pihak ketiga maupun mesin templat seperti EJS, Pug, dan Handlebars.

## Spesifications
• Express.js Official API Reference (Express 4.x & 5.x) — Spesifikasi antarmuka `Application`, `Request`, `Response`, dan `Router`.<br>
• Node.js HTTP Module (`node:http`) — Fondasi protokol jaringan yang dibungkus dan diperluas oleh objek `req` dan `res` pada Express.js.

## Compability

| Lingkungan / Versi | Dukungan | Keterangan |
| :--- | :---: | :--- |
| Node.js (v14.0.0 – v22.x LTS) | Didukung Penuh | Express 4.x dan Express 5.x berjalan optimal di seluruh versi Node.js LTS. |
| npm / yarn / pnpm | Didukung Penuh | Dapat diinstal melalui manajer paket standar (`npm install express`). |
| Windows / macOS / Linux | Didukung Penuh | Lintas platform di seluruh sistem operasi server maupun lokal. |

## Reference
• Refsnes Data. (2026). Node.js Express.js. W3Schools. w3schools.com<br>
