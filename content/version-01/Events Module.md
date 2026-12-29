---
date: 2026-12-24T09:00:00+07:00
title: Node.js Events Module
group: Node.js
sorts: 27
terms: framework
owner: Aliffia Fitri Syaqillah
description: Pengelolaan event pada Node.js menggunakan EventEmitter
---

## General
Core Concepts of Events in Node.js: Setiap tindakan pada komputer merupakan sebuah event (peristiwa), seperti ketika koneksi dibuat atau file dibuka. Dalam Node.js, objek dapat menghasilkan event. Contohnya, objek `readStream` menghasilkan event ketika sebuah file dibuka atau ditutup.

Getting Started with Events in Node.js: Node.js menggunakan arsitektur berbasis event, yaitu objek yang disebut emitters menghasilkan event dengan nama tertentu. Event tersebut akan memanggil fungsi yang disebut listeners untuk menjalankan perintah tertentu.

EventEmitter Class: Class `EventEmitter` merupakan bagian penting dari arsitektur berbasis event di Node.js. Class ini menyediakan kemampuan untuk membuat dan menangani event khusus (custom events).

## Attribute

| Informasi | Penjelasan |
| --- | --- |
| Creating an Event Emitter | Untuk menggunakan EventEmitter, kita perlu membuat sebuah instance terlebih dahulu. |
| The EventEmitter Object | Objek EventEmitter dapat digunakan untuk menghubungkan fungsi penanganan (event handler) dengan event yang dibuat sendiri. Fungsi tersebut akan dijalankan ketika event dipicu menggunakan metode `emit()`. |
| Passing Arguments to Event Handlers | EventEmitter dapat mengirimkan argumen atau data ke dalam fungsi penanganan event. Dengan begitu, listener dapat menerima informasi ketika sebuah event dipicu. |
| Handling Events Only Once | Metode `once()` digunakan untuk menangani event yang hanya dijalankan satu kali. Meskipun event dipicu berulang kali, listener hanya akan dijalankan pada pemicu pertama. |
| Error Handling | EventEmitter juga dapat digunakan untuk menangani kesalahan (error) yang terjadi ketika sebuah event dijalankan. Event dengan nama `error` dapat ditangani menggunakan listener khusus. |
| Always Handle Errors | Selalu gunakan listener untuk menangani event `error` agar kesalahan yang terjadi dapat diketahui dan ditangani. |
| Use Named Functions for Better Stack Traces | Gunakan fungsi yang memiliki nama agar lebih mudah dikenali ketika terjadi kesalahan dan proses pemeriksaan kode. |
| Clean Up Listeners | Hapus listener yang sudah tidak diperlukan untuk menghindari listener tetap berjalan ketika tidak dibutuhkan. |

## Example

### code snipet 1: Core Concepts of Events

```javascript
let fs = require('fs');
let rs = fs.createReadStream('./databuku.txt');

rs.on('open', function () {
  console.log('File buku berhasil dibuka');
});
```

Kode `require('fs')` digunakan untuk memanggil modul File System agar program dapat mengakses file. Perintah `fs.createReadStream('./databuku.txt')` digunakan untuk membuat aliran pembacaan file bernama `databuku.txt`. Selanjutnya, `rs.on('open', function () {...})` digunakan untuk menjalankan fungsi ketika file berhasil dibuka. Perintah `console.log()` berfungsi menampilkan pesan bahwa file berhasil dibuka.

### code snipet 2: Basic Example

```javascript
// Import the events module
const EventEmitter = require('events');

// Create an event emitter instance
const myEmitter = new EventEmitter();

// Register an event listener
myEmitter.on('bookAdded', () => {
  console.log('Buku berhasil ditambahkan!');
});

// Emit the event
myEmitter.emit('bookAdded');
```

Kode `require('events')` digunakan untuk memanggil modul Events yang menyediakan fitur pengelolaan event di Node.js. Perintah `new EventEmitter()` digunakan untuk membuat objek yang dapat menghasilkan dan menangani event. Selanjutnya, `myEmitter.on('bookAdded', () => {...})` digunakan untuk mendaftarkan fungsi yang akan dijalankan ketika event `bookAdded` terjadi. Perintah `myEmitter.emit('bookAdded')` digunakan untuk memicu event tersebut sehingga pesan yang terdapat dalam fungsi dapat ditampilkan.

### code snipet 3: EventEmitter Class

**Creating an Event Emitter**

```javascript
let events = require('events');
let eventEmitter = new events.EventEmitter();
```

Kode `require('events')` digunakan untuk memanggil modul Events ke dalam program. Selanjutnya, `new events.EventEmitter()` digunakan untuk membuat objek EventEmitter yang berfungsi menghasilkan dan menangani event khusus sesuai kebutuhan program.

**The EventEmitter Object**

```javascript
let events = require('events');
let eventEmitter = new events.EventEmitter();

// Create an event handler:
let myEventHandler = function () {
  console.log('Data buku berhasil diperbarui!');
}

// Assign the event handler to an event:
eventEmitter.on('updateBook', myEventHandler);

// Fire the event:
eventEmitter.emit('updateBook');
```

Kode `myEventHandler` digunakan untuk membuat sebuah fungsi yang akan menampilkan pesan ketika event dijalankan. Perintah `eventEmitter.on('updateBook', myEventHandler)` digunakan untuk menghubungkan fungsi tersebut dengan event bernama `updateBook`. Selanjutnya, `eventEmitter.emit('updateBook')` digunakan untuk memicu event sehingga fungsi `myEventHandler` dijalankan dan pesan berhasil ditampilkan.

