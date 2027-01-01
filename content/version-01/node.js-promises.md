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

Pengertian Promise

Promise merupakan objek yang didalam JavaScript yang digunain buat nangangin hasil dari suatu operasi asinkron. Promise ngasih informasi mengenai suatu proses itu berhasil diselesaiin atau malag gagal.

 Status Promise

Promise punya 3 status utama:

1. **Pending:** Proses nya masih belum ada status berhasil atau gagal.
2. **Fulfilled:** Proses nya berhasil selsai.
3. **Rejected:** Proses nya gagal.

Membuat Promise

Promise dibuat menggunakan `new Promise()` dengan dua parameter, yaitu:

- **resolve:** Buat menandakan bahwa proses berhasil.
- **reject:** Buat menandakan bahwa proses mengalami kegagalan.

Metode dalam Promise

1. **then():** Buat menangani hasil promise yang berhasil selsai.
2. **catch():** Buat menangani promise yang gagal.
3. **finally():** Buat menjalankan kode pas promise selsai, yang berhasil maupun gagal.

Promise.all()
Buat menjalankan beberapa promise secara barengan dan nunggu semua selsai. Kalo salah satu promise nya menolak, Promise.all bakal langsung ngasilin status rejected.

Promise.race()
buat mendapatkan hasil promise pertama yang selesai, yang berhasil atau yang gagal.

## Attribute

- **Promise:** Objek buat ngelola proses asinkron.
- **Pending:** Status pas proses belum selesai.
- **Fulfilled:** Status pas proses berhasil.
- **Rejected:** Status pas proses gagal.
- **Resolve:** Nandain promise berhasil.
- **Reject:** Nandain promise gagal.
- **then():** Nanganin hasil keberhasilan.
- **catch():** Nanganin kesalahan.
- **finally():** Jalanin kode setelah promise selesai.
- **Promise.all():** Nunggu semua promise selsai.
- **Promise.race():** Ngambil hasil promise pertama yang selsai.

## Example

### Code Snipet 1

**Membuat Promise**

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

**Menggunakan Promise.all()**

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

Penggunaan Promise dapat berkaitan dengan keamanan dan privasi, terutama pas menangani data dari jaringan, file, atau database. Salah satunya hal yang harus diliat itu buat pastiin data yang diterima dari layanan lain diperiksa sebelum digunakan.

## Technical Summary

Promise merupakan mekanisme JavaScript buat menangani operasi asinkron. Promise memiliki tiga status, yaitu pending, fulfilled, dan rejected.

### Specifications

Tidak ditemukan.

## Compatibility

Promise bisa digunakan bareng berbagai fitur dalam JavaScript, seperti:

| No. | Fitur atau Teknologi | Fungsi |
|---|---|---|
| 1. | Node.js | Buat menjalankan JavaScript di luar browser. |
| 2. | File System | Buat baca dan nulis file secara asinkron. |
| 3. | Database | Buat ngelakuin operasi pengambilan dan penyimpanan data. |
| 4. | HTTP/API | Buat ngelakuin komunikasi sama layanan jaringan. |
| 5. | Promise dan Async/Await | Buat ngelola proses asinkron. |

## Reference

W3Schools. (n.d.). *Node.js Promises*. Retrieved December 27, 2026, from https://www.w3schools.com/nodejs/nodejs_promises.asp
