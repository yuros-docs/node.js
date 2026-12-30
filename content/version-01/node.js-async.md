---
date: 2026-12-29T09.00+07.00
title: Nodejs async
group: Nodejs
sorts: 9
terms: asynchronous, synchronous, callback, non-blocking, event loop
owner: Fiona Ardelia Syafa
description: Penjelasan mengenai pemrograman asinkron dalam Nodejs
---


## General
Pengertian Nodejs async
asynchronous merupakan metode pemrograman yang memungkinkan suatu proses berjalan tanpa menunggu proses lainnya selesai duluan

perbedaan synchronous dan asynchronous
-synchronous: proses yang dijalankan secara berurutan. Program harus nyelesaiin satu pekerjaan dulu sebelum melanjutkan pekerjaan selanjutnya
- asynchronous: proses yang memungkinkan program menjalankan pekerjaan lain sambil nunggu suatu proses selsai

Mengindari callback hell
callback hell merupakan kondisi ketika banyak fungsi callback ditulis secara menumpuk.Bisa membuat kode menjadi sulit dibaca dan dikelola

Buat ngatasin nya programmer bisa menggunakan promise atau async

## Attribute
- synchronous: proses yang berjalan secara berurutan
- asynchronous: proses yang tidak harus menunggu pekerjaan lain selesai 
- blocking: kondisi pas proses menghambat eksekusi berikutnya
- non-blocking:  proses yang memungkinkan pekerjaan lain tetap berjalan
- callback: fungsi yang dijalanin setelah proses terntentu selesai
- event loop: mekanisme yang ngebantu Nodejs ngatur operasi asinkron
## Example

### Code Snipet 1

**Menggunakan setTimeout()**

```javascript
console.log("Program dimulai");

setTimeout(() => {
    console.log("Proses selesai");
}, 2000);

console.log("Program tetap berjalan");
```

### Code Snipet 2

**Membaca file secara asynchronous**

```javascript
const fs = require('fs');

fs.readFile('data.txt', 'utf8', (err, data) => {
    if (err) {
        console.log("Terjadi kesalahan:", err.message);
        return;
    }

    console.log("Isi file:", data);
});

console.log("Proses membaca file dimulai");
```

### Code Snipet 3

**Membuat callback sederhana**

```javascript
function tampilkanData(callback) {
    setTimeout(() => {
        callback("Data berhasil diterima");
    }, 1000);
}

tampilkanData((hasil) => {
    console.log(hasil);
});
```

### Code Snipet 4

**Menjalankan dua proses asynchronous**

```javascript
console.log("Mulai");

setTimeout(() => {
    console.log("Proses pertama selesai");
}, 1000);

setTimeout(() => {
    console.log("Proses kedua selesai");
}, 2000);

console.log("Menunggu proses");
```

### Code Snipet 5

**Menggunakan Promise.all()**

```javascript
const proses1 = Promise.resolve("Data pertama");
const proses2 = Promise.resolve("Data kedua");

Promise.all([proses1, proses2])
    .then((hasil) => {
        console.log(hasil);
    })
    .catch((error) => {
        console.log(error);
    });
```

## Security and Privacy
asynchronous bisa berhubungan sama keamanan dan privasi pas digunain buat akses file, database, atau jaringan. Salah satunya itu kesalahan dalam proses pembacaan file perlu ditangani biar informasi kesalahan ga ditampilin secara berlebihan

## Technical Summary
asynchronous merupakan konsep penting di Nodejs, dia bisa menjalankan operasi tanpa harus nunggu seluruh proses selsai

## Spesifications
tidak ditemukan 

## Compatibility
| No. | Asynchronous bisa digunakan bareng berbagai fitur dalam JavaScript |
|---|---|
| 1. | Node.js: buat menjalankan JavaScript di luar browser |
| 2. | File System: buat baca dan nulis file secara asinkron |
| 3. | Database: buat ngelakuin operasi pengambilan dan penyimpanan data |
| 4. | HTTP/API: buat ngelakuin komunikasi sama layanan jaringan |
| 5. | Promise dan Async/Await: buat ngelola proses asinkron |

## Reference
W3Schools. (n.d.). *Node.js Asynchronous Programming*. Retrieved December 27, 2026, from https://www.w3schools.com/nodejs/nodejs_async.asp