### code snipet 4: Common EventEmitter Patterns

**Passing Arguments to Event Handlers**

```javascript
const EventEmitter = require('events');
const emitter = new EventEmitter();

// Emit event with arguments
emitter.on('bookBorrowed', (bookTitle, memberId) => {
  console.log(`${bookTitle} dipinjam oleh anggota ${memberId}`);
});

emitter.emit('bookBorrowed', 'Laskar Pelangi', 105);
```

Kode `emitter.on('bookBorrowed', (bookTitle, memberId) => {...})` digunakan untuk mendaftarkan fungsi yang akan dijalankan ketika event `bookBorrowed` terjadi. Parameter `bookTitle` dan `memberId` digunakan untuk menerima data berupa judul buku dan nomor anggota. Selanjutnya, `emitter.emit('bookBorrowed', 'Laskar Pelangi', 105)` digunakan untuk memicu event sekaligus mengirimkan kedua data tersebut agar ditampilkan melalui `console.log()`.

**Handling Events Only Once**

```javascript
const EventEmitter = require('events');
const emitter = new EventEmitter();

// This listener will be called only once
emitter.once('firstLogin', () => {
  console.log('Anggota berhasil login pertama kali');
});

emitter.emit('firstLogin');
emitter.emit('firstLogin');
```

Kode `emitter.once('firstLogin', () => {...})` digunakan untuk mendaftarkan event listener yang hanya dijalankan satu kali. Perintah `emitter.emit('firstLogin')` digunakan untuk memicu event tersebut. Meskipun perintah `emit()` dijalankan sebanyak dua kali, fungsi hanya akan dijalankan pada pemanggilan pertama karena listener yang menggunakan `once()` akan otomatis berhenti setelah digunakan.

**Error Handling**

```javascript
const EventEmitter = require('events');
const emitter = new EventEmitter();

// Always handle 'error' events
emitter.on('error', (err) => {
  console.error('Terjadi kesalahan:', err.message);
});

// This will trigger the error handler
emitter.emit('error', new Error('Data buku tidak ditemukan'));
```

Kode `emitter.on('error', (err) => {...})` digunakan untuk mendaftarkan fungsi yang bertugas menangani kesalahan ketika event `error` terjadi. Parameter `err` digunakan untuk menerima informasi kesalahan, sedangkan `console.error()` digunakan untuk menampilkan pesan kesalahan tersebut. Selanjutnya, `emitter.emit('error', new Error('Data buku tidak ditemukan'))` digunakan untuk memicu event error dengan memberikan informasi bahwa data buku tidak ditemukan.

### code snipet 5: Best Practices

**Always Handle Errors**

```javascript
// Good practice: Always listen for 'error' events
myEmitter.on('error', (err) => {
  console.error('Terjadi kesalahan pada sistem:', err);
});
```

Kode `myEmitter.on('error', (err) => {...})` digunakan untuk mendaftarkan listener yang akan menangani kesalahan pada EventEmitter. Ketika event `error` terjadi, perintah `console.error()` akan menampilkan informasi kesalahan sehingga masalah yang muncul dapat diketahui.

**Use Named Functions for Better Stack Traces**

```javascript
// Instead of anonymous functions
function handleBookData(data) {
  console.log('Data buku diterima:', data);
}

myEmitter.on('data', handleBookData);
```

Kode `function handleBookData(data)` digunakan untuk membuat fungsi bernama `handleBookData` yang menerima data melalui parameter `data`. Perintah `console.log()` digunakan untuk menampilkan data yang diterima. Selanjutnya, `myEmitter.on('data', handleBookData)` digunakan untuk menghubungkan fungsi tersebut dengan event `data` sehingga fungsi akan dijalankan ketika event terjadi.

**Clean Up Listeners**

```javascript
// Add a listener
const listener = () => console.log('Event peminjaman buku terjadi');

myEmitter.on('borrowBook', listener);

// Later, remove the listener when no longer needed
myEmitter.off('borrowBook', listener);
```

Kode `const listener = () => console.log(...)` digunakan untuk membuat fungsi yang menampilkan pesan ketika event terjadi. Perintah `myEmitter.on('borrowBook', listener)` digunakan untuk mendaftarkan fungsi tersebut sebagai listener pada event `borrowBook`. Selanjutnya, `myEmitter.off('borrowBook', listener)` digunakan untuk menghapus listener yang sudah tidak diperlukan agar tidak dijalankan kembali ketika event dipicu.

## Security and Privacy
Node.js Events tidak secara langsung menyimpan data pengguna, tetapi data yang dikirim melalui `emit()` dapat diterima oleh semua listener pada event tersebut. Oleh karena itu, data sensitif sebaiknya tidak ditampilkan melalui `console.log()` atau dicatat di dalam pesan kesalahan. Event `error` juga perlu ditangani, karena tanpa listener aplikasi dapat berhenti.

## Technical Summary
Node.js Events tidak memiliki ringkasan teknis khusus.

## Spesifications
Node.js Events tidak memiliki spesifikasi teknis khusus.

## Compability
| Fitur | Tersedia di Node.js | Keterangan |
|---|---|---|
| Modul `events` | Ya | Modul bawaan, tidak perlu dipasang |
| Metode `off()` | Ya, mulai versi 10 | Tidak tersedia sebelum Node.js 10 |

## Reference
W3Schools. (n.d.). *Node.js events*. https://www.w3schools.com/nodejs/nodejs_events.asp
