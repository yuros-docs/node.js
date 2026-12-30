- - -
### date  : 2026-12-26T09:00:00+07:00
### title : Node.js NPM
### group : Node.js
### sorts : 3
### terms : programming
### owner : Naura Poppy Kirana
### description : Dokumentasi mengenai node.js NPM, termasuk fungsi dan cara penggunaannya
- - -

# NODE.JS NPM
## General
NPM (Node Package Manager) adalah pengelola paket yang digunakan untuk Node.js. NPM berfungsi untuk mengunduh, menginstal, mengelola, dan menggunakan berbagai paket atau modul dalam proyek Node.js.

Website www.npmjs.com menyediakan ribuan paket gratis yang bisa diunduh dan digunakan oleh para developer.

NPM akan otomatis terinstal di komputer saat kita menginstal Node.js. Jadi, jika Node.js sudah terinstal, NPM juga sudah siap digunakan.
# Apa Itu Package?
Package atau paket dalam Node.js adalah kumpulan file yang dibutuhkan untuk menjalankan sebuah modul.

Modul sendiri merupakan kumpulan kode JavaScript yang bisa digunakan kembali dalam sebuah proyek. Dengan adanya modul, kita tidak perlu menulis kode dari awal karena bisa menggunakan kode yang sudah dibuat oleh developer lain.
# Mengunduh Package
Mengunduh package menggunakan NPM sangat mudah.

Kita hanya perlu membuka Command Prompt (CMD) atau terminal, kemudian mengetikkan perintah NPM untuk mengunduh package yang diinginkan.

Contohnya, kita ingin mengunduh package bernama upper-case.

### Perintah untuk mengunduh package:
Bash 

npm install upper-case

Setelah perintah dijalankan, package upper-case akan otomatis diunduh dan diinstal.

NPM juga akan membuat folder bernama node_modules untuk menyimpan package yang sudah diinstal.

Semua package yang diinstal berikutnya akan disimpan di dalam folder tersebut.

Contoh struktur folder proyek:

C:\Users\My Name\
    └── node_modules\
        └── upper-case
# Menggunakan Package
Setelah package berhasil diinstal, kita bisa langsung menggunakannya di dalam program Node.js.

Caranya adalah dengan memanggil package menggunakan require(), sama seperti ketika kita menggunakan modul lainnya.

Contoh:

JavaScript

let uc = require('upper-case');

Kode tersebut digunakan untuk memanggil package upper-case agar bisa digunakan dalam program.

Berikut contoh program Node.js yang mengubah tulisan "Hello World!" menjadi huruf kapital menggunakan package upper-case.
### Contoh program:
JavaScript

let http = require('http');
let uc = require('upper-case');

http.createServer(function (req, res) {
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.write(uc.upperCase("Hello World!"));
  res.end();
}).listen(8080);

- require('http') digunakan untuk memanggil modul HTTP bawaan Node.js.
- require('upper-case') digunakan untuk memanggil package upper-case.
- http.createServer() digunakan untuk membuat server.
- res.writeHead() digunakan untuk mengatur status dan tipe konten yang dikirim ke browser.
- uc.upperCase("Hello World!") digunakan untuk mengubah tulisan menjadi huruf kapital.
- res.end() digunakan untuk mengakhiri respons dari server.
- listen(8080) digunakan untuk menjalankan server pada port 8080.

Simpan kode tersebut dengan nama file demo_uppercase.js, kemudian jalankan melalui terminal:

Bash

node demo_uppercase.js

Setelah server berjalan, buka browser dan kunjungi:

http://localhost:8080

Hasil yang ditampilkan:

HELLO WORLD!
### Global Packages
Global Packages adalah package yang diinstal secara global sehingga bisa digunakan dari direktori mana saja di komputer.

Biasanya, package global digunakan untuk menjalankan berbagai perintah melalui Command Prompt atau terminal (CLI).
### Cara menginstal package secara global:
Bash

npm install -g package-name

### Contoh: Menginstal package http-server
Bash

