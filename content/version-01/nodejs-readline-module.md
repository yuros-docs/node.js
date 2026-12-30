---
date: 2026-12-24T09:00:00+07:00
title: "Node.js Readline Module"
group: "Node.js"
sorts: 27
terms: "runtime"
owner: Mohandes Faiz Ezzati
description: "Dokumentasi penggunaan modul bawaan readline di Node.js untuk membaca aliran data input baris demi baris."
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

###  code snipet 1
```javascript
const readline = require('readline');

const rlDasar = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
console.log('Readline 1: Interface berhasil dibuat');
rlDasar.close();
```

###  code snipet 2
```javascript
const readline = require('readline');
const { Readable } = require('stream');

const inputSimulasi = Readable.from(['Algoritma Pemrograman\n']);
const rlTanya = readline.createInterface({ input: inputSimulasi, output: process.stdout });
rlTanya.question('Masukkan mata kuliah: ', (jawaban) => {
  console.log(`Readline 2: Mata kuliah dipilih -> ${jawaban}`);
  rlTanya.close();
});
```

###  code snipet 3
```javascript
const readline = require('readline');
const { Readable } = require('stream');

const barisStream = Readable.from(['Baris pertama\n', 'Baris kedua\n']);
const rlBaris = readline.createInterface({ input: barisStream });
rlBaris.on('line', (line) => {
  console.log(`Readline 3 (event line): ${line}`);
});
```

###  code snipet 4
```javascript
const readline = require('readline');
const { Readable } = require('stream');

const tutupStream = Readable.from(['Selesai\n']);
const rlTutup = readline.createInterface({ input: tutupStream });
rlTutup.on('line', () => {});
rlTutup.on('close', () => {
  console.log('Readline 4: Sesi pembacaan input telah ditutup');
});
```

###  code snipet 5
```javascript
const readline = require('readline');

readline.cursorTo(process.stdout, 0);
console.log('Readline 5: Posisi kursor diatur ulang ke kolom 0');
```

## Security and Privacy
• Sanitasi Input Pengguna (Command Injection): Masukan teks yang dibaca melalui `readline` tidak boleh langsung diteruskan ke eksekusi perintah sistem (`child_process.exec`) tanpa validasi ketat guna mencegah serangan *Command Injection*.<br>
• Penanganan Data Sensitif: Input standar `readline` menampilkan karakter yang diketik secara terbuka di terminal dan menyimpannya dalam riwayat sesi (*history*), sehingga tidak aman digunakan untuk membaca kata sandi atau kunci rahasia tanpa penyamaran karakter.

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
- Refsnes Data. (2026). Node.js Readline Module. W3Schools. w3schools.com
