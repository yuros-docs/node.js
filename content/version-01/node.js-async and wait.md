---
date: 2026-12-29T09:00:00+07:00
title: Nodejs async/await
group: Nodejs
sorts: 11
terms: framework
owner: Fiona Ardelia Syafa
description: Penjelasan mengenai penggunaan async/await buat ngelola operasi asinkron di Nodejs
---

## General

async/await merupakan cara untuk menangani operasi asinkron dalam Nodejs. Fitur ini dibuat berdasarkan promise dan membuat penulisan kode menjadi lebih sederhana dan gampang dibaca.

1. **async:** buat nandain sebuah fungsi sebagai fungsi asinkron. Fungsi yang menggunakan async bakal ngembaliin promise.
2. **await:** buat nunggu hasil dari promise sebelum melanjutkan perintah selanjutnya dalam fungsi asinkron.

Error Handling dengan async/await

async/await bisa digabungkan dengan `try...catch` buat menangani kesalahan yang mungkin terjadi selama proses asinkron.

- `try` digunakan untuk menjalankan proses yang berpotensi mengalami kesalahan.
- `catch` digunakan untuk menangani kesalahan tersebut.

## Attribute

- **async:** nandain fungsi sebagai fungsi asinkron.
- **await:** nunggu hasil promise.
- **promise:** objek yang wakilin hasil operasi asinkron.
- **try:** jalanin kode yang ngalamin kesalahan.
- **catch:** nangangin kesalahan.
- **promise.all():** jalanin beberapa promise secara barengan.
- **sequential:** jalanin proses secara berurutan.
- **parallel:** jalanin beberapa proses secara barengan.

## Example

### Code Snipet 1

**Membuat fungsi async**

```javascript
async function tampilkanPesan() {
    return "Belajar Async/Await";
}

tampilkanPesan().then((hasil) => {
    console.log(hasil);
});
```

### Code Snipet 2

**Menggunakan await**

```javascript
function ambilData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data mahasiswa berhasil diambil");
        }, 1000);
    });
}

async function tampilkanData() {
    const hasil = await ambilData();
    console.log(hasil);
}

tampilkanData();
```

### Code Snipet 3

**Membaca file dengan async/await**

```javascript
const fs = require('fs').promises;

async function bacaFile() {
    try {
        const data = await fs.readFile('data.txt', 'utf8');
        console.log(data);
    } catch (error) {
        console.log("Gagal membaca file:", error.message);
    }
}

bacaFile();
```

### Code Snipet 4

**Menangani kesalahan dengan try/catch**

```javascript
async function periksaData() {
    try {
        const hasil = await Promise.reject(
            new Error("Data tidak ditemukan")
        );

        console.log(hasil);
    } catch (error) {
        console.log("Terjadi kesalahan:", error.message);
    }
}

periksaData();
```

### Code Snipet 5

**Menjalankan beberapa promise dengan promise.all()**

```javascript
function ambilData(id) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data ke-" + id);
        }, 1000);
    });
}

async function tampilkanSemuaData() {
    const hasil = await Promise.all([
        ambilData(1),
        ambilData(2),
        ambilData(3)
    ]);

    console.log(hasil);
}

tampilkanSemuaData();
```

## Security and Privacy

penggunaan async/await perlu lihat keamanan data dan penangan kesalahan, Salah satunya, jangan nampilin informasi sensitif ke pengguna melalui pesan kesalahan.

## Technical Summary

async/await merupakan fitur javascript yang mempermudah pengelolaan operasi asinkron berbasis Promise.

Kata kunci `async` digunakan untuk membuat fungsi asinkron, sedangkan `await` digunakan untuk menunggu hasil Promise.

## Spesifications
tidak ditemukan

## Compatibility

async/await bisa digunakan bareng berbagai fitur dalam javascript, seperti:

| No. | Fitur atau Teknologi | Fungsi |
|---|---|---|
| 1. | Nodejs | buat menjalankan javascript diluar browser |
| 2. | File System | buat baca dan nulis file secara asinkron |
| 3. | Database | buat ngelakuin operasi pengambilan dan penyimpanan data |
| 4. | HTTP/API | buat ngelakuin komunikasi sama layanan jaringan |
| 5. | Promise dan async/await | buat ngelola proses asinkron |

## Reference

W3Schools. (n.d.). *Node.js Async/Await*. Retrieved December 27, 2026, from https://www.w3schools.com/nodejs/nodejs_async_await.asp
