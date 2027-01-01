---
date: 2026-12-29T09:00:00+07:00
title: "Node.js HTTP/2 Module"
group: "Node.js"
sorts: 95
terms: "runtime"
owner: Dimas Adikara Syamsuddin
description: "Penjelasan dan contoh dari Node.js HTTP/2 Module."
---

## General

**Modul HTTP/2 di Node.js** (`node:http2`) adalah modul inti bawaan yang menyediakan implementasi protokol jaringan **HTTP/2**. Protokol ini merupakan pembaruan besar dari HTTP/1.1 yang dirancang khusus untuk meningkatkan kecepatan muat halaman web dan efisiensi komunikasi antara klien dan server.

Melalui modul ini, aplikasi Node.js dapat mengirimkan banyak permintaan (*request*) dan respons (*response*) secara bersamaan di dalam satu koneksi TCP tunggal tanpa saling menunggu. Node.js menyediakan dua cara penggunaan modul ini: **Core API** (untuk kontrol penuh fitur tingkat rendah seperti *streams* dan *server push*) serta **Compatibility API** (yang mirip dengan modul `http`/`https` lama agar mudah dimigrasi).

## Attribute

Beberapa fitur dan keunggulan utama yang ditawarkan oleh protokol HTTP/2 pada Node.js meliputi:

* **Protokol Biner (*Binary Protocol*):** Berbeda dengan HTTP/1.1 yang berbasis teks biasa, HTTP/2 mengirimkan data dalam format biner. Hal ini membuat proses *parsing* lebih cepat, ringkas, dan minim kesalahan.
* **Multiplexing:** Memungkinkan banyak permintaan dan respons dikirim secara paralel melalui satu koneksi TCP tunggal, sehingga menghilangkan hambatan antrean (*head-of-line blocking*) di lapisan HTTP.
* **Kompresi Header (*Header Compression*):** Menggunakan algoritma **HPACK** untuk memadatkan ukuran *header* HTTP yang sering berulang, sehingga menghemat *bandwidth* jaringan.
* **Server Push:** Memungkinkan server mengirimkan aset pendukung (seperti berkas CSS atau JavaScript) secara proaktif ke klien sebelum klien memintanya secara eksplisit.
* **Prioritas Aliran (*Stream Prioritization*):** Klien dapat memberi tahu server sumber daya mana yang lebih penting agar dikirim terlebih dahulu.

## Example

Berikut adalah lima contoh implementasi modul `http2` di Node.js yang sederhana dengan skenario yang berbeda-beda.

### code snipet 1

**Membuat Server HTTP/2 Sederhana (Tanpa Enkripsi / Cleartext `h2c`)**

```javascript
const http2 = require('http2');

const server = http2.createServer();

server.on('stream', (stream, headers) => {
  stream.respond({
    'content-type': 'text/plain; charset=utf-8',
    ':status': 200
  });
  stream.end('Halo dari Server HTTP/2 Node.js!');
});

server.listen(8080, () => {
  console.log('Server HTTP/2 berjalan di port 8080');
});
```

### code snipet 2

**Membuat Server HTTP/2 Aman dengan SSL/TLS (`createSecureServer`)**

```javascript
const http2 = require('http2');
const fs = require('fs');

const options = {
  key: fs.readFileSync('private-key.pem'),
  cert: fs.readFileSync('certificate.pem')
};

const server = http2.createSecureServer(options);

server.on('stream', (stream) => {
  stream.respond({ ':status': 200, 'content-type': 'text/html' });
  stream.end('<h1>Koneksi Aman HTTP/2 Aktif</h1>');
});

server.listen(8443, () => {
  console.log('Secure HTTP/2 server berjalan di port 8443');
});
```

### code snipet 3

**Membuat Klien HTTP/2 Sederhana untuk Mengambil Data**

```javascript
const http2 = require('http2');

const client = http2.connect('http://localhost:8080');
const req = client.request({ ':path': '/' });

req.setEncoding('utf8');
let data = '';

req.on('data', (chunk) => {
  data += chunk;
});

req.on('end', () => {
  console.log('Respons dari server:', data);
  client.close();
});

req.end();
```

### code snipet 4

**Menggunakan *Compatibility API* (Mirip Modul `http` Klasik)**

```javascript
const http2 = require('http2');

const server = http2.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ pesan: 'Menggunakan Compatibility API HTTP/2' }));
});

server.listen(8081, () => {
  console.log('Server Compatibility API berjalan di port 8081');
});
```

