---
Date: 2026-12-28
Title: "Node.js Readline Module"
Group: "Node.js"
Sorts: 27
Terms: "Programing"
Owner: Mohandes Faiz Ezzati
Description: "Dokumentasi penggunaan modul bawaan readline di Node.js untuk membaca aliran data input baris demi baris."
---

## General
Modul `readline` di Node.js menyediakan antarmuka untuk membaca data dari aliran masukan yang dapat dibaca (*Readable stream*), seperti input terminal standar (`process.stdin`) atau berkas teks, secara satu baris per satu baris. Modul ini umum digunakan untuk membuat aplikasi berbasis antarmuka baris perintah (CLI) yang interaktif.

## Attribute
Beberapa metode dan *event* utama dalam modul Node.js Readline meliputi:<br>
• readline.createInterface(options): Membuat instance `Interface` baru dengan menentukan sumber `input` dan tujuan `output`.<br>
• rl.question(query, callback): Menampilkan teks pertanyaan di terminal dan menunggu pengguna mengetikkan jawaban sebelum memanggil fungsi *callback*.<br>
• rl.close(): Menutup instance `Interface` dan melepaskan kendali atas aliran `input` dan `output`.<br>
• Event 'line': Dipicu setiap kali aliran `input` menerima karakter baris baru (`\n`, `\r`, atau `\r\n`).<br>
• readline.cursorTo(stream, x[, y]): Memindahkan kursor ke posisi koordinat tertentu pada aliran terminal TTY.<br>

## Example

Contain of example of code

### Contoh 1
![Nodejs-Readline 1](https://github.com/fais-lib/remed-algo/blob/main/node.js/images/nodejs-readline-module1.png)

### Contoh 2
![Nodejs-Readline 2](https://github.com/fais-lib/remed-algo/blob/main/node.js/images/nodejs-readline-module2.png)

### Contoh 3
![Nodejs-Readline 3](https://github.com/fais-lib/remed-algo/blob/main/node.js/images/nodejs-readline-module3.png)

### Contoh 4
![Nodejs-Readline 4](https://github.com/fais-lib/remed-algo/blob/main/node.js/images/nodejs-readline-module4.png)

### Contoh 5
![Nodejs-Readline 5](https://github.com/fais-lib/remed-algo/blob/main/node.js/images/nodejs-readline-module5.png)

## Technical Summary
• Arsitektur Berbasis Event: Instance `readline.Interface` mewarisi kelas `EventEmitter`, sehingga interaksi pembacaan baris dikelola secara asinkron melalui pendengar *event* seperti `'line'` dan `'close'`.<br>
• Siklus Hidup Program: Selama antarmuka `readline` masih terbuka pada `process.stdin`, proses Node.js tidak akan berhenti secara otomatis hingga metode `rl.close()` dipanggil.

## Spesifications
• Node.js Official API Documentation (`node:readline`) — Spesifikasi standar modul pembacaan aliran berbasis baris, termasuk dukungan `node:readline/promises` pada versi terbaru.<br>
• POSIX Terminal / TTY Standards — Menjadi acuan kontrol kursor dan karakter baris baru pada antarmuka terminal.

## Compability

| Lingkungan / Versi | Dukungan | Keterangan |
| :--- | :---: | :--- |
| Node.js (v0.12 - v22.x LTS) | Didukung Penuh | Modul inti bawaan untuk seluruh versi Node.js modern. |
| Windows / macOS / Linux | Didukung Penuh | Mendukung terminal Windows (CMD/PowerShell) maupun terminal UNIX/Linux. |
| Browser (Client-Side) | Tidak Didukung | Bergantung pada *stream* sistem operasi dan terminal CLI. |

## Reference
• Refsnes Data. (2026). Node.js Readline Module. W3Schools. w3schools.com<br>