npm install -g http-server

Setelah berhasil diinstal, kita bisa menjalankan package tersebut dari direktori mana saja dengan perintah:

Bash

http-server

Pada beberapa sistem operasi, instalasi package secara global membutuhkan izin administrator atau root.

Pada sistem Unix/Linux/macOS, kita bisa menggunakan sudo sebelum perintah instalasi jika diperlukan.
### Updating Packages (Memperbarui Package)
Updating Packages adalah proses memperbarui package yang sudah terinstal ke versi yang lebih baru.

Pembaruan dilakukan agar package yang digunakan tetap menggunakan versi terbaru dan mendapatkan perbaikan atau fitur tambahan.
### 1. Memperbarui package tertentu
Bash

npm update package-name

Perintah ini digunakan untuk memperbarui satu package sesuai nama yang ditentukan.
### 2. Memperbarui semua package dalam proyek
Bash

npm update

Perintah ini digunakan untuk memperbarui semua package yang ada di dalam proyek sesuai aturan versi pada package.json.
### 3. Memeriksa package yang sudah usang
Bash

npm outdated

Perintah ini digunakan untuk melihat package yang memiliki versi lebih baru dan belum diperbarui.

Untuk memperbarui NPM ke versi terbaru, gunakan perintah:

Bash

npm install -g npm@latest
### Uninstalling a Package (Menghapus Package)
Uninstalling a Package adalah proses menghapus package yang sudah tidak dibutuhkan lagi dari proyek Node.js.

NPM menyediakan perintah uninstall untuk menghapus package dengan mudah.
### 1. Menghapus package dari proyek
Bash

npm uninstall package-name

Perintah ini digunakan untuk menghapus package tertentu dari proyek.
### 2. Menghapus package global
Bash

npm uninstall -g package-name

Perintah ini digunakan untuk menghapus package yang sebelumnya diinstal secara global.
### 3. Menghapus package beserta dependensinya dari daftar package proyek
Bash

npm uninstall --save package-name

Perintah ini digunakan untuk menghapus package sekaligus memperbarui file package.json agar package tersebut tidak lagi tercatat sebagai dependency.

Pada NPM versi lama, kita mungkin perlu menggunakan --save-dev untuk menghapus package yang terdaftar sebagai development dependency.

## Example
### Code Snippet 1 - Menggunakan Package Upper-Case
Contoh ini menggunakan package upper-case untuk mengubah tulisan menjadi huruf kapital.
### Kode program:
JavaScript

const uc = require('upper-case');

let nama = "belajar node.js";

console.log(uc.upperCase(nama));

Output :
BELAJAR NODE.JS

- equire('upper-case') digunakan untuk memanggil package upper-case.
- let nama digunakan untuk menyimpan teks yang akan diubah.
- uc.upperCase(nama) digunakan untuk mengubah semua huruf menjadi kapital.
- console.log() digunakan untuk menampilkan hasil ke terminal.
### Code Snippet 2 - Menggunakan Package Lower-Case
Contoh ini menggunakan package lower-case untuk mengubah semua huruf menjadi huruf kecil.
### Kode program:
JavaScript

const lowerCase = require('lower-case');

let kalimat = "BELAJAR JAVASCRIPT";

console.log(lowerCase.lowerCase(kalimat));

Output :
belajar javascript

- require('lower-case') digunakan untuk memanggil package lower-case.
- let kalimat digunakan untuk menyimpan teks.
- lowerCase.lowerCase(kalimat) digunakan untuk mengubah semua huruf menjadi huruf kecil.
- console.log() digunakan untuk menampilkan hasilnya.
### Code Snippet 3 - Menggunakan Package Chalk
Contoh ini menggunakan package chalk untuk memberikan warna pada tulisan yang ditampilkan di terminal.
### Instal package:
Bash

npm install chalk
### Kode program (ES Module):
JavaScript

import chalk from 'chalk';

