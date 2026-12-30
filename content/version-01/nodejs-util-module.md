---
date: 2026-12-24T09:00:00+07:00
title: "Node.js Util Module"
group: "Node.js"
sorts: 31
terms: "runtime"
owner: Mohandes Faiz Ezzati
description: "Dokumentasi penggunaan modul bawaan util di Node.js untuk pemformatan string, inspeksi objek, dan konversi Promise."
---

## General
Modul `util` di Node.js adalah modul utilitas bawaan yang dirancang untuk mendukung kebutuhan internal API Node.js sekaligus membantu pengembang dalam tugas pemrograman sehari-hari. Modul ini menyediakan fungsi bantu untuk memformat string, memeriksa tipe data objek secara mendalam, serta mengubah fungsi berbasis *callback* menjadi *Promise*.

## Attribute
Beberapa metode utama dalam modul Node.js Util meliputi:<br>
• util.format(format[, ...args]): Mengembalikan string terformat menggunakan penanda seperti `%s` (string), `%d` (angka), dan `%j` (JSON).<br>
• util.inspect(object[, options]): Mengembalikan representasi string dari sebuah objek untuk keperluan *debugging*.<br>
• util.promisify(original): Mengonversi fungsi asinkron bergaya *error-first callback* menjadi fungsi yang mengembalikan objek `Promise`.<br>
• util.types: Kumpulan fungsi pemeriksaan tipe data bawaan JavaScript seperti `util.types.isDate()` atau `util.types.isPromise()`.<br>
• util.TextEncoder / TextDecoder: Utilitas standar untuk melakukan pengkodean (*encoding*) dan pendekodean teks UTF-8 ke bentuk biner.<br>

## Example

###  code snipet 1
```javascript
const util = require('util');

const teksFormat = util.format('Nama: %s, Absen: %d', 'Faiz', 11);
console.log('Util 1:', teksFormat);
```

###  code snipet 2
```javascript
const util = require('util');

const dataNested = { kelas: 'Ilmu Perpustakaan', detail: { semester: 3, aktif: true } };
console.log('Util 2:', util.inspect(dataNested, { colors: false, depth: 2 }));
```

###  code snipet 3
```javascript
const util = require('util');

const hariIni = new Date();
console.log('Util 3 (isDate):', util.types.isDate(hariIni));
```

###  code snipet 4
```javascript
const util = require('util');

function sapaCallback(nama, callback) {
  setTimeout(() => callback(null, `Halo, ${nama}!`), 100);
}
const sapaPromise = util.promisify(sapaCallback);
sapaPromise('Mohandes').then((hasil) => console.log('Util 4:', hasil));
```

###  code snipet 5
```javascript
const util = require('util');

const encoder = new util.TextEncoder();
const hasilByte = encoder.encode('Node.js');
console.log('Util 5 (Byte):', hasilByte);
```

## Security and Privacy
• Pembatasan Kedalaman Inspeksi Log: Penggunaan `util.inspect()` pada objek besar atau data permintaan jaringan tanpa batas `depth` atau penyaringan properti berpotensi mencatat data sensitif (seperti token sesi atau kredensial) ke dalam berkas log server.<br>
• Pencegahan Format String Injection: Jangan meneruskan string masukan pengguna secara langsung sebagai argumen pertama (`format`) pada `util.format()`, melainkan letakkan sebagai argumen nilai setelah penanda `%s`.

## Technical Summary
• Efisiensi Asynchronous Modern: Fungsi `util.promisify()` memudahkan integrasi fungsi-fungsi lama Node.js agar dapat digunakan bersama sintaksis modern `async/await`.<br>
• Inspeksi Objek Kompleks: `util.inspect()` mampu menampilkan objek bersarang yang memiliki referensi melingkar (*circular reference*) tanpa menyebabkan galat seperti `JSON.stringify()`.

## Spesifications
• Node.js Official API Documentation (`node:util`) — Spesifikasi resmi modul utilitas inti Node.js.<br>
• WHATWG Encoding Standard — Spesifikasi yang diadopsi oleh `util.TextEncoder` dan `util.TextDecoder`.

## Compability

| Lingkungan / Versi | Dukungan | Keterangan |
| :--- | :---: | :--- |
| Node.js (v8.0.0 - v22.x LTS) | Didukung Penuh | `util.promisify` mulai tersedia sejak Node.js v8.0.0 dan didukung penuh pada seluruh versi LTS. |
| Windows / macOS / Linux | Didukung Penuh | Berjalan lintas platform tanpa konfigurasi tambahan. |
| Browser (Client-Side) | Tidak Didukung Langsung | Bagian dari runtime server-side Node.js. |

## Reference
- Refsnes Data. (2026). Node.js Util Module. W3Schools. w3schools.com
