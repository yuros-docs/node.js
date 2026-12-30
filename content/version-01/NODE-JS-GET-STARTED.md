---
date: 2026-12-24T09:00:00+07:00
title: "Node.js GET STARTED"
group: "Node.js Programming"
sorts: 3
terms: "programming"
owner: "Ideta Aicida Nurhaliza"
description: "Panduan langkah awal mengunduh dan menginstal Node.js LTS, verifikasi PATH, menjalankan skrip, serta membuat server HTTP sederhana."
---

## General
Untuk memulai Node.js, unduh dan pasang *installer* resmi dari `nodejs.org` (disarankan memilih versi **LTS**). Setelah instalasi, verifikasi keberhasilan pemasangan melalui terminal dengan `node --version` dan `npm --version`. Jika perintah tidak dikenali, buka ulang terminal atau pastikan jalur instalasi sudah masuk ke `PATH` sistem.

Setelah siap, Anda dapat menjalankan berkas JavaScript lokal maupun membuat server HTTP dasar menggunakan modul bawaan `http`.

## Attribute
- **Sumber Resmi:** `nodejs.org` (versi LTS direkomendasikan)
- **Perintah Verifikasi:** `node --version`, `npm --version`
- **Modul Bawaan Contoh:** `http` (`require('http')`)
- **Port Contoh:** `8080` dan `3000`

## Example

### code snippet 1
Memeriksa versi Node.js yang terinstal.

```
node --version
```

### code snippet 2
Memeriksa versi Node Package Manager.

```
npm --version
```

### code snippet 3
Menjalankan file app.js menggunakan Node.js.
```
node app.js
```

### code snippet 4
Membuat server HTTP sederhana pada port 8080.

```
const http = require('http');

const server = http.createServer((req, res) => {
  res.end('Hello World!');
});

server.listen(8080);
```

### code snippet 5
Membuat server yang menampilkan pesan ketika diakses melalui browser pada port 3000.

```
const http = require('http');

http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/plain'
  });

  res.end('Selamat Datang di Website Saya');
}).listen(3000);
```

## Security and Privacy
- Unduh installer Node.js hanya dari situs resmi (nodejs.org) atau package manager tepercaya.
- Saat mengekspos server HTTP ke jaringan publik, gunakan HTTPS/reverse proxy, atur timeout koneksi, dan hindari menjalankan server tanpa pembatasan akses.

## Technical Summary
http.createServer() mendaftarkan handler (req, res) yang dipanggil tiap permintaan masuk, menulis header status (res.writeHead) bila diperlukan, lalu menutup respons dengan res.end() pada port yang didengarkan oleh .listen().

## Specifications
|Aspek|Spesifikasi|
|---------|--------|
|Distribusi Disarankan|Node.js LTS|
|CLI Cek Versi|node --version, npm --version|
|API Server Dasar|http.createServer()|
|Header Respons Contoh|Content-Type: text/plain|

## Compatibility
|Lingkungan / Alat|Status|Catatan|
|---------|--------|--------|
|Windows / macOS / Linux|Didukung penuh|Memerlukan konfigurasi PATH yang tepat|
|Browser HTTP Client|Didukung penuh|Mengakses http://localhost:8080 atau :3000|
|Terminal / Command Prompt|Didukung penuh|Menjalankan perintah node dan npm|

## Reference
- OpenJS Foundation. (n.d.). Getting started guide. Node.js Documentation. https://nodejs.org/en/learn/getting-started/introduction-to-nodejs
- W3Schools. (2024). Node.js Get Started. Refsnes Data. https://www.w3schools.com/nodejs/nodejs_get_started.asp

