---
date: 2026-12-28T06:00:00+07:00
title: Node.JS  Package.json
group: Node.JS
sorts: 17
terms: "runtime"
owner: Raihan Ahmad Priyono
description: panduan sederhana mengenai fungsi, struktur, dan penggunaan file package.json
---

## General
package.json adalah file khusus berformat JSON yang berfungsi sebagai "kartu identitas" dan pusat pengaturan untuk sebuah proyek Node.js. Di dalam file ini tersimpan berbagai informasi penting mengenai aplikasi, seperti nama proyek, versi, deskripsi, file utama yang pertama kali dijalankan, daftar perintah (scripts), serta daftar paket atau library luar (dependencies) yang dibutuhkan agar aplikasi bisa berjalan.  File ini sangat penting ketika ingin mengelola, menjalankan, atau membagikan proyek Node.js kepada orang lain, terutama saat menggunakan npm (Node Package Manager). Untuk membuat file package.json secara otomatis, cukup menjalankan perintah npm init (interaktif) atau npm init -y (langsung menggunakan nilai bawaan/default) di dalam folder proyek

## Attribute
name : Nama proyek atau paket aplikasi Anda

version : Nomor versi aplikasi (biasanya mengikuti format Semantic Versioning, contoh: 1.0.0)

description : Penjelasan singkat mengenai fungsi atau tujuan proyek

main : Nama file utama yang menjadi titik awal (entry point) aplikasi, misalnya index.js

type : Menentukan sistem modul yang digunakan, yaitu "commonjs" atau "module" (ES Modules)

scripts : Kumpulan perintah pintasan yang bisa dijalankan lewat terminal dengan npm run <nama-script>

dependencies : Daftar paket/library yang wajib terpasang agar aplikasi bisa berjalan di lingkungan produksi (production)

devDependencies : Daftar paket yang hanya dibutuhkan saat masa pengembangan (development), misalnya alat testing atau auto-restart

engines : Menentukan versi minimal Node.js atau npm yang kompatibel dengan proyek

author dan license : Informasi pembuat proyek dan jenis lisensi penggunaannya (misal: MIT atau ISC)

## Example
 
###  code snipet 1
Membuat file package.json dasar yang berisi identitas aplikasi, file utama index.js, dan skrip start
```
{
  "name": "my-node-app",
  "version": "1.0.0",
  "description": "Aplikasi Node.js sederhana",
  "main": "index.js",
  "scripts": {
    "start": "node index.js"
  },
  "author": "Nama Anda",
  "license": "ISC"
}
```
###  code snipet 2
Perintah terminal untuk membuat package.json secara otomatis dan memasang paket (dependencies)

Membuat package.json secara cepat dengan nilai default
```
npm init -y
```
Memasang paket dan otomatis mencatatnya ke "dependencies"
```
npm install express
```
Memasang paket khusus pengembangan ke "devDependencies"
```
npm install --save-dev nodemon
```
###  code snipet 3
Contoh bagian dependencies dan devDependencies beserta arti tanda versi (^ dan ~)
```
{
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "~7.0.0",
    "lodash": "4.17.21"
  },
  "devDependencies": {
    "nodemon": "^2.0.22",
    "jest": "^29.5.0"
  }
}
```
###  code snipet 4
Menentukan syarat versi Node.js dan npm di bagian engines serta informasi repositori proyek
```
{
  "engines": {
    "node": ">=18.0.0",
    "npm": ">=9.0.0"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/username/repo.git"
  },
  "bugs": {
    "url": "https://github.com/username/repo/issues"
  }
}
```
###  code snipet 5
Mendefinisikan perintah pintasan di bagian scripts agar tidak perlu mengetik perintah panjang di terminal
```
{
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "test": "jest",
    "lint": "eslint ."
  }
}
```
## Security and Privacy
Pengelolaan package.json sangat berpengaruh terhadap keamanan (security) proyek, oleh karena itu ada beberapa hal yang harus diperhatikan

1. Risiko Aplikasi Berhenti Mendadak (Crash / DoS): Karena Dart menunda pemeriksaan pengisian nilai hingga saat program berjalan (runtime), kelalaian dalam mengisi variabel late akan menyebabkan LateInitializationError yang langsung menghentikan aplikasi pengguna

2. Pengganti yang Lebih Aman: Jika ada kemungkinan sebuah variabel memang belum memiliki nilai saat program berjalan, lebih aman menggunakan tipe nullable (misalnya String?) dibandingkan memaksakan penggunaan late.
Kerentanan dari Paket Luar (Supply Chain Risk): Setiap paket yang Anda tambahkan ke dependencies adalah kode buatan pihak lain. Jika paket tersebut usang atau memiliki celah keamanan, aplikasi Anda ikut berisiko disusupi
Jangan Simpan Data Rahasia: Jangan pernah menuliskan password, API key, atau token rahasia di dalam package.json, karena file ini biasanya diunggah ke repositori publik (seperti GitHub)

## Technical Summary
File package.json wajib ditulis menggunakan format JSON yang valid (tidak boleh ada komentar // atau koma berlebih di akhir baris)

Saat Anda menjalankan npm install, npm akan membaca package.json dan mengunduh semua paket yang diperlukan ke dalam folder node_modules

File pendamping bernama package-lock.json otomatis dibuat untuk mencatat versi tepat dari setiap paket beserta dependensi turunannya

## Spesifications
Format File: JSON

Encoding: UTF-8

Manajer Paket Terkait: npm

## Compability
| Teknologi | Status Kompabilitas | Keterangan |
| --- | --- | --- |
| npm | didukung penuh| Manajer paket bawaan Node.js yang menggunakan package.json sebagai konfigurasi utama |
| Yarn | didukung penuh | Alternatif manajer paket yang sepenuhnya kompatibel membaca dan mengelola package.jsonr |
| pnpm | didukung penuh | Manajer paket hemat ruang penyimpanan yang tetap menggunakan struktur standar package.json |
| Bun / Deno |didukung penuh| Runtime JavaScript modern yang mendukung resolusi dependensi dari package.json |

## Reference
W3Schools. (n.d.). Node.js package.json. Diakses pada 28 Desember 2026, dari https://www.w3schools.com/nodejs/nodejs_package_json.asp
