---
date: 2026-12-28T10:00:00+07:00
title: "CRYPTO MODULE"
group: "NODE.JS"
sorts: 30
terms: "programing, NODE.JS, Crypto module"
owner: Habil Aditya Darmawan
description: "Dokumentasi mengenai NODE.JS Crypto module"
---

## General
Modul `crypto` menyediakan fungsi kriptografi dan dibangun di atas library OpenSSL. Pemakaiannya diawali dengan `require('crypto')`.
 
- **Hash** mengubah data menjadi rangkaian karakter dengan panjang tetap dan bersifat satu arah. Algoritma yang disarankan antara lain SHA-256 dan SHA-512. MD5 dan SHA-1 sudah dianggap lemah.
- **Password hashing** memakai fungsi yang sengaja dibuat lambat, seperti `scrypt`, ditambah salt, yaitu nilai acak yang berbeda untuk setiap pengguna.
- **HMAC** menggabungkan hash dengan kunci rahasia untuk memastikan pesan tidak diubah dan berasal dari pihak yang memegang kunci. HMAC tidak mengenkripsi pesan.
- **Enkripsi simetris**, contohnya AES, memakai satu kunci yang sama untuk enkripsi dan dekripsi.
- **Enkripsi asimetris**, contohnya RSA, memakai pasangan kunci. Public key digunakan untuk mengenkripsi dan private key untuk mendekripsi.
- **Digital signature** dibuat dengan private key dan diperiksa dengan public key untuk membuktikan keaslian data.
- **Data acak yang aman** dapat dibuat dengan `randomBytes()`, misalnya untuk salt, kunci, dan initialization vector (IV).

## Attribute

| Modul | Method | Fungsi |
|----|----|----|
| Crypto | `createHash()` | Membuat hash. |
| Crypto | `createHmac()` | Membuat HMAC. |
| Crypto | `scryptSync()` | Menurunkan kunci atau hash dari password. |
| Crypto | `createCipheriv()` | Mengenkripsi data dengan kunci simetris. |
| Crypto | `timingSafeEqual()` | Membandingkan dua nilai rahasia dengan waktu yang konstan. |

## Example

### Contoh 1: Menyimpan dan memeriksa password dengan `scrypt`

```
const crypto = require('crypto');
 
function hashPassword(password) {
  const salt = crypto.randomBytes(16);
  const hash = crypto.scryptSync(password, salt, 64);
  return { salt, hash };
}
 
function verifyPassword(password, salt, hash) {
  const attempt = crypto.scryptSync(password, salt, 64);
  return crypto.timingSafeEqual(attempt, hash);
}
 
const { salt, hash } = hashPassword('rahasia123');
console.log(verifyPassword('rahasia123', salt, hash)); // true
console.log(verifyPassword('salah', salt, hash));      // false
```

### Contoh 2: Enkripsi dan dekripsi dengan AES-256-GCM

```
const crypto = require('crypto');
 
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(12);
 
const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
const encrypted = Buffer.concat([cipher.update('Pesan rahasia', 'utf8'), cipher.final()]);
const tag = cipher.getAuthTag();
 
const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
decipher.setAuthTag(tag);
const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
 
console.log(decrypted.toString('utf8')); // Pesan rahasia
```

### Contoh 3: Membuat hash SHA-256

```
const crypto = require('crypto');

const hash = crypto.createHash('sha256').update('Belajar Node.js').digest('hex');
console.log(hash); // 64 karakter heksadesimal
```

### Contoh 4: Memeriksa keaslian pesan dengan HMAC

```
const crypto = require('crypto');

const key = crypto.randomBytes(32);
const sign = (pesan) => crypto.createHmac('sha256', key).update(pesan).digest();

const tag = sign('Transfer 1000');
console.log(crypto.timingSafeEqual(tag, sign('Transfer 1000'))); // true
console.log(crypto.timingSafeEqual(tag, sign('Transfer 9000'))); // false
```

### Contoh 5: Digital signature dengan RSA

```
const crypto = require('crypto');

const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
const data = Buffer.from('Dokumen penting');

const signature = crypto.sign('sha256', data, privateKey);
console.log(crypto.verify('sha256', data, publicKey, signature)); // true
```

## Security and Privacy
Password tidak boleh disimpan sebagai teks biasa atau hanya di-hash dengan MD5 atau SHA-1. Kunci rahasia tidak boleh ditulis langsung di kode, dan IV tidak boleh dipakai ulang dengan kunci yang sama. Mode terautentikasi seperti GCM lebih disarankan karena dapat mendeteksi perubahan data. Perbandingan nilai rahasia sebaiknya memakai `timingSafeEqual()` untuk mencegah timing attack.

## Technical Summary
Gunakan Crypto dengan algoritma modern dan data acak yang dibuat oleh `randomBytes()`. Versi sinkron seperti `scryptSync()` menahan event loop, sehingga pada server lebih baik memakai versi asinkron `scrypt()`.

## Specifications
tidak ada spesifikasi khusus yang dicantumkan sumber dokumentasi

## Compatibility

| Teknologi | Kompatibilitas | Keterangan |
|----|----|----|
| CommonJS | Didukung | Modul dipanggil dengan `require()`. |
| ES Modules | Didukung | Modul dipanggil dengan `import`. |
| TypeScript | Didukung | Memerlukan tipe dari paket `@types/node`. |
| Express.js | Didukung | Dapat digunakan di dalam route maupun middleware. |
| Peramban | Terbatas | Kriptografi di peramban memakai Web Crypto API. |

## Reference

- W3Schools. (n.d.). *Node.js crypto module*. https://www.w3schools.com/nodejs/nodejs_crypto.asp