console.log(chalk.green('Program berhasil dijalankan!'));
console.log(chalk.red('Terjadi kesalahan!'));
console.log(chalk.blue('Selamat belajar Node.js!'));

Output :
Tulisan akan ditampilkan dengan warna berbeda di terminal:
- Hijau untuk pesan berhasil.
- Merah untuk pesan kesalahan.
- Biru untuk pesan informasi.

- import chalk from 'chalk' digunakan untuk memanggil package Chalk.
- chalk.green() digunakan untuk memberikan warna hijau pada tulisan.
- chalk.red() digunakan untuk memberikan warna merah.
- chalk.blue() digunakan untuk memberikan warna biru.
- console.log() digunakan untuk menampilkan tulisan di terminal.
### Code Snippet 4 - Menggunakan Package Nodemon
Contoh ini menggunakan package nodemon untuk menjalankan ulang program Node.js secara otomatis ketika terdapat perubahan pada file.
### Instal package:
Bash

npm install -g nodemon
### Kode program:
JavaScript

console.log("Belajar Node.js menggunakan NPM");

console.log("Ini adalah contoh penggunaan Nodemon");
### Perintah menjalankan program:
Bash

nodemon app.js

Output :
Belajar Node.js menggunakan NPM
Ini adalah contoh penggunaan Nodemon

- console.log() digunakan untuk menampilkan tulisan ke terminal.
- npm install -g nodemon digunakan untuk menginstal Nodemon secara global.
- nodemon app.js digunakan untuk menjalankan file app.js menggunakan Nodemon.
- Jika file mengalami perubahan dan disimpan, Nodemon akan menjalankan ulang program secara otomatis.
### Code Snippet 5 - Menggunakan Package Validator
Contoh ini menggunakan package validator untuk memeriksa apakah sebuah alamat email memiliki format yang valid.
### Instal package:
Bash

npm install validator
### Kode program (CommonJS):
JavaScript

const validator = require('validator');

let email = "belajar@gmail.com";

if (validator.isEmail(email)) {
    console.log("Email valid");
} else {
    console.log("Email tidak valid");
}

Output :
Email valid

- require('validator') digunakan untuk memanggil package Validator.
- let email digunakan untuk menyimpan alamat email.
- validator.isEmail(email) digunakan untuk memeriksa apakah format email valid.
- if digunakan untuk menjalankan perintah jika kondisi bernilai benar.
- else digunakan jika kondisi tidak terpenuhi.
- console.log() digunakan untuk menampilkan hasil pemeriksaan.
Sebelum menjalankan contoh, Pastikan package yang digunakan sudah diinstal terlebih dahulu menggunakan npm install nama-package. Contoh Chalk di atas menggunakan ES Module (import), sedangkan contoh lainnya menggunakan CommonJS (require). Jangan mencampurkan keduanya tanpa konfigurasi yang sesuai.

## Attribute 
NPM memiliki beberapa atribut atau karakteristik yang mendukung pengelolaan package dalam proyek Node.js.

1. Package Management
NPM digunakan untuk mengunduh, menginstal, memperbarui, dan menghapus package yang dibutuhkan dalam proyek Node.js.
2. Package Registry
NPM menyediakan tempat penyimpanan package melalui website npmjs.com. Developer dapat mencari dan menggunakan berbagai package yang tersedia.
3. Dependency Management
NPM membantu mengelola package atau modul yang dibutuhkan oleh suatu proyek agar dapat berjalan dengan baik.
4. Local and Global Installation
NPM mendukung dua jenis instalasi package, yaitu:
- Local: Package diinstal khusus untuk proyek tertentu dan disimpan dalam folder node_modules.
- Global: Package diinstal agar dapat digunakan dari berbagai direktori melalui terminal.
5. Package Version Management
NPM memungkinkan developer mengatur dan memperbarui versi package agar sesuai dengan kebutuhan proyek.
6. Reusable Packages
Package yang tersedia di NPM dapat digunakan kembali dalam berbagai proyek sehingga developer tidak perlu membuat semua fungsi dari awal.

