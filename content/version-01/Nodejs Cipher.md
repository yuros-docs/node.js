---
date: 2026-12-28T18:01:00+07:00
title: "Node.js Crypto: Cipher"
group: "Node.js"
sorts: 111
terms: "programing"
owner: Fakhrul Rozi Armadani
description: "Rangkuman lengkap kelas Cipher pada modul crypto Node.js dalam bahasa Indonesia berdasarkan referensi W3Schools, mencakup tabel metode, 5 contoh kode, keamanan dan privasi, ringkasan teknis, spesifikasi, kompatibilitas, serta daftar referensi APA."
---

## General
Kelas Cipher pada modul bawaan crypto Node.js digunakan untuk mengenkripsi data (plaintext menjadi ciphertext) menggunakan algoritma kriptografi simetris (seperti aes-256-cbc atau aes-256-gcm). Objek Cipher dibuat menggunakan metode crypto.createCipheriv(algorithm, key, iv) dan dapat digunakan baik secara langsung melalui metode update()/final() maupun sebagai stream (Transform).


## Attribute

Berikut daftar metode utama pada kelas **`Cipher`** berdasarkan referensi W3Schools:

| Method | Description |
| :--- | :--- |
| `crypto.createCipheriv()` | Membuat dan mengembalikan objek `Cipher` untuk enkripsi. | 
| `cipher.update()` | Memperbarui `Cipher` dengan potongan data (*plaintext*) yang akan dienkripsi. |
| `cipher.final()` | Menyelesaikan proses enkripsi dan mengembalikan sisa *ciphertext*. Setelah dipanggil, objek `Cipher` tidak dapat digunakan lagi. | 
| `cipher.setAutoPadding()` | Mengaktifkan atau menonaktifkan *PKCS padding* otomatis (bawaan: `true`). | 
| `cipher.getAuthTag()` | Mengembalikan *authentication tag* (`Buffer`) untuk mode enkripsi terautentikasi seperti GCM. Harus dipanggil setelah `cipher.final()`. |
| `cipher.setAAD()` | Menetapkan *Additional Authenticated Data* (AAD) pada mode AEAD (seperti GCM) untuk diverifikasi tanpa ikut dienkripsi. | 

## Example

Berikut lima contoh sederhana penggunaan kelas **`Cipher`** pada Node.js:

### code snipet 1

Enkripsi teks dasar menggunakan `aes-256-cbc` dengan `update()` dan `final()`:

```
const crypto = require('crypto');

const algorithm = 'aes-256-cbc';
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

const cipher = crypto.createCipheriv(algorithm, key, iv);
let encrypted = cipher.update('Halo Node.js!', 'utf8', 'hex');
encrypted += cipher.final('hex');

console.log('IV:', iv.toString('hex'));
console.log('Encrypted:', encrypted);
```

### code snipet 2

Memanggil `cipher.update()` beberapa kali secara bertahap sebelum memanggil `cipher.final()`:

```
const crypto = require('crypto');

const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);
const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);

let encrypted = cipher.update('Bagian pertama, ', 'utf8', 'hex');
encrypted += cipher.update('bagian kedua.', 'utf8', 'hex');
encrypted += cipher.final('hex');

console.log('Encrypted:', encrypted);
```

### code snipet 3

Enkripsi terautentikasi menggunakan `aes-256-gcm` dan mengambil *authentication tag* dengan `getAuthTag()`:

```
const crypto = require('crypto');

const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(12);
const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);

let encrypted = cipher.update('Data Rahasia GCM', 'utf8', 'base64');
encrypted += cipher.final('base64');
const authTag = cipher.getAuthTag();

console.log('Encrypted (base64):', encrypted);
console.log('Auth Tag (hex):', authTag.toString('hex'));
```

### code snipet 4

Menambahkan *Additional Authenticated Data* (AAD) dengan `setAAD()` pada mode `aes-256-gcm`:

