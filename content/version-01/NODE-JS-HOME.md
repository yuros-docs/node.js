---
date: 2026-12-24T09:00:00+07:00
title: "Node.js HOME"
group: "Node.js Programming"
sorts: 1
terms: "programming"
owner: "Ideta Aicida Nurhaliza"
description: "Dokumentasi pengenalan dasar Node.js, arsitektur event-driven non-blocking, modul bawaan, NPM, serta contoh kode awal."
---

## General
Node.js menggunakan model yang didorong oleh peristiwa (*event-driven*) dan tidak memblokir (*non-blocking*), sehingga mampu menangani banyak koneksi sekaligus tanpa menunggu satu tugas selesai sebelum memulai tugas lain. Karakteristik ini membuatnya cocok untuk aplikasi *real-time*, situs web dengan trafik tinggi, API REST, alat baris perintah, operasi file dan basis data, serta IoT.

Untuk menjalankan kode, simpan berkas JavaScript (misalnya `app.js`) lalu jalankan melalui terminal atau Command Prompt menggunakan perintah `node app.js`. Node.js juga menyediakan modul bawaan (diimpor dengan `require()`) serta **NPM** (*Node Package Manager*) untuk mengelola paket pihak ketiga.

## Attribute
- **Model Eksekusi:** *Event-driven*, *non-blocking I/O*
- **Ekstensi File:** `.js`
- **Impor Modul Bawaan:** `require()` (misalnya `fs`, `http`, `path`, `os`)
- **Manajer Paket:** NPM (*Node Package Manager*)
- **Perintah Menjalankan File:** `node app.js`

## Example

### code snippet 1
Menampilkan tulisan Hello World pada terminal.
```
console.log("Hello World");
```

### code snippet 2 
​Menampilkan informasi nama menggunakan console.log.

```
console.log("Nama saya Aicida");
```

### code snippet 3 
​Menghitung hasil penjumlahan dua angka.

```
let angka1 = 10;
let angka2 = 5;

console.log(angka1 + angka2);
```

### code snippet 4
Menyimpan informasi jurusan dalam variabel.

```
let jurusan = "Ilmu Perpustakaan";

console.log(jurusan);

```

### code snippet 5
Menampilkan beberapa informasi secara berurutan.

```
console.log("Universitas Islam Negeri Jakarta");
console.log("Fakultas Adab dan Humaniora");
console.log("Kelas 3C");
```

## Security and Privacy
- Verifikasi reputasi dan integritas paket pihak ketiga dari NPM sebelum dipasang ke proyek, serta hindari menyimpan rahasia (API key, kredensial basis data) secara hardcode di dalam berkas .js.
- Batasi akses modul sistem (fs, child_process) hanya pada direktori dan proses yang memang dibutuhkan aplikasi.

## Technical Summary
Event loop Node.js mendelegasikan operasi I/O ke lapisan sistem/libuv dan memproses callback atau Promise saat selesai, sehingga thread utama tidak terhenti menunggu respons disk atau jaringan.

## Specifications
|Aspek|Spesifikasi|
|----------|---------|
|Runtime|Node.js|
|Bahasa|JavaScript|
|Ekstensi File|.js|
|Package Manager|NPM|
|Output Standar|console.log()|

## Compatibility
|Lingkungan / Teknologi|Status|Catatan|
|----------|---------|--------|
|Windows / macOS / Linux|Didukung penuh|Dapat dijalankan via CLI/terminal|
|Basis Data (SQL & NoSQL)|Didukung|Melalui driver / ORM ekosistem Node.js|
|Perangkat IoT|Didukung|Tergantung arsitektur build runtime|

## Reference
- OpenJS Foundation. (n.d.). About Node.js. Node.js Documentation. https://nodejs.org/en/about
- W3Schools. (2024). Node.js Tutorial. Refsnes Data. https://www.w3schools.com/nodejs/
