---
date: 2026-12-24 09:00:00+07:00
title: "Node JS-Node Security"
group: "Node JS"
sorts: 26 
terms: "programing"
owner: Susilawati
description: "Fungsi dan cara penggunaan primary key pada SQL sebagai identitas unik pada tabel."
---
# General
## 1. Pentingnya Keamanan dalam Node.js
Keamanan sangat penting dalam aplikasi Node.js karena aplikasi dapat mengakses file, jaringan, dan data pengguna.
Beberapa alasan keamanan perlu diperhatikan adalah:
1. **JavaScript Ecosystem:** Node.js menggunakan banyak package dari npm yang mungkin memiliki celah keamanan.
2. **Server-Side Execution:** Node.js dapat mengakses file dan sumber daya pada server.
3. **Default Permissiveness:** Node.js memiliki sedikit pembatasan keamanan secara bawaan.
4. **Event-Driven Architecture:** Proses asynchronous dapat membuat alur program lebih rumit.
Jika keamanan aplikasi tidak dijaga, pihak yang tidak bertanggung jawab dapat mencuri data, mengubah sistem, atau menyalahgunakan server.
## 2. Kerentanan Keamanan pada Node.js
Beberapa masalah keamanan yang sering terjadi pada Node.js adalah:
| Kerentanan | Penjelasan |
|---|---|
| Injection Attacks | Memasukkan perintah berbahaya melalui input aplikasi. |
| Cross-Site Scripting (XSS) | Menyisipkan script berbahaya pada halaman web. |
| Broken Authentication | Kelemahan pada sistem login pengguna. |
| Insecure Dependencies | Menggunakan package yang memiliki celah keamanan. |
| Information Exposure | Terbukanya informasi penting dari aplikasi. |
| Cross-Site Request Forgery (CSRF) | Membuat pengguna melakukan tindakan tanpa disadari. |
| Security Misconfiguration | Kesalahan dalam pengaturan keamanan aplikasi. |
| Path Traversal | Mengakses file di luar lokasi yang diizinkan. |

## 3. Praktik Keamanan pada Node.js
### a. Input Validation and Sanitization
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
### b. Protection Against Injection Attacks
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
### c. Cross-Site Scripting (XSS) Prevention
XSS dapat dicegah dengan mengolah output pengguna secara aman sebelum ditampilkan pada halaman web.
Aplikasi juga dapat menggunakan Content Security Policy (CSP) untuk membatasi sumber script yang diizinkan.
### d. Keep Dependencies Up-to-Date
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
### e. Secure Authentication Practices
Sistem login perlu dibuat dengan aman.
Password sebaiknya disimpan menggunakan metode hashing yang sesuai, bukan dalam bentuk teks biasa.
Aplikasi juga dapat menggunakan autentikasi multifaktor untuk meningkatkan keamanan akun.
### f. Use Security Headers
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
### g. Use HTTPS
HTTPS digunakan untuk mengenkripsi data yang dikirim antara pengguna dan server.
Penggunaan HTTPS penting untuk melindungi informasi seperti password dan data pengguna.

# Attributes

- `express-validator`: validasi data permintaan.
- Query parameter: mengurangi risiko SQL injection.
- `helmet`: HTTP security headers.
- `npm audit`: pemeriksaan dependencies.
- HTTPS/TLS: melindungi data dalam perjalanan.

# Example

Lima contoh tambahan berikut dibuat sederhana dengan konteks Ilmu Perpustakaan. Setiap contoh merupakan skenario terpisah dan bukan salinan kode asli W3Schools.

### Code Snippet 1: Validasi nama

```javascript
const nama = "Susi";
console.log(nama.trim().length > 0 ? "Valid" : "Tidak valid");
```

**Penjelasan:** Pemeriksaan dasar nama anggota.

### Code Snippet 2: Validasi ID

```javascript
const id = 101;
console.log(Number.isInteger(id) && id > 0);
```

**Penjelasan:** Menerima ID positif.

### Code Snippet 3: Query berparameter

```javascript
const sql = "SELECT * FROM buku WHERE id = ?";
const params = [101];
// Kirim sql dan params ke driver database
```

**Penjelasan:** Contoh parameter SQL, membutuhkan driver database.

### Code Snippet 4: Security headers

```javascript
const express = require("express");
const helmet = require("helmet");
const app = express();
app.use(helmet());
```

**Penjelasan:** Membutuhkan package `express` dan `helmet`.

### Code Snippet 5: Audit package

```bash
npm audit
```

**Penjelasan:** Memeriksa kerentanan dependencies dalam proyek npm.

# Security and Privacy
Jangan menyimpan password teks biasa atau data anggota dalam log. Gunakan hashing password yang tepat, kontrol akses, HTTPS, dan minimalkan data pribadi.

# Technical Summary
Keamanan mencakup validasi, autentikasi, headers, dependencies, dan konfigurasi.

# Compatibility
| Teknologi | Keterangan |
|---|---|
| Express | Dapat digunakan dengan `helmet` dan `express-validator`.  |
| npm | Menyediakan `npm audit`. |
| HTTPS | Mengenkripsi komunikasi aplikasi. |

# Reference
W3Schools. (n.d.). *Node.js Security*. https://www.w3schools.com/nodejs/nodejs_security.asp