```
const crypto = require('crypto');

const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(12);
const aad = Buffer.from('header-metadata-123');

const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
cipher.setAAD(aad);

let encrypted = cipher.update('Pesan penting', 'utf8', 'hex');
encrypted += cipher.final('hex');

console.log('Encrypted:', encrypted);
console.log('Auth Tag:', cipher.getAuthTag().toString('hex'));
```

### code snipet 5

Menonaktifkan *auto padding* dengan `setAutoPadding(false)` untuk data yang panjangnya kelipatan ukuran blok (16 *byte* untuk AES):

```
const crypto = require('crypto');

const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);
const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
cipher.setAutoPadding(false);

// Panjang tepat 16 byte
const plaintext = Buffer.from('1234567890123456');
let encrypted = cipher.update(plaintext, null, 'hex');
encrypted += cipher.final('hex');

console.log('Encrypted (no padding):', encrypted);
```

## Security and Privacy
- Gunakan `createCipheriv()`, Bukan `createCipher()`: Metode lama `crypto.createCipher()` sudah usang (*deprecated*) dan dihapus di Node.js modern karena menurunkan kunci secara tidak aman tanpa IV.
- IV Harus Acak dan Unik: Selalu buat IV baru dengan `crypto.randomBytes()` untuk setiap proses enkripsi. Menggunakan ulang IV yang sama dengan kunci yang sama (terutama pada mode GCM) dapat merusak kerahasiaan data.
- Prioritaskan Mode AEAD (`aes-256-gcm`): Mode ini tidak hanya mengenkripsi data, tetapi juga menghasilkan `authTag` untuk menjamin data tidak dimodifikasi pihak ketiga.
- Manajemen Kunci: Jangan menuliskan kunci rahasia secara langsung di dalam kode sumber (*hardcoded*). Gunakan variabel lingkungan atau layanan manajemen kunci (KMS).

## Technical Summary
- Objek Sekali Pakai: Setelah `cipher.final()` dipanggil, instance `Cipher` tidak dapat digunakan kembali untuk enkripsi berikutnya.
- Berbasis Stream: `Cipher` adalah turunan dari `stream.Transform`, sehingga mendukung pemrosesan file berukuran besar menggunakan `.pipe()`.
- Panjang Kunci dan IV: Algoritma `aes-256-cbc` membutuhkan kunci 32 *byte* dan IV 16 *byte*; `aes-256-gcm` membutuhkan kunci 32 *byte* dan IV 12 *byte* (rekomendasi standar).

## Spesifications
- Modul Node.js: `crypto` (bawaan Node.js, berbasis OpenSSL)
- Kelas: `Cipher` (turunan `stream.Transform`)
- Fungsi Pembuat: `crypto.createCipheriv(algorithm, key, iv[, options])`
- Encoding Umum: `'utf8'`, `'hex'`, `'base64'`, `'buffer'`

## Compability

| Fitur / Algoritma | Node.js (`crypto`) | Web Crypto API (Browser) | Python (`cryptography`) | Java (`javax.crypto`) |
| --- | --- | --- | --- | --- |
| **Enkripsi AES-CBC** | `createCipheriv('aes-256-cbc', ...)` | `crypto.subtle.encrypt({ name: 'AES-CBC' })` | `Cipher(algorithms.AES, modes.CBC)` | `Cipher.getInstance("AES/CBC/PKCS5Padding")` |
| **Enkripsi AES-GCM** | `createCipheriv('aes-256-gcm', ...)` | `crypto.subtle.encrypt({ name: 'AES-GCM' })` | `AESGCM` | `Cipher.getInstance("AES/GCM/NoPadding")` |
| **Dukungan AAD** | `cipher.setAAD()` | Properti `additionalData` | Parameter `associated_data` | `cipher.updateAAD()` |

## Reference

* Node.js. (n.d.). *Crypto — Class: Cipher*. Node.js Documentation. https://nodejs.org/api/crypto.html#class-cipher
* W3Schools. (n.d.). *Node.js Crypto Cipher*. https://www.w3schools.com/nodejs/ref_cipher.asp