## Security and Privacy
NPM memiliki beberapa fitur yang membantu menjaga keamanan package dan proyek Node.js. Namun, developer tetap perlu berhati-hati saat menggunakan package dari pihak lain.
1. Memeriksa Keamanan Package
Sebelum menggunakan package, pastikan package berasal dari sumber yang terpercaya dan memiliki informasi yang jelas.
2. NPM Audit
NPM menyediakan perintah npm audit untuk memeriksa apakah terdapat kerentanan keamanan pada package yang digunakan dalam proyek.
Contoh:
Bash
npm audit
Perintah ini digunakan untuk memeriksa masalah keamanan pada dependency proyek.
3. Memperbaiki Kerentanan
Jika ditemukan kerentanan keamanan, NPM menyediakan perintah:
Bash
npm audit fix
Perintah ini digunakan untuk memperbaiki kerentanan yang dapat ditangani melalui pembaruan dependency yang sesuai.
4. Menggunakan Package Terpercaya
Developer sebaiknya menghindari package yang tidak jelas asal-usulnya karena package dari pihak ketiga dapat memiliki risiko keamanan.
5. Menjaga Informasi Pribadi
Jangan menyimpan password, API key, token, atau informasi rahasia lainnya secara langsung di dalam file proyek yang dibagikan secara publik.

## Technical summary
NPM merupakan package manager bawaan Node.js yang digunakan untuk mengelola package atau modul JavaScript. NPM menyediakan berbagai perintah untuk menginstal, menggunakan, memperbarui, dan menghapus package.

NPM juga membantu mengatur dependency proyek melalui file package.json serta menyimpan package yang diinstal dalam folder node_modules.

## Specifications
Spesifikasi	Keterangan
Nama	Node Package Manager (NPM)
Jenis	Package Manager
Bahasa pemrograman	JavaScript
Platform	Node.js
Package Registry	npm Registry
Format package	Package JavaScript
Pengelolaan package	Install, Update, Uninstall
Instalasi	Local dan Global
Konfigurasi proyek	package.json
Penyimpanan package	node_modules
Keamanan	NPM Audit

## Compatibility
NPM memiliki kompatibilitas dengan berbagai sistem operasi dan teknologi yang mendukung Node.js.
1. Sistem Operasi
NPM dapat digunakan pada sistem operasi yang mendukung Node.js, seperti:
- Windows
- Linux
- macOS
2. Node.js
NPM sudah disertakan secara otomatis ketika Node.js diinstal. Versi NPM yang tersedia bergantung pada versi Node.js yang digunakan.
3. JavaScript
NPM digunakan untuk mengelola package JavaScript yang dapat dimanfaatkan dalam pengembangan aplikasi berbasis Node.js.
4. Module System
Package NPM dapat digunakan dengan sistem modul JavaScript, seperti:
- CommonJS: Menggunakan require() untuk memanggil package.
- ES Module: Menggunakan import untuk memanggil package.
Penggunaannya perlu disesuaikan dengan format module yang didukung oleh package dan konfigurasi proyek.
5. Package Manager Lain
Selain NPM, proyek Node.js juga dapat menggunakan package manager lain, seperti:
- Yarn: Package manager alternatif untuk mengelola dependency.
- pnpm: Package manager yang mengelola package dengan penggunaan penyimpanan yang lebih efisien.

## Reference
1. Node.js NPM – W3Schools

Dokumentasi mengenai pengertian NPM, package, cara mengunduh dan menggunakan package, global packages, updating packages, serta uninstalling packages.
Node.js NPM – W3Schools2. Node.js Managing Dependencies – W3Schools

Dokumentasi mengenai pengelolaan dependency, versi package, instalasi package, package-lock.json, pembaruan dependency, dan keamanan package.

   Node.js Managing Dependencies – W3Schools
3. NPM Official Website

Website resmi untuk mencari, melihat informasi, dan mengunduh berbagai package Node.js.

   NPM Official Website
