---
date: 2026-12-27 15:02:00 +0700
title: node.js-path-module
group: node.js
sorts: 24
terms: programming
owner: Anggita Nur Azzahra
description: Dokumentasi modul path untuk mengolah alamat file
---
 
## General
 
setelah saya baca di w3school Path module dipakai buat mengolah alamat (path) file dan folder. Windows pakai `\`, sedangkan Linux dan macOS pakai `/`, jadi modul ini membantu supaya kode tetap jalan di keduanya. Modul bawaan Node.js, jadi tidak perlu di-install.
 
Daripada menyambung alamat file manual pakai `+`, modul ini mengurus tanda pemisahnya secara otomatis. Jadi kesalahan seperti garis miring dobel atau kurang bisa dihindari.
 
Modul ini dipanggil dengan `require('path')` atau `import`. Fungsinya antara lain mengambil nama file (`basename`), nama folder (`dirname`), dan ekstensi (`extname`), menggabungkan path (`join`, `resolve`), memecah dan menyusun path (`parse`, `format`), serta merapikan dan membandingkan path (`normalize`, `relative`). Ada juga `sep` dan `delimiter` yang nilainya mengikuti OS.
 
## Attribute
 
| Method / properti | Kegunaan |
|---|---|
| `basename()`, `dirname()`, `extname()` | Ambil nama file, folder, atau ekstensi |
| `join()`, `resolve()` | Menggabungkan path (`resolve` menghasilkan path absolut) |
| `parse()`, `format()` | Memecah path jadi objek, dan sebaliknya |
| `normalize()`, `relative()`, `isAbsolute()` | Merapikan, mencari path relatif, mengecek path absolut |
| `sep`, `delimiter` | Pemisah folder dan pemisah daftar path |
| `posix`, `win32` | Memaksa gaya Linux/macOS atau Windows |
 
## Example
 
### Code snippet 1
 
Mengambil nama file dan ekstensinya.
 
```javascript
const path = require('path');
 
console.log(path.basename('/users/docs/file.txt'));         // file.txt
console.log(path.basename('/users/docs/file.txt', '.txt')); // file
console.log(path.extname('index.coffee.md'));               // .md
```
 
### Code snippet 2
 
Menggabungkan path. Hasil di komentar untuk Linux/macOS.
 
```javascript
const path = require('path');
 
console.log(path.join('/users', 'docs', 'file.txt'));    // /users/docs/file.txt
console.log(path.resolve('/first', '/second', 'third')); // /second/third
```
 
### Code snippet 3
 
Memecah path lalu menyusunnya lagi.
 
```javascript
const path = require('path');
 
const info = path.parse('/users/docs/file.txt');
console.log(info.dir);  // /users/docs
console.log(info.name); // file
console.log(path.format({ dir: '/users/docs', name: 'new', ext: '.md' })); // /users/docs/new.md
```
 
### Code snippet 4
 
Merapikan path dan mencari path relatif.
 
```javascript
const path = require('path');
 
console.log(path.normalize('/users/./docs/../data/file.txt')); // /users/data/file.txt
console.log(path.relative('/users/docs/file.txt', '/users/images/photo.jpg')); // ../../images/photo.jpg
```
 
### Code snippet 5
 
Mengecek apakah path dari user masih di dalam folder yang diizinkan.
 
```javascript
const path = require('path');
 
const base = path.resolve('uploads');
const target = path.resolve(base, '../../etc/passwd');
const rel = path.relative(base, target);
const aman = rel !== '..' && !rel.startsWith('..' + path.sep) && !path.isAbsolute(rel);
console.log(aman); // false
```
 
## Security and Privacy
 
Path dari user jangan langsung dipakai, karena bisa dipakai buat keluar folder (*directory traversal*). `normalize()` saja tidak cukup, jadi cek juga hasil akhirnya seperti di code snippet 5.
 
## Technical Summary
 
Di CommonJS ada `__dirname` dan `__filename`. Di ES Modules keduanya dibuat dari `import.meta.url` dengan `fileURLToPath()`.
 
## Specifications
 
Dokumentasinya ada di Node.js API, bagian `path`.
 
## Compatibility
 
| Sistem operasi | Mendukung | Catatan |
|---|---|---|
| Windows | Ya | Pemisah `\` |
| Linux | Ya | Pemisah `/` |
| macOS | Ya | Pemisah `/` |
 
## Reference
 
- OpenJS Foundation. (n.d.). *Path*. Node.js. https://nodejs.org/api/path.html
- W3Schools. (n.d.). *Node.js path module*. https://www.w3schools.com/nodejs/nodejs_path.asp
 
