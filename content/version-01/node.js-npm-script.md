---
date: 2026-12-28T10:22:00+07:00
title: Node.JS  NPM Script
group: Node.JS
sorts: 18
terms: "runtime"
owner: Raihan Ahmad Priyono
description: panduan sederhana mengenai cara membuat dan menjalankan perintah pintasan otomatis menggunakan npm scripts di dalam file package.json
---

## General
npm Scripts adalah daftar perintah pintasan (otomatis) yang disimpan di bagian "scripts" di dalam file package.json

## Attribute
"scripts" : Bagian di dalam package.json tempat menyimpan pasangan nama skrip dan perintah terminalnya

npm start / npm test : Perintah bawaan npm yang bisa dijalankan langsung tanpa perlu menulis kata run

npm run <name> : Perintah untuk menjalankan skrip kustom buatan sendiri yang ada di dalam package.json

pre dan post Hooks : Skrip yang otomatis berjalan sebelum (pre) atau sesudah (post) skrip utama dipanggil (contoh: prebuild, postbuild)

-- (Double Dash) : Tanda pemisah untuk meneruskan argumen tambahan dari terminal ke dalam skrip yang sedang dijalankan

&& : Operator untuk menjalankan beberapa perintah secara berurutan (perintah kedua jalan hanya jika yang pertama berhasil)

## Example
 
###  code snipet 1
Mendefinisikan skrip dasar untuk menjalankan server (start), mode pengembangan (dev), testing (test), dan build di dalam package.json
```
{
  "name": "my-app",
  "version": "1.0.0",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "test": "jest",
    "build": "webpack"
  }
}
```
###  code snipet 2
Cara menjalankan skrip bawaan dan skrip kustom melalui terminal

### Menjalankan skrip bawaan (tanpa kata 'run')
```
npm start
npm test
```
### Menjalankan skrip kustom (wajib pakai 'run')
```
npm run dev
npm run build
```
###  code snipet 3
Menggunakan lifecycle hooks (pre dan post) agar perintah tertentu otomatis berjalan sebelum dan sesudah skrip utama (build)
```
{
  "scripts": {
    "prebuild": "npm run clean",
    "build": "tsc",
    "postbuild": "echo Build selesai!",
    "clean": "rm -rf dist"
  }
}
```
###  code snipet 4
Menggabungkan beberapa perintah sekaligus dalam satu skrip menggunakan operator && (berjalan berurutan)
```
{
  "scripts": {
    "lint": "eslint .",
    "test": "jest",
    "check": "npm run lint && npm test"
  }
}
```
###  code snipet 5
Meneruskan argumen tambahan ke dalam skrip menggunakan tanda -- (double dash) dari terminal
```
{
  "scripts": {
    "test": "jest"
  }
}
```
Menjalankan jest dengan tambahan flag --watch
npm test -- --watch

## Security and Privacy
Penggunaan npm scripts tetap memerlukan kewaspadaan terkait keamanan maka dari itu ada beberapa hal yang harus diperhatikan

1. Hati-hati dengan Skrip Otomatis dari Paket Luar: Beberapa paket npm yang diinstal dapat menjalankan skrip preinstall atau postinstall secara otomatis di komputer Anda. Paket berbahaya bisa memanfaatkan celah ini untuk menjalankan perintah tersembunyi

2. Jangan Tulis Data Rahasia di package.json: Hindari menaruh API key, password, atau token langsung di dalam perintah skrip (contoh: API_KEY=rahasia node index.js). Gunakan file .env yang tidak diunggah ke Git

## Technical Summary
Saat npm menjalankan sebuah skrip, npm secara otomatis menambahkan folder node_modules/.bin ke dalam PATH sementara, sehingga Anda bisa memanggil alat seperti jest, eslint, atau nodemon langsung tanpa menulis jalur foldernya.

Skrip yang dijalankan melalui package.json dieksekusi menggunakan shell bawaan sistem operasi .

## Spesifications
Lokasi Konfigurasi: Properti "scripts" di dalam file package.json

Format File: JSON valid (RFC 8259) dengan encoding UTF-8

Eksekutor: npm

## Compability
| Teknologi | Status Kompabilitas | Keterangan |
| --- | --- | --- |
| npm | didukung penuh| Alat bawaan Node.js yang mendukung penuh seluruh fitur scripts dan hooks |
| Yarn | didukung penuh | Dapat menjalankan skrip di package.json dengan perintah yarn <nama-script> |
| pnpm | didukung penuh | Mendukung eksekusi skrip di package.json dengan pnpm run <nama-script> |
| Windows / macOS / Linux |didukung penuh| Perlu hati-hati pada sintaks perintah khusus OS (seperti rm -rf di Linux/macOS vs del di Windows) |

## Reference
W3Schools. (n.d.). Node.js npm scripts. Diakses pada 28 Desember 2026, dari https://www.w3schools.com/nodejs/nodejs_scripts.asp
