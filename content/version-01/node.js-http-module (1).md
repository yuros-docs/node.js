---
date: 2026-12-27T09:00:00+07:00
title: "Node.js HTTP Module"
group: "Node.js"
sorts: 21
terms: "runtime environment"
owner: Wafa Azizah
description: "Penjelasan modul http dan contoh penerapannya di Node.js"
---

## General

Modul `http` adalah modul bawaan Node.js untuk membuat server dan permintaan HTTP.

## Attribute

- `http.createServer()` membuat server, dan `listen()` menjalankannya pada port tertentu.
- `res.writeHead()` mengatur kode status dan header HTTP pada respons.
- `res.write()` menulis potongan data ke badan respons.
- `res.end()` mengakhiri proses respons dan mengirimkannya ke klien.
- `req.url` membaca path URL yang diminta oleh klien.

## Example

Contoh dengan tema perpustakaan.

### code snipet 1

Server HTTP sederhana. Buka `http://localhost:8080` di browser.

```javascript
const http = require('http');

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Selamat datang di perpustakaan');
}).listen(8080);
```

### code snipet 2

Mengirim respons berupa HTML.

```javascript
const http = require('http');

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.write('<h1>Perpustakaan Digital</h1>');
  res.end('<p>Daftar buku tersedia di sini.</p>');
}).listen(8080);
```

### code snipet 3

Mengatur routing sederhana berdasarkan `req.url`.

```javascript
const http = require('http');

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  if (req.url === '/buku') {
    res.end('Daftar Buku: Laskar Pelangi, Bumi Manusia');
  } else {
    res.end('Halaman Utama Perpustakaan');
  }
}).listen(8080);
```

### code snipet 4

Mengirim data dalam format JSON.

```javascript
const http = require('http');

http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  const buku = { judul: 'Laskar Pelangi', penulis: 'Andrea Hirata' };
  res.end(JSON.stringify(buku));
}).listen(8080);
```

### code snipet 5

Menangani halaman yang tidak ditemukan dengan status 404.

```javascript
const http = require('http');

http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Beranda Perpustakaan');
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Halaman tidak ditemukan');
  }
}).listen(8080);
```

## Security and Privacy

HTTP tidak mengenkripsi data yang dikirimkan. Jangan gunakan HTTP biasa untuk mengirim informasi sensitif seperti kata sandi atau data pribadi pengguna.

## Technical Summary

Contoh di atas memakai cara callback yang asinkron saat menerima permintaan (`req`) dan mengirim respons (`res`).

## Spesifications

`http` adalah modul inti Node.js, sehingga tidak perlu dipasang. Contoh memakai CommonJS dengan `require()`.

## Compability

| Teknologi | Kesesuaian |
|---|---|
| Node.js | Didukung langsung |
| Browser | Dapat mengakses server HTTP |
| Express | Framework yang berjalan di atas modul HTTP |

## Reference

- W3Schools. (n.d.-b). *Node.js HTTP module*. https://www.w3schools.com/nodeJs/nodejs_http.asp
