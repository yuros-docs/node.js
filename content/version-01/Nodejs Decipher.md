---
date: 2026-12-28T18:01:00+07:00
title: "Node.js Crypto: Decipher"
group: "Node.js"
sorts: 112
terms: "programing"
owner: Fakhrul Rozi Armadani
description: "Rangkuman lengkap kelas Decipher pada modul crypto Node.js dalam bahasa Indonesia berdasarkan referensi W3Schools, mencakup tabel metode, 5 contoh kode, keamanan dan privasi, ringkasan teknis, spesifikasi, kompatibilitas, serta daftar referensi APA."
---

## General

Kelas **`Decipher`** pada modul bawaan **`crypto`** Node.js digunakan untuk mendekripsi data (*ciphertext* kembali menjadi *plaintext*) yang sebelumnya telah dienkripsi menggunakan `Cipher`. Untuk berhasil melakukan dekripsi, objek `Decipher` wajib dibuat dengan algoritma, kunci (`key`), dan *Initialization Vector* (`iv`) yang persis sama dengan saat proses enkripsi.

## Attribute

Berikut daftar metode utama pada kelas **`Decipher`** berdasarkan referensi W3Schools:

| Method | Description |
| --- | --- |
| `crypto.createDecipheriv()` | Membuat dan mengembalikan objek `Decipher` untuk dekripsi. | 
| `decipher.update()` | Memperbarui `Decipher` dengan potongan data terenkripsi (*ciphertext*) yang akan didekripsi. | 
| `decipher.final()` | Menyelesaikan proses dekripsi dan mengembalikan sisa *plaintext*. Akan melempar *error* jika kunci, IV, *padding*, atau `authTag` tidak valid. | 
| `decipher.setAutoPadding()` | Mengaktifkan atau menonaktifkan penghapusan *PKCS padding* otomatis (bawaan: `true`). |
| `decipher.setAuthTag()` | Menetapkan *authentication tag* dari proses enkripsi mode GCM untuk diverifikasi saat `decipher.final()`. |
| `decipher.setAAD()` | Menetapkan *Additional Authenticated Data* (AAD) yang sama seperti saat enkripsi mode AEAD (seperti GCM). |

## Example

Berikut lima contoh sederhana penggunaan kelas **`Decipher`** pada Node.js:

### code snipet 1

Dekripsi teks dasar `aes-256-cbc` menggunakan `update()` dan `final()`:

```
const crypto = require('crypto');

const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

// Enkripsi
const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
let encrypted = cipher.update('Halo Node.js!', 'utf8', 'hex');
encrypted += cipher.final('hex');

// Dekripsi
const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
let decrypted = decipher.update(encrypted, 'hex', 'utf8');
decrypted += decipher.final('utf8');

console.log('Decrypted:', decrypted);
```

### code snipet 2

Dekripsi terautentikasi `aes-256-gcm` dengan verifikasi `setAuthTag()`:

```
const crypto = require('crypto');

const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(12);

const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
let encrypted = cipher.update('Pesan GCM', 'utf8', 'base64');
encrypted += cipher.final('base64');
const authTag = cipher.getAuthTag();

const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
decipher.setAuthTag(authTag);
let decrypted = decipher.update(encrypted, 'base64', 'utf8');
decrypted += decipher.final('utf8');

console.log('Decrypted:', decrypted);
```

### code snipet 3

Dekripsi `aes-256-gcm` menggunakan `setAAD()` agar metadata tambahan ikut terverifikasi:

```
const crypto = require('crypto');

const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(12);
const aad = Buffer.from('header-metadata-123');

const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
cipher.setAAD(aad);
let encrypted = cipher.update('Data Rahasia', 'utf8', 'hex');
encrypted += cipher.final('hex');
const authTag = cipher.getAuthTag();

const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
decipher.setAAD(aad);
decipher.setAuthTag(authTag);
let decrypted = decipher.update(encrypted, 'hex', 'utf8');
decrypted += decipher.final('utf8');

console.log('Decrypted:', decrypted);
```

