---
date: 2026-12-27T09:00:00+07:00
title: "Node.js File System (fs)"
group: "Node.js"
sorts: 23
terms: "runtime environment"
owner: Wafa Azizah
description: "Penjelasan modul fs dan contoh penerapannya di Node.js"
---

## General

Modul `fs` dipakai untuk bekerja dengan file di komputer, seperti membaca, membuat, memperbarui, mengganti nama, dan menghapus file.

## Attribute

- `fs.readFile()` membaca file.
- `fs.writeFile()` membuat file atau menimpa isinya.
- `fs.appendFile()` menambah isi di akhir file.
- `fs.rename()` mengganti nama file, dan `fs.unlink()` menghapusnya.

## Example

Contoh dengan tema perpustakaan.

### code snipet 1

Membuat file.

```javascript
const fs = require('fs');

fs.writeFile('buku.txt', 'Laskar Pelangi', (err) => {
  if (err) throw err;
  console.log('File dibuat');
});
```

### code snipet 2

Membaca file. Jalankan setelah code snipet 1.

```javascript
const fs = require('fs');

fs.readFile('buku.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});
```

### code snipet 3

Menambah isi file.

```javascript
const fs = require('fs');

fs.appendFile('buku.txt', '\nBumi Manusia', (err) => {
  if (err) throw err;
  console.log('Isi ditambahkan');
});
```

### code snipet 4

Mengganti nama file.

```javascript
const fs = require('fs');

fs.rename('buku.txt', 'daftar-buku.txt', (err) => {
  if (err) throw err;
  console.log('Nama file diganti');
});
```

### code snipet 5

Menghapus file.

```javascript
const fs = require('fs');

fs.unlink('daftar-buku.txt', (err) => {
  if (err) throw err;
  console.log('File dihapus');
});
```

## Security and Privacy

Jangan memakai nama file dari pengguna tanpa diperiksa, karena bisa dipakai untuk mengakses file lain di luar folder yang diizinkan.

## Technical Summary

Contoh di atas memakai cara callback yang asinkron, sehingga program tidak berhenti menunggu operasi selesai. Modul `fs` juga menyediakan versi promise lewat `fs/promises`.

## Spesifications

`fs` adalah modul inti Node.js, sehingga tidak perlu dipasang. Contoh memakai CommonJS dengan `require()`.

## Compability

| Teknologi | Kesesuaian |
|---|---|
| Node.js | Didukung langsung |
| Browser | Tidak bisa memakai modul `fs` |

## Reference

- W3Schools. (n.d.-a). *Node.js file system module*. https://www.w3schools.com/nodeJs/nodejs_filesystem.asp
