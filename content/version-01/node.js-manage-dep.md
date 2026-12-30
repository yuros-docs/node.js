---
date: 2026-12-28T11:26:00+07:00
title: Node.JS  Managing Depencies
group: Node.JS
sorts: 19
terms: "runtime"
owner: Raihan Ahmad Priyono
description: Panduan sederhana mengelola paket atau library eksternal (dependencies) di proyek Node.js menggunakan npm
---

## General
Manajemen Depencies dalah proses melacakan, menginstal, memperbarui, dan menghapus paket eksternal yang menjadi dasar aplikasi
Ini membantu memastikan aplikasi Anda tetap stabil, aman, dan dapat dipelihara seiring waktu

## Attribute
dependencies : Daftar paket yang wajib ada agar aplikasi bisa berjalan saat sudah *live* (produksi)

devDependencies : Daftar paket yang hanya dipakai saat tahap pengembangan atau *testing* saja (tidak ikut dipasang di server produksi)

package-lock.json : File otomatis yang mencatat versi persis dari setiap paket beserta sub-paketnya agar hasil instalasi di komputer lain sama persis

tanda Versi (`^`, `~`, tanpa simbol) : Penanda batas pembaruan versi otomatis, misalnya `^` membolehkan pembaruan fitur minor, `~` hanya pembaruan perbaikan *bug* (*patch*), dan tanpa simbol mengunci versi tertentu

## Example
 
###  code snipet 1
Memasang paket baru untuk kebutuhan produksi (otomatis masuk ke `dependencies`)
```
bash
npm install express
```
###  code snipet 2
Memasang paket khusus untuk tahap pengembangan (otomatis masuk ke devDependencies)
```
npm install --save-dev nodemon
```
###  code snipet 3
Memasang versi tertentu dari sebuah paket
```
npm install lodash@4.17.21
```
###  code snipet 4
Memeriksa paket mana saja yang sudah usang dan memperbarui dependensi
```
npm outdated
npm update
```
###  code snipet 5
Menghapus paket yang sudah tidak dibutuhkan dari proyek dan package.json
```
npm uninstall express
```
## Security and Privacy
1. Celah Keamanan Paket: Dependensi yang jarang diperbarui bisa memiliki celah keamanan (vulnerability). Gunakan perintah npm audit secara berkala untuk mendeteksi masalah keamanan pada paket yang terpasang

2. Risiko Typosquatting: Selalu periksa kembali ejaan nama paket sebelum menjalankan npm install. Salah ketik bisa membuatmu tidak sengaja memasang paket berbahaya dari pihak yang tidak bertanggung jawab

3. Kunci Versi di Produksi: Simpan file package-lock.json di version control (seperti Git) agar semua anggota tim dan server produksi menggunakan versi kode yang sama dan terverifikasi

## Technical Summary
Pengelolaan dependensi bekerja dengan menghubungkan catatan di package.json ke registri paket (seperti npmjs.com), lalu mengunduh file kode paket ke dalam folder lokal node_modules

Untuk proses otomatis seperti CI/CD atau deployment di server, perintah npm ci (clean install) lebih disarankan daripada npm install karena langsung mengikuti versi persis di package-lock.json secara lebih cepat dan konsisten

## Spesifications
File Konfigurasi Utama: package.json

File Pengunci Versi: package-lock.json (untuk npm), yarn.lock (untuk Yarn), atau pnpm-lock.yaml (untuk pnpm)

Direktori Penyimpanan Lokal: node_modules/

## Compability
| Teknologi | Status Kompabilitas | Keterangan |
| --- | --- | --- |
| npm | didukung penuh| Package manager standar Node.js; membaca package.json dan membuat package-lock.json |
| Yarn | didukung penuh | Alternatif npm yang kompatibel dengan package.json; menggunakan yarn.lock |
| pnpm | didukung penuh | Alternatif hemat ruang penyimpanan yang kompatibel dengan package.json; menggunakan pnpm-lock.yaml |
| Git |didukung penuh| package.json dan lock file wajib di-commit, sedangkan folder node_modules biasanya dimasukkan ke .gitignore |
| CI/CD Pipelines | didukung penuh| Mendukung instalasi ulang yang konsisten dengan npm ci menggunakan package-lock.json |

## Reference
W3Schools. (n.d.). Node.js npm dependencies. Diakses pada 28 Desember 2026, dari https://www.w3schools.com/nodejs/nodejs_dependencies.asp