### code snipet 4

Menangani kegagalan dekripsi dengan `try-catch` (misalnya ketika `authTag` diubah atau kunci salah):

```
const crypto = require('crypto');

const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(12);

const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
let encrypted = cipher.update('Rahasia', 'utf8', 'hex');
encrypted += cipher.final('hex');
const wrongTag = Buffer.alloc(16, 0);

try {
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(wrongTag);
  let decrypted = decipher.update(encrypted, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  console.log(decrypted);
} catch (err) {
  console.error('Dekripsi gagal: data telah dimodifikasi atau kunci salah.');
}
```

### code snipet 5

Dekripsi tanpa *auto padding* (`setAutoPadding(false)`) untuk blok data kelipatan 16 *byte*:

```
const crypto = require('crypto');

const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
cipher.setAutoPadding(false);
let encrypted = cipher.update(Buffer.from('1234567890123456'), null, 'hex');
encrypted += cipher.final('hex');

const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
decipher.setAutoPadding(false);
let decrypted = decipher.update(encrypted, 'hex', 'utf8');
decrypted += decipher.final('utf8');

console.log('Decrypted:', decrypted);
```

## Security and Privacy
- Wajib Verifikasi `authTag` pada Mode GCM: Jangan pernah menggunakan hasil `decipher.update()` sebelum `decipher.final()` berhasil memverifikasi `authTag` dan tidak melempar *error*.
- Gunakan `createDecipheriv()`, Bukan `createDecipher()`: Metode lama `createDecipher()` sudah usang dan tidak aman.
- Tangani Kesalahan Secara Aman: Jangan menampilkan detail *stack trace* OpenSSL kepada pengguna akhir ketika `decipher.final()` gagal, guna menghindari kebocoran informasi (*padding oracle attack*).

## Technical Summary
- Objek Sekali Pakai: Setelah `decipher.final()` dipanggil, instance `Decipher` tidak dapat dipakai ulang.
- Urutan Pemanggilan pada GCM: `setAAD()` (bila ada) dan `setAuthTag()` harus dipanggil sebelum `decipher.final()`.
- Berbasis Stream: Turunan dari `stream.Transform` sehingga dapat digunakan dengan `.pipe()` untuk mendekripsi file besar secara efisien.

## Spesifications
- Modul Node.js: `crypto` (bawaan Node.js, berbasis OpenSSL)
- Kelas: `Decipher` (turunan `stream.Transform`)
- Fungsi Pembuat: `crypto.createDecipheriv(algorithm, key, iv[, options])`
- Encoding Umum: `'utf8'`, `'hex'`, `'base64'`, `'buffer'`

## Compability

| Fitur / Algoritma | Node.js (`crypto`) | Web Crypto API (Browser) | Python (`cryptography`) | Java (`javax.crypto`) |
| :--- | :--- | :--- | :--- | :--- |
| **Dekripsi AES-CBC** | `createDecipheriv('aes-256-cbc', ...)` | `crypto.subtle.decrypt({ name: 'AES-CBC' })` | `Cipher(...).decryptor()` | `Cipher.init(DECRYPT_MODE, ...)` |
| **Dekripsi AES-GCM** | `createDecipheriv('aes-256-gcm', ...)` | `crypto.subtle.decrypt({ name: 'AES-GCM' })` | `AESGCM.decrypt()` | `GCMParameterSpec` + `DECRYPT_MODE` |
| **Verifikasi Tag** | `decipher.setAuthTag()` | Menyatu pada akhir *ciphertext* | Menyatu pada akhir *ciphertext* | Menyatu pada akhir *ciphertext* |

## Reference

* Node.js. (n.d.). *Crypto — Class: Decipher*. Node.js Documentation. https://nodejs.org/api/crypto.html#class-decipher
* W3Schools. (n.d.). *Node.js Crypto Decipher*. https://www.w3schools.com/nodejs/ref_decipher.asp
