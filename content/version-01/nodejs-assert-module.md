---
date: 2026-12-24T09:00:00+07:00
title: "Node.js Assert Module"
group: "Node.js"
sorts: 17
terms: "runtime"
owner: Mohandes Faiz Ezzati
description: "Dokumentasi penggunaan modul bawaan assert di Node.js untuk pengujian dan verifikasi ekspresi program."
---

## General
Modul `assert` di Node.js adalah modul bawaan (*built-in module*) yang menyediakan sekumpulan fungsi pengujian (*assertion tests*) untuk memverifikasi kebenaran ekspresi atau kondisi dalam kode. Jika suatu ekspresi bernilai salah atau tidak sesuai harapan, modul ini akan melemparkan galat `AssertionError` yang menghentikan eksekusi program.

## Attribute
Beberapa metode utama dalam modul Node.js Assert meliputi:<br>
• assert.ok(value[, message]): Memeriksa apakah nilai yang diberikan bersifat *truthy* (bernilai benar).<br>
• assert.strictEqual(actual, expected[, message]): Menguji kesamaan nilai dan tipe data secara ketat (`===`).<br>
• assert.notStrictEqual(actual, expected[, message]): Menguji ketidaksamaan nilai atau tipe data secara ketat (`!==`).<br>
• assert.deepStrictEqual(actual, expected[, message]): Membandingkan kesamaan struktur serta isi dari objek atau array bersarang secara mendalam.<br>
• assert.throws(fn[, error][, message]): Memastikan suatu fungsi menghasilkan pengecualian (*error*) saat dijalankan.<br>

## Example

###  code snipet 1
```javascript
const assert = require('assert');

assert.ok(5 > 2, '5 harus lebih besar dari 2');
console.log('Assert 1 berhasil: 5 > 2');
```

###  code snipet 2
```javascript
const assert = require('assert');

assert.strictEqual(10, 10, 'Nilai dan tipe data harus sama');
console.log('Assert 2 berhasil: 10 === 10');
```

###  code snipet 3
```javascript
const assert = require('assert');

assert.notStrictEqual(10, '10', 'Angka 10 tidak identik dengan string "10"');
console.log('Assert 3 berhasil: 10 !== "10"');
```

###  code snipet 4
```javascript
const assert = require('assert');

const bukuA = { judul: 'Algoritma', halaman: 120 };
const bukuB = { judul: 'Algoritma', halaman: 120 };
assert.deepStrictEqual(bukuA, bukuB, 'Isi kedua objek harus sama persis');
console.log('Assert 4 berhasil: Objek bukuA dan bukuB identik');
```

###  code snipet 5
```javascript
const assert = require('assert');

assert.throws(() => {
  throw new Error('Terjadi kesalahan input');
}, /kesalahan input/);
console.log('Assert 5 berhasil: Error tertangkap sesuai harapan');
```

## Security and Privacy
• Tidak untuk Validasi Input Produksi: Modul `assert` dirancang khusus untuk pengujian internal dan *debugging*, sehingga tidak disarankan digunakan sebagai mekanisme validasi input pengguna pada server produksi karena `AssertionError` yang tidak tertangkap akan menghentikan seluruh proses aplikasi.<br>
• Pencegahan Kebocoran Pesan Galat: Pesan kesalahan pada `assert` dapat menampilkan nilai variabel internal secara rinci, sehingga tidak boleh dikirimkan langsung ke klien pada lingkungan publik.

## Technical Summary
• Modul Bawaan Tanpa Instalasi: Modul `assert` sudah terpasang secara bawaan di dalam Node.js dan dapat langsung dipanggil menggunakan `require('assert')`.<br>
• Mode Strict vs Legacy: Node.js merekomendasikan penggunaan metode *strict* (`strictEqual`, `deepStrictEqual`) karena perbandingan longgar (`equal`) sudah berstatus usang (*deprecated*).

## Spesifications
• Node.js Official API Documentation (Assert Module) — Spesifikasi standar modul `node:assert` untuk pengujian unit (*unit testing*) dan validasi invarian.<br>
• ECMAScript Standard (SameValue Comparison) — Menjadi dasar algoritma perbandingan nilai pada metode *strict assertion*.

## Compability

| Lingkungan / Versi | Dukungan | Keterangan |
| :--- | :---: | :--- |
| Node.js (v10.0.0 - v22.x LTS) | Didukung Penuh | Modul inti bawaan, mendukung CommonJS (`require`) dan ES Modules (`import`). |
| Windows / macOS / Linux | Didukung Penuh | Berjalan identik di seluruh sistem operasi yang didukung Node.js. |
| Browser (Client-Side) | Tidak Didukung Langsung | Memerlukan *bundler* atau *polyfill* agar dapat berjalan di browser. |

## Reference
- Refsnes Data. (2026). Node.js Assert Module. W3Schools. w3schools.com
