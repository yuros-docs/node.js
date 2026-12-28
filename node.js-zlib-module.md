---
date: 2026-12-24T09:00:00+07:00
title: Node.js Zlib Module
group: Node.js
sorts: 4
terms: programming
owner: Selly Chandra Kirana
description: Dokumentasi dan 5 contoh penggunaan modul bawaan zlib di Node.js untuk kompresi dan dekompresi data.
---

## General

Modul `zlib` (`node:zlib`) adalah modul bawaan Node.js yang digunakan untuk mengompresi dan mendekompresi data atau file. Modul ini mendukung algoritma kompresi seperti **Gzip**, **Deflate/Inflate**, dan **Brotli** (serta **Zstd** di versi Node.js terbaru). Karena dibangun di atas Streams API, `zlib` cocok untuk memproses file besar secara bertahap tanpa membebani memori, selain tetap menyediakan fungsi sekali jalan (*convenience methods*) untuk data berbentuk string atau buffer.

Untuk menggunakannya, cukup impor modul tanpa instalasi paket tambahan:

```js
const zlib = require('node:zlib');
// atau dengan ES Modules:
// import zlib from 'node:zlib';
```

## Attribute

Beberapa method dan properti yang sering dipakai di modul `zlib`:

* **Stream Classes:** `createGzip()`, `createGunzip()`, `createDeflate()`, `createInflate()`, `createDeflateRaw()`, `createInflateRaw()`, `createUnzip()`, `createBrotliCompress()`, dan `createBrotliDecompress()`.
* **Convenience Methods (Async & Sync):** `gzip()` / `gzipSync()`, `gunzip()` / `gunzipSync()`, `deflate()` / `deflateSync()`, `inflate()` / `inflateSync()`, `brotliCompress()` / `brotliCompressSync()`, `brotliDecompress()` / `brotliDecompressSync()`, dan `unzip()`.
* **Opsi Konfigurasi:** `level` (tingkat kompresi), `chunkSize`, `windowBits`, `memLevel`, `strategy`, `flush`, `finishFlush`, dan `dictionary`.
* **Properti & Method Stream:** `bytesRead`, `bytesWritten`, `close([callback])`, `flush([kind, ]callback)`, `params(level, strategy, callback)`, dan `reset()`.
* **Konstanta Tingkat Kompresi (`zlib.constants`):** `Z_NO_COMPRESSION`, `Z_BEST_SPEED`, `Z_BEST_COMPRESSION`, dan `Z_DEFAULT_COMPRESSION`.

## Example

### code snipet 1 — Kompresi File dengan Gzip Stream

```js
const fs = require('node:fs');
const zlib = require('node:zlib');

const input = fs.createReadStream('data.txt');
const output = fs.createWriteStream('data.txt.gz');

input.pipe(zlib.createGzip()).pipe(output);

output.on('finish', () => {
  console.log('File berhasil dikompresi ke data.txt.gz');
});
```

### code snipet 2 — Dekompresi File Gzip

```js
const fs = require('node:fs');
const zlib = require('node:zlib');

const input = fs.createReadStream('data.txt.gz');
const output = fs.createWriteStream('data-extracted.txt');

input.pipe(zlib.createGunzip()).pipe(output);

output.on('finish', () => {
  console.log('File berhasil diekstrak ke data-extracted.txt');
});
```

### code snipet 3 — Kompresi dan Dekompresi String dengan Deflate / Inflate

```js
const zlib = require('node:zlib');

const text = 'Belajar kompresi data menggunakan Node.js zlib module.';

zlib.deflate(text, (err, compressed) => {
  if (err) return console.error(err);
  console.log('Hasil Base64:', compressed.toString('base64'));

  zlib.inflate(compressed, (err, decompressed) => {
    if (err) return console.error(err);
    console.log('Hasil Dekompresi:', decompressed.toString());
  });
});
```

### code snipet 4 — Kompresi Brotli (Sinkron)

```js
const zlib = require('node:zlib');

const input = 'Contoh teks untuk dikompresi dengan algoritma Brotli.';
const compressed = zlib.brotliCompressSync(input);
const decompressed = zlib.brotliDecompressSync(compressed);

console.log('Ukuran asli (bytes):', Buffer.byteLength(input));
console.log('Ukuran terkompresi (bytes):', compressed.length);
console.log('Teks kembali:', decompressed.toString());
```

### code snipet 5 — Kompresi Respons HTTP Server dengan Gzip

```js
const http = require('node:http');
const fs = require('node:fs');
const zlib = require('node:zlib');

http.createServer((req, res) => {
  const fileStream = fs.createReadStream('index.html');
  const acceptEncoding = req.headers['accept-encoding'] || '';

  if (acceptEncoding.includes('gzip')) {
    res.writeHead(200, { 'Content-Encoding': 'gzip', 'Content-Type': 'text/html' });
    fileStream.pipe(zlib.createGzip()).pipe(res);
  } else {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    fileStream.pipe(res);
  }
}).listen(3000, () => {
  console.log('Server berjalan di http://localhost:3000');
});
```

## Security and Privacy

* **Zip/Gzip Bomb:** Saat mendekompresi data dari pengguna luar, file kecil bisa mengembang sangat besar dan menghabiskan memori server. Batasi ukuran output atau gunakan streaming dengan batas byte yang jelas.
* **Serangan pada Kompresi HTTP (BREACH/CRIME):** Hindari menggabungkan data rahasia (seperti token CSRF atau session) dan input pengguna bebas dalam satu respons HTTP yang dikompresi bersamaan.
* **Penanganan Error:** Selalu tangani error pada callback atau stream (misalnya dengan event `'error'` atau `stream.pipeline`) supaya aplikasi tidak crash saat menerima data rusak atau tidak valid.

## Technical Summary

Modul `zlib` berjalan di atas library C zlib dengan dukungan arsitektur stream Node.js (Transform Stream). Performa dan ukuran hasil kompresi dipengaruhi oleh pengaturan `level` serta penggunaan memori (`windowBits` dan `memLevel`). Semakin tinggi `level`, semakin kecil ukuran data, tetapi waktu proses CPU lebih lama. Pemanggilan `flush()` memaksa output segera dikirim, meski dapat sedikit menurunkan rasio kompresi.

## Spesifications

* **Nama Modul:** `node:zlib` (Core Module Node.js)
* **Tipe API:** Asynchronous callback, Synchronous (`*Sync`), dan Transform Stream
* **Algoritma Utama:** Gzip, Deflate/Inflate, DeflateRaw/InflateRaw, Brotli, dan Zstd
* **Ketergantungan Eksternal:** Tidak ada (sudah termasuk dalam runtime Node.js)
* **Ukuran Chunk Default:** 16 KB (`16 * 1024` bytes)

## Compability

| Fitur / Algoritma | Dukungan Runtime | Keterangan |
| --- | --- | --- |
| Gzip / Gunzip | Node.js Core (semua versi modern) | Didukung luas oleh browser dan HTTP server |
| Deflate / Inflate | Node.js Core (semua versi modern) | Kompresi ringan dengan header zlib |
| Brotli | Node.js Core (versi 10.16+ / 11.7+) | Rasio kompresi tinggi untuk teks dan web |
| Zstd | Node.js versi terbaru | Algoritma kompresi cepat modern |
| CommonJS & ESM | Node.js Core | Bisa memakai `require('node:zlib')` atau `import` |

## Reference

* Node.js Documentation. (2026). *Zlib | Node.js documentation*.  https://nodejs.org/api/zlib.html
* W3Schools. (n.d.). *Node.js Zlib Module*.  https://www.w3schools.com/nodejs/nodejs_zlib.asp
