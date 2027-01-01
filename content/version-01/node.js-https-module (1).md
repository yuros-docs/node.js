---
date: 2026-12-27T09:00:00+07:00
title: "Node.js HTTPS Module"
group: "Node.js"
sorts: 22
terms: "runtime environment"
owner: Wafa Azizah
description: "Penjelasan modul https dan contoh penerapannya di Node.js"
---

## General

Modul `https` adalah versi amannya, yaitu HTTP di atas TLS/SSL, sehingga komunikasi antara klien dan server terenkripsi.

## Attribute

- `https.createServer()` membuat server aman dan memerlukan kunci privat serta sertifikat.
- `https.get()` mengirim permintaan GET lewat HTTPS.
- `https.request()` mengirim permintaan HTTP aman dengan opsi yang lebih lengkap (seperti POST).

## Example

Contoh dengan tema perpustakaan dan permintaan aman.

### code snipet 1

Mengirim permintaan lewat HTTPS dan menampilkan kode statusnya.

```javascript
const https = require('https');

https.get('https://www.w3schools.com', (res) => {
  console.log(res.statusCode);
  res.resume();
});
```

### code snipet 2

Membuat server HTTPS sederhana (memerlukan file `key.pem` dan `cert.pem`).

```javascript
const https = require('https');
const fs = require('fs');

const options = {
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem')
};

https.createServer(options, (req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Selamat datang di perpustakaan aman (HTTPS)');
}).listen(8443);
```

### code snipet 3

Membaca header dari respons HTTPS.

```javascript
const https = require('https');

https.get('https://www.w3schools.com', (res) => {
  console.log('Content-Type:', res.headers['content-type']);
  res.resume();
});
```

### code snipet 4

Menangani error saat permintaan HTTPS gagal.

```javascript
const https = require('https');

https.get('https://alamat-perpustakaan-tidak-valid.contoh', (res) => {
  console.log(res.statusCode);
  res.resume();
}).on('error', (err) => {
  console.error('Terjadi error:', err.message);
});
```

### code snipet 5

Menerima dan menggabungkan potongan data (chunks) dari respons HTTPS.

```javascript
const https = require('https');

https.get('https://www.w3schools.com', (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    console.log('Total panjang karakter:', data.length);
  });
});
```

## Security and Privacy

Gunakan HTTPS untuk mengirim data pribadi agar terenkripsi. Simpan kunci privat (`key.pem`) dengan aman dan jangan pernah mengunggahnya ke repositori publik.

## Technical Summary

Contoh di atas memakai cara callback dan event emitter (`data`, `end`, `error`) yang asinkron, sehingga program tidak berhenti menunggu operasi selesai.

## Spesifications

`https` adalah modul inti Node.js, sehingga tidak perlu dipasang. Contoh memakai CommonJS dengan `require()`.

## Compability

| Teknologi | Kesesuaian |
|---|---|
| Node.js | Didukung langsung |
| Browser | Dapat mengakses server HTTPS |

## Reference

- W3Schools. (n.d.-c). *Node.js HTTPS module*. https://www.w3schools.com/nodejs/ref_https.asp
