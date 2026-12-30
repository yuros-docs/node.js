---
date: 2026-12-29T05:59:00+07:00
title: Node.JS  Publish a Package
group: Node.JS
sorts: 21
terms: "runtime"
owner: Raihan Ahmad Priyono
description: panduan singkat dan sederhana cara mempublikasikan, memperbarui, dan mengelola paket Node.js di npm registry
---

## General
Mempublikasikan paket (publishing a package) berarti membagikan modul atau proyek Node.js Anda ke npm registry agar bisa diinstal dan digunakan oleh orang lain melalui perintah npm install nama-paket.

Langkah dasar untuk mempublikasikan paket:
1. Persiapan: Buat folder proyek, jalankan npm init -y, dan siapkan file utama (index.js), package.json, README.md, serta LICENSE

2. Akun npm: Daftar akun di npmjs.com, verifikasi email, lalu login melalui terminal dengan npm login

3. Publikasi: Cek ketersediaan nama paket, uji coba secara lokal, lalu publikasikan dengan npm publish

4. Pembaruan: Gunakan Semantic Versioning (SemVer) dengan perintah npm version sebelum mempublikasikan pembaruan baru

5. Pengelolaan: Gunakan npm deprecate untuk menandai versi lama agar tidak lagi dipakai tanpa merusak proyek pengguna yang sudah ada

## Attribute
package.json: Berisi metadata utama paket (name, version, description, main, scripts, keywords, author, license)

README.md: Dokumentasi cara penggunaan paket dalam format Markdown

index.js: File utama (entry point) yang dijalankan saat paket diimpor

LICENSE: Ketentuan izin penggunaan paket (contoh: MIT, ISC)

.gitignore: Mengecualikan file seperti node_modules dari repositori Git

.npmignore: Opsional, untuk mengecualikan file yang tidak perlu ikut diunggah ke npm registry

## Example
 
###  code snipet 1
Inisialisasi proyek dan membuat file package.json secara otomatis
```
mkdir my-package
cd my-package
npm init -y
```
###  code snipet 2
Login ke akun npm melalui terminal dan mengecek status login
```
npm login
npm whoami
```
###  code snipet 3
Mengecek apakah nama paket sudah dipakai orang lain atau belum
```
npm view nama-paket-saya
```
###  code snipet 4
Mempublikasikan paket ke npm registry
```
npm publish
```
###  code snipet 5
Memperbarui versi paket (patch) dan mempublikasikan ulang
```
npm version patch
npm publish
```
## Security and Privacy
Autentikasi 2FA: Aktifkan Two-Factor Authentication (2FA) pada akun npm untuk mencegah akses ilegal saat menjalankan npm login atau npm publish

Proteksi File Sensitif: Gunakan file .npmignore agar file sensitif (seperti .env, kredensial, atau log internal) tidak ikut terpublikasi ke publik

Dampak Penghapusan Paket: Hindari npm unpublish karena hanya bisa dilakukan dalam 72 jam dan berisiko merusak proyek pengguna lain. Gunakan npm deprecate sebagai gantinya

Verifikasi Email: Email yang terdaftar di akun npm wajib diverifikasi sebelum Anda diizinkan mempublikasikan paket

## Technical Summary
Registry: Paket disimpan di server pusat npm registry dan dapat diakses secara publik maupun privat

Semantic Versioning (SemVer): Menggunakan format MAJOR.MINOR.PATCH (patch untuk perbaikan bug, minor untuk fitur baru yang kompatibel, major untuk perubahan besar yang tidak kompatibel)

Local Testing: Gunakan perintah npm link di dalam folder paket untuk menguji paket secara lokal di proyek lain sebelum dirilis

## Spesifications
Format File: JSON

Encoding: UTF-8

Opsi Tag & Akses: Mendukung publikasi dengan tag khusus (--tag beta) dan pengaturan akses publik (--access public)

## Compability
| Teknologi | Status Kompabilitas | Keterangan |
| --- | --- | --- |
| Node.js & npm CLI | didukung penuh| Alat utama untuk membuat, menguji, dan mempublikasikan paket |
| Git | didukung | Mendukung penggunaan .gitignore dan release tag (git tag) |
| Markdown | didukung | Digunakan untuk menulis README.md dan CHANGELOG.md |
| CI/CD Tools | didukung | Mendukung otomatisasi pengujian dan publikasi paket |
| 2FA (OTP) | didukung | Didukung pada proses npm login untuk keamanan akun |

## Reference
W3Schools. (n.d.). Node.js npm publish package. Diakses pada 29 Desember 2026, dari https://www.w3schools.com/nodejs/nodejs_publish_package.asp
