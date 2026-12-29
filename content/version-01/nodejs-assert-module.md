---
Date: 2026-12-28
Title: "Node.js Assert Module"
Group: "Node.js"
Sorts: 17
Terms: "Programing"
Owner: Mohandes Faiz Ezzati
Description: "Dokumentasi penggunaan modul bawaan assert di Node.js untuk pengujian dan verifikasi ekspresi program."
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

Contain of example of code

### Contoh 1
![Nodejs-Assert 1](https://github.com/fais-lib/remed-algo/blob/main/node.js/images/nodejs-assert-module1.png)

### Contoh 2
![Nodejs-Assert 2](https://github.com/fais-lib/remed-algo/blob/main/node.js/images/nodejs-assert-module2.png)

### Contoh 3
![Nodejs-Assert 3](https://github.com/fais-lib/remed-algo/blob/main/node.js/images/nodejs-assert-module3.png)

### Contoh 4
![Nodejs-Assert 4](https://github.com/fais-lib/remed-algo/blob/main/node.js/images/nodejs-assert-module4.png)

### Contoh 5
![Nodejs-Assert 5](https://github.com/fais-lib/remed-algo/blob/main/node.js/images/nodejs-assert-module5.png)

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
• Refsnes Data. (2026). Node.js Assert Module. W3Schools. w3schools.com<br>