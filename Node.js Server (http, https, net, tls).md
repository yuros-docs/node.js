---
date: 2026-12-28T02:11:00+07:00
title: "Node.js Server"
group: Node.js
sorts: 122
terms: "programing"
owner: Aulia Destyanazta Khairunnisa
description: "Server (http, https, net, tls), Agent (http, https), dan Request (http) di Node.js"
---

# Server

## General

Server adalah program yang menunggu permintaan lalu menjawabnya. Di Node.js ada empat jenis server, dari modul `http`, `https`, `net`, dan `tls`.

## Attribute

### Method (dipakai semua jenis server)

| Nama | Pengertian |
|---|---|
| `listen()` | Menyalakan server di port tertentu |
| `close()` | Berhenti menerima koneksi baru |
| `address()` | Memberi tahu alamat dan port server |
| `getConnections()` | Menghitung koneksi yang sedang tersambung |

### Event

| Nama | Pengertian |
|---|---|
| `listening` | Server sudah siap |
| `connection` | Ada koneksi baru |
| `error` | Terjadi kesalahan |
| `close` | Server ditutup |

### Jenis server

| Nama | Pengertian |
|---|---|
| `http.Server` | Server web biasa |
| `https.Server` | Server web dengan enkripsi |
| `net.Server` | Server TCP |
| `tls.Server` | Server TCP dengan enkripsi |

## Example

### Code Snippet 1: http.Server

```javascript
const http = require('http');

const server = http.createServer((req, res) => {
  res.end('Halo dari HTTP');
});

server.listen(8080, () => console.log('Server jalan di port 8080'));
```

Hasil:

```text
Server jalan di port 8080
```

**Penjelasan**

Server ini menjawab setiap permintaan dengan teks `Halo dari HTTP`. `listen(8080)` artinya server menunggu di port 8080.

Buka `http://localhost:8080` di browser. Yang muncul: `Halo dari HTTP`.

### Code Snippet 2: https.Server

```javascript
const https = require('https');
const fs = require('fs');

const options = {
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem')
};

const server = https.createServer(options, (req, res) => {
  res.end('Halo dari HTTPS');
});

server.listen(3443, () => console.log('Server jalan di port 3443'));
```

Buat dulu kunci dan sertifikatnya di folder yang sama:

```bash
openssl req -x509 -newkey rsa:2048 -nodes -keyout key.pem -out cert.pem -days 365 -subj "/CN=localhost"
```

Hasil:

```text
Server jalan di port 3443
```

**Penjelasan**

Mirip HTTP, tapi datanya dienkripsi. Karena itu butuh file kunci (`key.pem`) dan sertifikat (`cert.pem`).

Buka `https://localhost:3443` di browser. Yang muncul: `Halo dari HTTPS`. Browser akan memberi peringatan karena sertifikatnya buatan sendiri.

### Code Snippet 3: net.Server

```javascript
const net = require('net');

const server = net.createServer((socket) => {
  socket.end('Halo dari TCP\n');
});

server.listen(8888, () => console.log('Server jalan di port 8888'));
```

Hasil:

```text
Server jalan di port 8888
```

**Penjelasan**

Ini server TCP, yaitu koneksi dasar tanpa aturan HTTP. Begitu ada yang tersambung, server mengirim pesan lalu menutup koneksinya.

Jalankan di terminal lain: `node -e "require('net').connect(8888).pipe(process.stdout)"`. Yang muncul: `Halo dari TCP`.

### Code Snippet 4: tls.Server

```javascript
const tls = require('tls');
const fs = require('fs');

const options = {
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem')
};

const server = tls.createServer(options, (socket) => {
  socket.end('Halo dari TLS\n');
});

server.listen(8443, () => console.log('Server jalan di port 8443'));
```

Hasil:

```text
Server jalan di port 8443
```

**Penjelasan**

TLS itu seperti TCP (`net`), tapi datanya dienkripsi. `rejectUnauthorized:false` hanya untuk latihan, karena sertifikatnya buatan sendiri.

Jalankan di terminal lain: `node -e "require('tls').connect({port:8443,rejectUnauthorized:false}).pipe(process.stdout)"`. Yang muncul: `Halo dari TLS`.

### Code Snippet 5: Mengecek dan menutup server

```javascript
const http = require('http');

const server = http.createServer();

server.listen(8080, () => {
  console.log(server.listening);
  server.close(() => console.log('Server ditutup'));
});
```

Hasil:

```text
true
Server ditutup
```

**Penjelasan**

`listening` bernilai `true` kalau server sedang menunggu koneksi. `close()` menghentikan server supaya tidak menerima koneksi baru.

## Security and Privacy

- Pakai `https` atau `tls` kalau datanya rahasia.
- Jangan bagikan file `key.pem`.
- Sertifikat buatan sendiri hanya untuk latihan.

## Technical Summary

- Server dibuat dengan `createServer()` dari masing-masing modul.
- Satu port hanya bisa dipakai satu server. Kalau sudah terpakai, muncul error `EADDRINUSE`.
- Tekan `Ctrl + C` untuk menghentikan server.

## Specifications

| Item | Keterangan |
|---|---|
| Bahasa | JavaScript (Node.js) |
| Cara menjalankan | `node nama_file.js` |

## Compatibility

| Modul | Protokol | Enkripsi |
|---|---|---|
| `http` | HTTP | Tidak |
| `https` | HTTP di atas TLS | Ya |
| `net` | TCP | Tidak |
| `tls` | TLS di atas TCP | Ya |

## Reference

- W3Schools. (n.d.). *Node.js Server reference*. https://www.w3schools.com/nodejs/ref_server.asp

---