### code snipet 5

**Membaca Pseudo-Headers Permintaan di Server HTTP/2**

```javascript
const http2 = require('http2');

const server = http2.createServer();

server.on('stream', (stream, headers) => {
  const metode = headers[':method'];
  const jalur = headers[':path'];

  stream.respond({ ':status': 200, 'content-type': 'text/plain' });
  stream.end(`Anda mengakses jalur ${jalur} dengan metode ${metode}`);
});

server.listen(8082, () => {
  console.log('Server berjalan di port 8082');
});
```

## Security and Privacy

Keamanan merupakan bagian yang sangat erat dalam penerapan HTTP/2 di dunia nyata:

* **Wajib TLS/HTTPS di Browser:** Meskipun spesifikasi HTTP/2 mendukung koneksi tanpa enkripsi (`h2c`), hampir seluruh browser web modern mewajibkan penggunaan enkripsi **TLS/HTTPS** (`h2`) agar koneksi HTTP/2 dapat digunakan. Hal ini menjamin privasi dan integritas data selama transmisi.
* **Perlindungan Terhadap Serangan *Stream Flood*:** Karena satu koneksi dapat membuka banyak *stream* sekaligus, Node.js menyediakan opsi pengaturan seperti `maxConcurrentStreams` dan `maxSessionMemory` untuk mencegah serangan *Denial of Service* (DoS) yang membanjiri memori server.
* **Negosiasi Protokol ALPN:** Menggunakan ekstensi TLS **ALPN (*Application-Layer Protocol Negotiation*)** agar klien dan server dapat menyepakati penggunaan HTTP/2 secara aman tanpa menambah waktu *handshake*.

## Technical Summary

Secara teknis, modul `http2` di Node.js dibangun di atas pustaka C **nghttp2** untuk menangani pembingkaian (*framing*) biner dan kompresi HPACK secara efisien:

1. **Arsitektur Berbasis *Stream*:** Setiap pertukaran permintaan dan respons direpresentasikan sebagai objek `Http2Stream` (turunan *Duplex Stream*) yang berjalan di atas satu `Http2Session`.
2. **Pseudo-Headers:** HTTP/2 menggantikan baris permintaan klasik dengan *pseudo-headers* berawalan titik dua, seperti `:method`, `:path`, `:scheme`, `:authority`, dan `:status`.
3. **Fallback ke HTTP/1.1:** Melalui opsi `allowHTTP1: true` pada `createSecureServer`, server Node.js dapat secara otomatis melayani klien lama yang belum mendukung HTTP/2.

## Spesifications

* **Kategori Teknologi:** Protokol Jaringan Aplikasi Web & Modul Inti Node.js (`node:http2`).
* **Standar Protokol:** RFC 7540 / RFC 9113 (HTTP/2) dan RFC 7541 (HPACK Header Compression).
* **Pengenal Protokol:** `h2` (HTTP/2 melalui TLS) dan `h2c` (HTTP/2 melalui TCP tanpa enkripsi).
* **Dukungan Node.js:** Stabil dan tersedia secara bawaan sejak **Node.js v10.10.0** (eksperimental sejak v8.4.0).

## Compability

Tabel berikut merangkum perbandingan antara **HTTP/1.1** dan **HTTP/2** serta dukungannya pada ekosistem Node.js:

| Aspek | HTTP/1.1 (`node:http`) | HTTP/2 (`node:http2`) | Keterangan |
| :--- | :--- | :--- | :--- |
| **Format Transfer** | Berbasis Teks (*Plain Text*) | Berbasis Biner (*Binary*) | Format biner jauh lebih cepat diproses oleh mesin. |
| **Koneksi & Paralelisme** | 1 permintaan per koneksi (antre) | *Multiplexing* (banyak *stream* dalam 1 koneksi) | Mengurangi latensi secara signifikan. |
| **Kompresi Header** | Tidak ada (teks mentah berulang) | Ya (HPACK) | Menghemat penggunaan *bandwidth*. |
| **Server Push** | Tidak didukung | Didukung | Server dapat mengirim aset sebelum diminta klien. |
| **Dukungan Browser Modern** | Penuh | Penuh (wajib HTTPS/TLS) | Didukung oleh Chrome, Firefox, Safari, dan Edge. |

## Reference

- W3Schools. (2026). *Node.js HTTP/2 Module*. W3Schools Online Web Tutorials. https://www.w3schools.com/nodejs/nodejs_http2.asp
