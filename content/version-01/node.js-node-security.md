---
date: 2026-12-28T09:00:00+07:00
title: "node.js-node-security"
group: "node.js"
sorts: 78 
terms: "runtime"
owner: Susilawati
description: "Penjelasan mengenai Node security pada node.js"
---
## General
### 1. Why security matters in Node.js
Keamanan sangat penting dalam aplikasi Node.js karena aplikasi dapat mengakses file, jaringan, dan data pengguna.
Beberapa alasan keamanan perlu diperhatikan adalah:
1. **JavaScript Ecosystem:** Node.js menggunakan banyak package dari npm yang mungkin memiliki celah keamanan.
2. **Server-Side Execution:** Node.js dapat mengakses file dan sumber daya pada server.
3. **Default Permissiveness:** Node.js memiliki sedikit pembatasan keamanan secara bawaan.
4. **Event-Driven Architecture:** Proses asynchronous dapat membuat alur program lebih rumit.
Jika keamanan aplikasi tidak dijaga, pihak yang tidak bertanggung jawab dapat mencuri data, mengubah sistem, atau menyalahgunakan server.
### 2. Common security vulnerabilities in Node.js
Beberapa masalah keamanan yang sering terjadi pada Node.js adalah:
| Vulnerability | Penjelasan |
|---|---|
| Injection Attacks | Memasukkan perintah berbahaya melalui input aplikasi. |
| Cross-Site Scripting (XSS) | Menyisipkan script berbahaya pada halaman web. |
| Broken Authentication | Kelemahan pada sistem login pengguna. |
| Insecure Dependencies | Menggunakan package yang memiliki celah keamanan. |
| Information Exposure | Terbukanya informasi penting dari aplikasi. |
| Cross-Site Request Forgery (CSRF) | Membuat pengguna melakukan tindakan tanpa disadari. |
| Security Misconfiguration | Kesalahan dalam pengaturan keamanan aplikasi. |
| Path Traversal | Mengakses file di luar lokasi yang diizinkan. |

### 3. Essensial security best practices
#### a. Input Validation and Sanitization
Input dari pengguna harus diperiksa agar data yang masuk sesuai dengan aturan aplikasi.
**Contoh:**
```javascript
const nama = "Susi";
if (nama.length > 0) {
  console.log("Nama valid");
}
```
**Hasil:**
```text
Nama valid
```
Contoh ini hanya memeriksa apakah nama terisi. Aplikasi sebenarnya membutuhkan pemeriksaan tambahan sesuai jenis datanya.
#### b. Protection Against Injection Attacks
Serangan injection dapat dicegah dengan menggunakan parameterized query dan menghindari penggabungan input pengguna secara langsung ke dalam perintah database.
**Contoh:**
```javascript
const idBuku = 101;
db.query(
  "SELECT * FROM buku WHERE id = ?",
  [idBuku]
);
```
**Penjelasan:**
Tanda `?` digunakan sebagai parameter agar nilai input tidak langsung digabungkan ke dalam perintah SQL.
Kode ini merupakan potongan contoh yang membutuhkan koneksi database.
#### c. Cross-Site Scripting (XSS) Prevention
XSS dapat dicegah dengan mengolah output pengguna secara aman sebelum ditampilkan pada halaman web.
Aplikasi juga dapat menggunakan Content Security Policy (CSP) untuk membatasi sumber script yang diizinkan.
#### d. Keep Dependencies Up-to-Date
Package yang digunakan dalam aplikasi perlu diperiksa dan diperbarui secara berkala.
**Contoh:**
```bash
npm audit
```
Perintah tersebut digunakan untuk memeriksa kerentanan keamanan pada dependencies.
Untuk memperbaiki kerentanan yang memungkinkan diperbaiki secara otomatis:
```bash
npm audit fix
```
#### e. Secure Authentication Practices
Sistem login perlu dibuat dengan aman.
Password sebaiknya disimpan menggunakan metode hashing yang sesuai, bukan dalam bentuk teks biasa.
Aplikasi juga dapat menggunakan autentikasi multifaktor untuk meningkatkan keamanan akun.
#### f. Use Security Headers
Security headers digunakan untuk membantu melindungi aplikasi web dari berbagai serangan.
Salah satu package yang dapat digunakan adalah `helmet`.
**Contoh:**
```javascript
const express = require('express');
const helmet = require('helmet');
const app = express();
app.use(helmet());
```
**Penjelasan:**
`helmet()` digunakan untuk menambahkan berbagai HTTP security headers pada aplikasi Express.
#### g. Use HTTPS
HTTPS digunakan untuk mengenkripsi data yang dikirim antara pengguna dan server.
Penggunaan HTTPS penting untuk melindungi informasi seperti password dan data pengguna.

