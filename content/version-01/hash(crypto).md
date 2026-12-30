---
date: 2026-12-24T09:00:00+07:00
title: "hash (crypto)"
group: "nodejs"
sorts: 37
terms: "runtime"
owner: Aston Kelana Untara
description: "dokumentasi hash (crypto)"
---

## General

Hash mengubah data berukuran berapa pun menjadi berukuran tetap. Prosesnya satu arah dan tidak memakai kunci.
Dibuat dengan: crypto.createHash(algorithm[, options])

FUNGSI
- hash.update(data[, inputEncoding]) : menambahkan data; boleh berkali-kali.
- hash.digest([encoding])            : menghasilkan digest; hanya sekali.
- hash.copy()                        : menyalin state hash saat ini.
- crypto.getHashes()                 : daftar algoritma yang tersedia.


## Attribute

```
algorithm      : 'sha256', 'sha384', 'sha512', 'sha3-256', dll.
data           : string, Buffer, TypedArray, atau DataView.
inputEncoding  : 'utf8', 'hex', 'base64', 'latin1', dll. (untuk string).
encoding       : 'hex', 'base64', 'base64url', 'binary'; kosong = Buffer.
key (Hmac)     : string, Buffer, TypedArray, DataView, atau KeyObject.
privateKey     : PEM (string/Buffer), KeyObject private, atau objek opsi.
publicKey      : PEM, KeyObject public, sertifikat X.509, atau objek opsi.
signature      : Buffer/TypedArray/DataView, atau string + encoding.
padding        : RSA_PKCS1_PADDING (default RSA) atau RSA_PKCS1_PSS_PADDING.
saltLength     : panjang salt untuk PSS.
passphrase     : pembuka private key terenkripsi.
dsaEncoding    : 'der' (default) atau 'ieee-p1363' untuk DSA/ECDSA.
outputLength   : panjang keluaran untuk XOF seperti shake256.
```

## Example

1. SHA-256 dasar
```
const crypto = require('node:crypto');
console.log(crypto.createHash('sha256').update('Halo Dunia').digest('hex'));
```

2. Update bertahap
```
const crypto = require('node:crypto');
const hash = crypto.createHash('sha256');
hash.update('bagian 1;');
hash.update('bagian 2');
console.log(hash.digest('base64'));`
```

3. copy()
```
const crypto = require('node:crypto');
const dasar = crypto.createHash('sha256').update('prefix:');
const a = dasar.copy().update('A').digest('hex');
const b = dasar.copy().update('B').digest('hex');
console.log(a !== b); // true
```

4. hash file dengan stream
```
const crypto = require('node:crypto');
const fs = require('node:fs');
fs.writeFileSync('contoh.txt', 'isi file');
const hash = crypto.createHash('sha256');
fs.createReadStream('contoh.txt')
  .on('data', (chunk) => hash.update(chunk))
  .on('end', () => console.log(hash.digest('hex')))
  .on('error', console.error);
```

5. SHA3-512
```
const crypto = require('node:crypto');
const d = crypto.createHash('sha3-512').update('data').digest();
console.log(d.length, 'byte'); // 64 byte
```


## Security and Privacy

- Kerahasiaan butuh enkripsi (misalnya AES-GCM).
- Hash dari data yang mudah ditebak (NIK, nomor HP, email) bisa dicocokkan
  dengan cara mencoba semua kemungkinan.
- Password: jangan pakai SHA-256 biasa. Gunakan scrypt, Argon2, bcrypt,
  atau PBKDF2 dengan salt unik. Contoh PBKDF2 di W3Schools memakai 100.000
  iterasi; cek rekomendasi OWASP terbaru karena angkanya lebih tinggi.
- Jangan menulis password, secret key, atau private key ke log. Beberapa
  contoh W3Schools mencetaknya demi pembelajaran.
- Simpan kunci di secret manager, KMS, atau HSM, bukan di kode sumber.
- Tanda tangan digital membuktikan pemegang kunci, sehingga dapat
  mengaitkan dokumen dengan identitas seseorang.
- Public key harus berasal dari sumber tepercaya.


## Technical Summary

```
Fungsi  | Kunci            | Integritas | Asal pesan        | Output
--------|------------------|------------|-------------------|-------------
Hash    | tidak ada        | terbatas   | tidak             | digest
Hmac    | satu, rahasia    | ya         | ya, antar pemegang| MAC
Sign    | private key      | ya         | ya                | signature
Verify  | public key       | memeriksa  | memeriksa         | true/false
```

## Spesifications
```
Runtime   : Node.js, modul bawaan 'node:crypto' (tanpa npm install).
Mesin     : OpenSSL.
Bahasa    : JavaScript (CommonJS atau ES Module), juga TypeScript.
Standar   : SHA-2 (FIPS 180-4), SHA-3 (FIPS 202), HMAC (RFC 2104),
            RSA (RFC 8017), ECDSA (FIPS 186-5), EdDSA (RFC 8032).
Ukuran    : MD5 128 bit, SHA-1 160 bit, SHA-256 256 bit, SHA-512 512 bit.
            MD5 dan SHA-1 tidak aman untuk keperluan keamanan.
Stream    : Hash dan Hmac turunan Transform; Sign dan Verify turunan
            Writable.
```
## Compability
| Fitur / API | Versi Node.js | Catatan |
| --- | --- | --- |
| `createHash`, `createHmac`, `createSign`, `createVerify`, `update`, `digest`, `sign`, `verify` | 0.1.92 | Sejak rilis awal |
| `timingSafeEqual` | 6.6.0 | - |
| `generateKeyPairSync` | 10.12.0 | - |
| `KeyObject`, `createSecretKey` | 11.6.0 | - |
| `crypto.sign()` / `crypto.verify()` | 12.0.0 | - |
| `hash.copy()` | 13.1.0 | - |
| Encoding `'base64url'` | 14.18.0 / 15.7.0 | - |

| Versi Node.js | Status (per Desember 2026) | Keterangan |
| --- | --- | --- |
| Node 26 | LTS | Sejak Oktober 2026; disarankan untuk proyek baru |
| Node 24 | LTS maintenance | Sampai April 2028 |
| Node 22 | LTS maintenance | Sampai April 2027 |
| Node 20 ke bawah | End-of-life | Sudah tidak didukung |

| Aspek | Detail |
| --- | --- |
| Sistem operasi | Windows, Linux, macOS |
| Browser | `node:crypto` tidak tersedia; gunakan Web Crypto API |
| Algoritma | Bergantung pada versi OpenSSL; cek dengan `getHashes()` |
## Reference

W3Schools. (n.d.). Hash (Crypto). https://www.w3schools.com/nodejs/ref_hash.asp

W3Schools. (n.d.). Hmac (Crypto). https://www.w3schools.com/nodejs/ref_hmac.asp

W3Schools. (n.d.). Sign (Crypto). https://www.w3schools.com/nodejs/ref_sign.asp

W3Schools. (n.d.). Verify (Crypto). https://www.w3schools.com/nodejs/ref_verify.asp

Node.js Releasers. (2026). Evolving the Node.js Release Schedule . https://nodejs.org/en/blog/announcements/evolving-the-nodejs-release-schedule
