---
date: 2026-12-28
title: "Middleware Concept"
group: "Node.js"
sorts: 36
terms: "Programing"
owner: Alif Aswangga Sasikirana Firas
description: "Dokumentasi konsep dan penerapan Middleware pada Express.js dalam siklus permintaan dan respons HTTP."
---

## General
Middleware pada Express.js adalah fungsi perantara yang memiliki akses ke objek permintaan (`req`), objek respons (`res`), dan fungsi `next` di dalam siklus permintaan-respons aplikasi. Fungsi ini dapat menjalankan kode tambahan, memodifikasi objek permintaan atau respons, mengakhiri siklus dengan mengirim balasan, atau meneruskan kendali ke middleware berikutnya.

## Attribute
Beberapa jenis dan komponen utama dalam modul Middleware Concept meliputi:<br>
• app.use(): Mendaftarkan middleware tingkat aplikasi yang dijalankan untuk setiap permintaan masuk atau pada jalur URL tertentu.<br>
• next(): Fungsi panggilan balik untuk meneruskan eksekusi ke middleware atau penangan rute berikutnya dalam tumpukan.<br>
• Built-in Middleware: Middleware bawaan seperti `express.json()` untuk mengurai muatan JSON dan `express.urlencoded()` untuk data formulir.<br>
• Error-Handling Middleware: Middleware khusus dengan empat parameter `(err, req, res, next)` untuk menangkap dan memformat galat terpusat.<br>
• Third-Party Middleware: Pustaka eksternal seperti `cors`, `helmet`, atau `morgan` untuk keamanan, pencatatan log, dan kontrol akses lintas asal.<br>

## Example

### Code Snippet 1
```javascript
// Application-level middleware untuk mencatat waktu dan metode permintaan
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});
```

### Code Snippet 2
```javascript
// Built-in middleware untuk mem-parsing body JSON dan form URL-encoded
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
```

### Code Snippet 3
```javascript
// Route-specific middleware untuk memeriksa token otorisasi
const cekToken = (req, res, next) => {
  if (req.headers.authorization === 'Bearer rahasia123') {
    return next();
  }
  res.status(401).json({ pesan: 'Akses ditolak' });
};

app.get('/admin', cekToken, (req, res) => {
  res.send('Selamat datang di panel admin');
});
```

### Code Snippet 4
```javascript
// Router-level middleware pada instance express.Router()
const router = express.Router();
router.use((req, res, next) => {
  req.waktuAkses = Date.now();
  next();
});
```

### Code Snippet 5
```javascript
// Error-handling middleware (wajib memiliki 4 argumen: err, req, res, next)
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ status: 'error', pesan: 'Terjadi kesalahan server' });
});
```

## Security and Privacy

- **Urutan eksekusi middleware**: Tempatkan *middleware* keamanan (autentikasi, otorisasi, validasi, CORS) sebelum *route handler* utama agar akses tidak sah terblokir lebih awal.
- **Hindari kebocoran error internal**: Pada *error-handling middleware* (`(err, req, res, next)`), jangan kirim *stack trace* atau detail SQL ke klien pada lingkungan produksi.
- **Sanitasi & validasi input**: Pastikan *middleware* validasi memeriksa tipe, panjang, dan skema *request* sebelum data diteruskan ke *controller* atau *service*.

## Technical Summary
• Eksekusi Berurutan: Express menjalankan tumpukan middleware secara berurutan dari atas ke bawah sesuai urutan deklarasinya di dalam kode; jika `next()` tidak dipanggil dan respons tidak dikirim, permintaan akan menggantung (*timeout*).<br>
• Penempatan Error Handler: Middleware penanganan galat harus selalu ditempatkan di bagian paling akhir setelah seluruh definisi rute agar dapat menangkap galat dari rute mana pun di atasnya.

## Spesifications
• Express.js Middleware Guide — Spesifikasi resmi urutan eksekusi tumpukan middleware, *router-level middleware*, dan penanganan galat asinkron.<br>
• Connect Middleware Pattern — Pola arsitektur *pipeline* fungsi perantara standar pada ekosistem server web Node.js.

## Compability

| Lingkungan / Teknologi | Dukungan Middleware | Catatan |
| :--- | :--- | :--- |
| Express.js | Didukung penuh | Menggunakan pola fungsi `(req, res, next)` dan `(err, req, res, next)` |
| Connect | Didukung penuh | Fondasi awal pola middleware di ekosistem Node.js |
| Koa / Fastify | Konsep serupa | Sintaks berbeda (`async (ctx, next)` di Koa, *hooks/plugins* di Fastify) |
| TypeScript | Didukung penuh | Tipe `Request`, `Response`, `NextFunction` tersedia di `@types/express` |
| Cloud / Serverless | Didukung penuh | Dapat berjalan di balik *adapter* seperti `serverless-http` |

## Reference
• Refsnes Data. (2026). Node.js Middleware Concept. W3Schools. w3schools.com<br>
