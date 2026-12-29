---
Date: 2026-12-28
Title: "Node.js Util Module"
Group: "Node.js"
Sorts: 31
Terms: "Programing"
Owner: Mohandes Faiz Ezzati
Description: "Dokumentasi penggunaan modul bawaan util di Node.js untuk pemformatan string, inspeksi objek, dan konversi Promise."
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

Contain of example of code

### Contoh 1
![Nodejs-Util 1](https://github.com/fais-lib/remed-algo/blob/main/node.js/images/nodejs-util-module1.png)

### Contoh 2
![Nodejs-Util 2](https://github.com/fais-lib/remed-algo/blob/main/node.js/images/nodejs-util-module2.png)

### Contoh 3
![Nodejs-Util 3](https://github.com/fais-lib/remed-algo/blob/main/node.js/images/nodejs-util-module3.png)

### Contoh 4
![Nodejs-Util 4](https://github.com/fais-lib/remed-algo/blob/main/node.js/images/nodejs-util-module4.png)

### Contoh 5
![Nodejs-Util 5](https://github.com/fais-lib/remed-algo/blob/main/node.js/images/nodejs-util-module5.png)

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
• Refsnes Data. (2026). Node.js Util Module. W3Schools. w3schools.com<br>