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
error Handling atau penanganan kesalahan adalah proses mengelola kesalahan yang terjadi pas program lagi dijalankan. Di Nodejs, kesalahan dapat terjadi karena berbagai hal, seperti kesalahan penulisan kode, file yang tidak ditemukan, atau masalah koneksi jaringan.

**Jenis-jenis eror di Nodejs**
1. **Syntax error:** terjadi ketika ada kesalahan dalam aturan penulisan kode javascript.
2. **Type error:** terjadi ketika operasi dilakukan pada tipe data yang ga sesuai.
3. **Reference error:** terjadi pas program menggunakan variabel yang belum didefinisiin.
4. **System error:** suatu kesalahan yang berhubungan dengan sistem tempat program dijalanin.

**Cara menangani error**
1. **error first callback:** merupakan penanganan kesalahan yang umum digunakan di modul bawaan Nodejs. Parametr pertama callback buat nerima informasi kesalahan.
2. **try....catch:** buat nanganin kesalahan yang terjadi pas program dijalanin.
3. **finally:** buat jalanin kode setelah proses try/catch selesai.
4. **global error handling:** Nodejs punya mekanisme untuk menangani kesalahan yang tidak tertangani melalui event seperti `uncaughtException` dan `unhandledRejection`.

Mekanisme ini perlu digunakan dengan hati-hati dan bukan pengganti penanganan kesalahan pada setiap proses.

## Attribute
- **error handling:** proses nanganin kesalahan program.
- **syntax error:** kesalahan penulisan sintaks.
- **type error:** kesalahan penggunaan tipe data.
- **reference error:** kesalahan penggunaan variabel yang belum didefinisikan.
- **system error:** kesalahan yang berhubungan sama sistem.
- **try:** jalanin kode yang bisa jadi ngalamin kesalahan.
- **catch:** nanganin kesalahan.
- **finally:** jalanin kode setelah try/catch selesai.
- **throw:** ngehasilin kesalahan.
- **uncaught exception:** kesalahan yang tidak tertangani secara sinkron.
- **unhandled rejection:** promise rejection yang tidak ditangani.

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
**Error first callback**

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
**Menangani error dengan async/await**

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

error Handling memiliki hubungan penting dengan keamanan dan privasi aplikasi. Salah satunya, jangan mengabaikan kesalahan tanpa melakukan penanganan.

## Technical Summary

jenis kesalahan yang umum ditemukan meliputi syntax error, type error, reference error, dan system error. Beberapa metode penanganan kesalahan adalah error first callback, try...catch, finally, dan mekanisme global error handling.

## Spesifications
tidak ditemukan

## Compatibility

| No. | Async/Await bisa digunakan bareng berbagai fitur dalam JavaScript |
|---|---|
| 1. | **Node.js:** nanganin kesalahan dari modul bawaan. |
| 2. | **File System:** nanganin kesalahan pas baca atau nulis file. |
| 3. | **Database:** nanganin kesalahan pas melakukan operasi penyimpanan dan pengambilan data. |
| 4. | **HTTP/API:** nanganin kesalahan komunikasi dengan layanan eksternal. |
| 5. | **Async/Await:** nanganin kesalahan menggunakan `try...catch`. |
| 6. | **Promise:** nanganin Promise yang mengalami rejection. |

## Reference

W3Schools. (n.d.). *Node.js Error Handling*. Retrieved December 27, 2026, from https://www.w3schools.com/nodejs/nodejs_error_handling.asp