## Attribute

- `express-validator`: validasi data permintaan.
- Query parameter: mengurangi risiko SQL injection.
- `helmet`: HTTP security headers.
- `npm audit`: pemeriksaan dependencies.
- HTTPS/TLS: melindungi data dalam perjalanan.

## Example
### Code Snipet 1: Input Validation with Express-Validator
Validasi input digunakan untuk memastikan data yang dimasukkan pengguna sesuai dengan aturan aplikasi.
```javascript
const express = require('express');
const { body, validationResult } = require('express-validator');
const app = express();
app.use(express.json());
app.post('/register', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }),
  body('age').isInt({ min: 18 }).toInt(),
  body('name').trim().escape().notEmpty()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  res.status(201).json({
    message: 'User registered successfully'
  });
});
```
**Penjelasan:**
Kode ini menggunakan `express-validator` untuk memeriksa data pengguna. Email harus memiliki format yang benar, password minimal 8 karakter, usia minimal 18 tahun, dan nama tidak boleh kosong.

### Code Snipet 2: SQL Injection Prevention
Parameterized query digunakan untuk membantu mencegah SQL injection dengan memisahkan input pengguna dari perintah SQL.
```javascript
function searchUsersSafe(name) {
  return db.query(
    'SELECT * FROM users WHERE name LIKE ?',
    [`%${name}%`]
  );
}
```
**Penjelasan:**
Kode ini menggunakan tanda `?` sebagai parameter dalam query SQL. Nilai `name` dikirim secara terpisah sehingga tidak langsung digabungkan ke dalam perintah SQL.

### Code Snipet 3: Cross-Site Scripting (XSS) Prevention
Pencegahan XSS dilakukan dengan mengubah karakter khusus HTML sebelum input pengguna ditampilkan pada halaman web.
```javascript
const express = require('express');
const app = express();
app.get('/safe', (req, res) => {
  const userInput = req.query.message || '';
  const safeInput = userInput
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
  res.send(`Your message: ${safeInput}`);
});
```
**Penjelasan:**
Kode ini mengubah karakter khusus HTML menjadi bentuk yang aman sebelum ditampilkan. Tujuannya untuk mencegah input pengguna diproses sebagai kode HTML atau JavaScript.

### Code Snipet 4: Using Helmet.js
Helmet digunakan untuk menambahkan HTTP security headers pada aplikasi Express.
```javascript
const express = require('express');
const helmet = require('helmet');
const app = express();
app.use(helmet());
```
**Penjelasan:**
Kode ini menggunakan `helmet()` untuk membantu meningkatkan keamanan aplikasi dengan mengatur beberapa HTTP security headers secara otomatis.

### Code Snipet 5: Checking for Vulnerabilities
Pemeriksaan dependencies dilakukan untuk mengetahui apakah package yang digunakan memiliki kerentanan keamanan.
```bash
npm audit
```
Untuk memperbaiki kerentanan yang dapat diperbaiki secara otomatis:
```bash
npm audit fix
```
**Penjelasan:**
Perintah `npm audit` digunakan untuk memeriksa kerentanan keamanan pada dependencies proyek Node.js.
Sementara itu, `npm audit fix` digunakan untuk mencoba memperbaiki kerentanan tersebut secara otomatis.

## Security and Privacy
Jangan menyimpan password teks biasa atau data anggota dalam log. Gunakan hashing password yang tepat, kontrol akses, HTTPS, dan minimalkan data pribadi.

## Technical Summary
Keamanan mencakup validasi, autentikasi, headers, dependencies, dan konfigurasi.

## Spesifications

| Teknologi | Fungsi |
|---|---|
| Node.js | Menjalankan JavaScript pada sisi server. |
| Express | Framework untuk membangun aplikasi web menggunakan Node.js. |
| express-validator | Membantu memvalidasi input pengguna. |
| Helmet | Menambahkan HTTP security headers pada aplikasi Express. |
| npm audit | Memeriksa kerentanan keamanan pada dependencies proyek. |
| HTTPS/TLS | Mengenkripsi komunikasi antara pengguna dan server. |
| Parameterized Query | Membantu mencegah SQL injection dengan memisahkan perintah SQL dan nilai input. |

## Compability
| Teknologi | Keterangan |
|---|---|
| Express | Dapat digunakan dengan `helmet` dan `express-validator`.  |
| npm | Menyediakan `npm audit`. |
| HTTPS | Mengenkripsi komunikasi aplikasi. |

## Reference
W3Schools. (n.d.). *Node.js Security*. Retrieved December 28,2026 from https://www.w3schools.com/nodejs/nodejs_security.asp
