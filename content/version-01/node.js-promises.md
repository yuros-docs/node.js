---
date: 2026-12-29T09:00:00+07:00
title: Nodejs promises
group: Nodejs
sorts: 10
terms: framework
owner: Fiona Ardelia Syafa
description: Penjelasan mengenai promise buat nanganin operasi asinkron dalam Nodejs
---

## General
promise merupakan objek yang didalam javascript yang digunain buat nangangin hasil dari suatu operasi asinkron. Promise ngasih informasi mengenai suatu proses itu berhasil diselesaiin atau malag gagal.

**Promise punya 3 status utama:**
1. **pending:** proses nya masih belum ada status berhasil atau gagal.
2. **fulfilled:** proses nya berhasil selsai.
3. **rejected:** proses nya gagal.

**Membuat Promise**
promise dibuat menggunakan `new Promise()` dengan dua parameter, yaitu:

- **resolve:** buat menandakan bahwa proses berhasil.
- **reject:** buat menandakan bahwa proses mengalami kegagalan.

**Metode dalam Promise**
1. **then():** buat menangani hasil promise yang berhasil selsai.
2. **catch():** buat menangani promise yang gagal.
3. **finally():** buat menjalankan kode pas promise selsai, yang berhasil maupun gagal.

**Promise.all()**
buat menjalankan beberapa promise secara barengan dan nunggu semua selsai. Kalo salah satu promise nya menolak, promise.all bakal langsung ngasilin status rejected.

**Promise.race()**
buat mendapatkan hasil promise pertama yang selesai. yang berhasil atau yang gagal.

## Attribute
- **promise:** objek buat ngelola proses asinkron.
- **pending:** status pas proses belum selesai.
- **fulfilled:** status pas proses berhasil.
- **rejected:** status pas proses gagal.
- **resolve:** nandain promise berhasil.
- **reject:** nandain promise gagal.
- **then():** nanganin hasil keberhasilan.
- **catch():** nanganin kesalahan.
- **finally():** jalanin kode setelah promise selesai.
- **promise.all():** nunggu semua promise selsai.
- **promise.race():** ngambil hasil promise pertama yang selsai.

## Example

### Code Snipet 1
**Membuat promise**

```javascript
const janji = new Promise((resolve, reject) => {
    let berhasil = true;

    if (berhasil) {
        resolve("Data berhasil diproses");
    } else {
        reject("Data gagal diproses");
    }
});

console.log(janji);
```

### Code Snipet 2
**Menggunakan then()**

```javascript
const janji = new Promise((resolve) => {
    resolve("Selamat datang!");
});

janji.then((hasil) => {
    console.log(hasil);
});
```

### Code Snipet 3
**Menggunakan catch()**

```javascript
const janji = new Promise((resolve, reject) => {
    reject(new Error("Data tidak ditemukan"));
});

janji.catch((error) => {
    console.log(error.message);
});
```

### Code Snipet 4
**Menggunakan finally()**

```javascript
const janji = Promise.resolve("Proses berhasil");

janji
    .then((hasil) => {
        console.log(hasil);
    })
    .catch((error) => {
        console.log(error.message);
    })
    .finally(() => {
        console.log("Proses telah selesai");
    });
```

### Code Snipet 5
**Menggunakan promise.all()**

```javascript
const proses1 = Promise.resolve("Data mahasiswa");
const proses2 = Promise.resolve("Data nilai");
const proses3 = Promise.resolve("Data kelas");

Promise.all([proses1, proses2, proses3])
    .then((hasil) => {
        console.log("Semua data berhasil diambil:");
        console.log(hasil);
    })
    .catch((error) => {
        console.log("Terjadi kesalahan:", error.message);
    });
```

## Security and Privacy

penggunaan Promise dapat berkaitan dengan keamanan dan privasi, terutama pas menangani data dari jaringan, file, atau database. Salah satunya hal yang harus diliat itu buat pastiin data yang diterima dari layanan lain diperiksa sebelum digunakan.

## Technical Summary

Promise merupakan mekanisme javascript buat menangani operasi asinkron. Promise memiliki tiga status, yaitu pending, fulfilled, dan rejected.

## Specifications

tidak ditemukan

## Compatibility

| No. | Promise bisa digunakan bareng berbagai fitur dalam JavaScript |
|---|---|
| 1. | Node.js: buat menjalankan JavaScript di luar browser |
| 2. | File System: buat baca dan nulis file secara asinkron |
| 3. | Database: buat ngelakuin operasi pengambilan dan penyimpanan data |
| 4. | HTTP/API: buat ngelakuin komunikasi sama layanan jaringan |
| 5. | Promise dan Async/Await: buat ngelola proses asinkron |

## Reference

W3Schools. (n.d.). *Node.js Promises*. Retrieved December 27, 2026, from https://www.w3schools.com/nodejs/nodejs_promises.asp
