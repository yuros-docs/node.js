---
date: 2026-12-27 16:11:00 +0700
title: node.js-os-module
group: node.js
sorts: 25
terms: programming
owner: Anggita Nur Azzahra
description: Dokumentasi modul os untuk membaca informasi sistem operasi
---
 
## General
 
jadi OS module dipakai buat mengambil informasi dari sistem operasi, misalnya jenis OS, CPU, memori, user, dan jaringan. Modul bawaan Node.js, jadi tidak perlu di-install.
 
Misalnya aplikasi bisa mengecek sisa memori sebelum menjalankan proses berat, atau memilih folder penyimpanan yang sesuai dengan OS pemakainya.
 
Modul ini dipanggil dengan `require('os')` atau `import`. Isinya method untuk melihat arsitektur dan jenis OS, data user dan folder *home*, CPU, memori, jaringan, dan lama sistem menyala. Semua method-nya langsung mengembalikan hasil (*synchronous*).
 
## Attribute
 
| Method / properti | Kegunaan |
|---|---|
| `arch()`, `platform()`, `type()`, `release()` | Informasi arsitektur dan OS |
| `userInfo()`, `homedir()`, `hostname()`, `tmpdir()` | Informasi user dan folder |
| `cpus()`, `totalmem()`, `freemem()`, `loadavg()` | Informasi CPU dan memori |
| `networkInterfaces()`, `uptime()` | Jaringan dan lama sistem menyala |
| `constants`, `EOL` | Konstanta sistem dan penanda akhir baris |
 
## Example
 
### Code snippet 1
 
Melihat informasi dasar sistem. Hasilnya beda di tiap komputer.
 
```javascript
const os = require('os');
 
console.log(os.platform()); // linux, win32, atau darwin
console.log(os.arch());     // misalnya x64
console.log(os.type());
console.log(os.release());
```
 
### Code snippet 2
 
Melihat informasi user dan folder.
 
```javascript
const os = require('os');
 
console.log(os.userInfo().username);
console.log(os.homedir());
console.log(os.tmpdir());
```
 
### Code snippet 3
 
Menghitung memori dalam GB.
 
```javascript
const os = require('os');
 
const gb = 1024 ** 3;
console.log((os.totalmem() / gb).toFixed(2), 'GB total');
console.log((os.freemem() / gb).toFixed(2), 'GB kosong');
```
 
### Code snippet 4
 
Melihat jumlah CPU dan lama sistem menyala (dalam detik).
 
```javascript
const os = require('os');
 
console.log(os.cpus().length);
console.log(os.uptime());
```
 
### Code snippet 5
 
Menulis teks dengan akhir baris yang sesuai OS.
 
```javascript
const os = require('os');
 
const teks = ['baris satu', 'baris dua'].join(os.EOL);
console.log(teks);
```
 
## Security and Privacy
 
Username, alamat IP, dan alamat MAC termasuk informasi pribadi, jadi jangan ditampilkan ke publik atau disimpan sembarangan.
 
## Technical Summary
 
Method di modul ini berjalan secara *synchronous*. Di Windows, `loadavg()` selalu menghasilkan `[0, 0, 0]`.
 
## Specifications
 
Dokumentasinya ada di Node.js API, bagian `os`.
 
## Compatibility
 
| Sistem operasi | Mendukung | Catatan |
|---|---|---|
| Windows | Ya | `platform()` menghasilkan `win32` |
| Linux | Ya | `platform()` menghasilkan `linux` |
| macOS | Ya | `platform()` menghasilkan `darwin` |
 
## Reference
 
- OpenJS Foundation. (n.d.). *OS*. Node.js. https://nodejs.org/api/os.html
- W3Schools. (n.d.). *Node.js OS module*. https://www.w3schools.com/nodejs/ref_os.asp
 
