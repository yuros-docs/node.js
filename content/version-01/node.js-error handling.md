---
date: 2026-12-29T09:00:00+07:00
title: Nodejs eror handling
group: Nodejs
sorts: 12
terms: framework
owner: Fiona Ardelia Syafa
description: Penjelasan mengenai penanganan kesalahan dalam aplikasi Nodejs
---

## General

#### Pengertian Error Handling

Error Handling atau penanganan kesalahan adalah proses mengelola kesalahan yang terjadi pas program lagi dijalankan. Di Nodejs, kesalahan dapat terjadi karena berbagai hal, seperti kesalahan penulisan kode, file yang tidak ditemukan, atau masalah koneksi jaringan.

Jenis-Jenis Error di Nodejs

1. **Syntax Error:** Terjadi ketika ada kesalahan dalam aturan penulisan kode JavaScript.
2. **Type Error:** Terjadi ketika operasi dilakukan pada tipe data yang ga sesuai.
3. **Reference Error:** Terjadi pas program menggunakan variabel yang belum didefinisiin.
4. **System Error:** Suatu kesalahan yang berhubungan dengan sistem tempat program dijalanin.

Cara Menangani Error

1. **Error First Callback:** Merupakan penanganan kesalahan yang umum digunakan di modul bawaan Nodejs. Parameter pertama callback buat nerima informasi kesalahan.
2. **try...catch:** Buat nanganin kesalahan yang terjadi pas program dijalanin.
3. **finally:** Buat jalanin kode setelah proses try/catch selesai.
4. **Global Error Handling:** Nodejs punya mekanisme untuk menangani kesalahan yang tidak tertangani melalui event seperti `uncaughtException` dan `unhandledRejection`. Mekanisme ini perlu digunakan dengan hati-hati dan bukan pengganti penanganan kesalahan pada setiap proses.

## Attribute

- **Error Handling:** Proses nanganin kesalahan program.
- **Syntax Error:** Kesalahan penulisan sintaks.
- **Type Error:** Kesalahan penggunaan tipe data.
- **Reference Error:** Kesalahan penggunaan variabel yang belum didefinisikan.
- **System Error:** Kesalahan yang berhubungan sama sistem.
- **try:** Jalanin kode yang bisa jadi ngalamin kesalahan.
- **catch:** Nanganin kesalahan.
- **finally:** Jalanin kode setelah try/catch selesai.
- **throw:** Ngehasilin kesalahan.
- **Uncaught Exception:** Kesalahan yang tidak tertangani secara sinkron.
- **Unhandled Rejection:** Promise rejection yang tidak ditangani.

## Example

### Code Snipet 1

**Menggunakan try...catch**

```javascript
try {
    let hasil = JSON.parse('{"nama":"Andi"}');
    console.log(hasil.nama);
} catch (error) {
    console.log("Terjadi kesalahan:", error.message);
}
```

### Code Snipet 2

**Menggunakan finally**

```javascript
try {
    console.log("Program sedang berjalan");
} catch (error) {
    console.log("Terjadi kesalahan");
} finally {
    console.log("Program telah selesai");
}
```

### Code Snipet 3

**Menggunakan throw**

```javascript
function periksaUmur(umur) {
    if (umur < 0) {
        throw new Error("Umur tidak boleh negatif");
    }

    return "Umur valid";
}

try {
    console.log(periksaUmur(-5));
} catch (error) {
    console.log("Kesalahan:", error.message);
}
```

### Code Snipet 4

**Error First Callback**

```javascript
const fs = require('fs');

fs.readFile('data.txt', 'utf8', (error, data) => {
    if (error) {
        console.log("Gagal membaca file:", error.message);
        return;
    }

    console.log("Isi file:", data);
});
```

### Code Snipet 5

**Menangani Error dengan async/await**

```javascript
async function ambilData() {
    try {
        const hasil = await Promise.reject(
            new Error("Data gagal ditemukan")
        );

        console.log(hasil);
    } catch (error) {
        console.log("Terjadi kesalahan:", error.message);
    } finally {
        console.log("Proses selesai");
    }
}

ambilData();
```

## Security and Privacy

Error Handling memiliki hubungan penting dengan keamanan dan privasi aplikasi. Salah satunya, jangan mengabaikan kesalahan tanpa melakukan penanganan.

## Technical Summary

Jenis kesalahan yang umum ditemukan meliputi syntax error, type error, reference error, dan system error. Beberapa metode penanganan kesalahan adalah error first callback, try...catch, finally, dan mekanisme global error handling.

## Spesification
tidak ditemukan

## Compatibility

Async/await bisa digunakan bareng berbagai fitur dalam JavaScript, seperti:

| No. | Fitur atau Teknologi | Fungsi |
|---|---|---|
| 1. | Nodejs | Nanganin kesalahan dari modul bawaan. |
| 2. | File System | Nanganin kesalahan pas baca atau nulis file. |
| 3. | Database | Nanganin kesalahan pas melakukan operasi penyimpanan dan pengambilan data. |
| 4. | HTTP/API | Nanganin kesalahan komunikasi dengan layanan eksternal. |
| 5. | Async/Await | Nanganin kesalahan menggunakan try...catch. |
| 6. | Promise | Nanganin Promise yang mengalami rejection. |

## Reference

W3Schools. (n.d.). *Node.js Error Handling*. Retrieved December 27, 2026, from https://www.w3schools.com/nodejs/nodejs_error_handling.asp
