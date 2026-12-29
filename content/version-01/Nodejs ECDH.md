---
date: 2026-12-28T18:01:00+07:00
title: "Node.js Crypto: ECDH"
group: "Node.js"
sorts: 114
terms: "programing"
owner: Fakhrul Rozi Armadani
description: "Rangkuman lengkap kelas ECDH pada modul crypto Node.js dalam bahasa Indonesia berdasarkan referensi W3Schools, mencakup tabel metode, 5 contoh kode, keamanan dan privasi, ringkasan teknis, spesifikasi, kompatibilitas, serta daftar referensi APA."
---

## General

Kelas **`ECDH` (*Elliptic Curve Diffie-Hellman*)** pada modul bawaan **`crypto`** Node.js adalah varian modern dari protokol pertukaran kunci Diffie-Hellman yang menggunakan kriptografi kurva eliptis (*Elliptic Curve Cryptography*). Dibandingkan Diffie-Hellman klasik, ECDH menawarkan tingkat keamanan yang setara dengan ukuran kunci jauh lebih kecil serta proses komputasi yang jauh lebih cepat.

## Attribute

Berikut daftar metode utama pada kelas **`ECDH`** berdasarkan referensi W3Schools:

| Method | Description | 
| --- | --- |
| `crypto.createECDH()` | Membuat objek `ECDH` menggunakan kurva eliptis yang ditentukan. | 
| `ecdh.generateKeys()` | Menghasilkan pasangan kunci privat dan publik ECDH serta mengembalikan kunci publik. |
| `ecdh.computeSecret()` | Menghitung kunci rahasia bersama (*shared secret*) menggunakan kunci publik pihak lain. | 
| `ecdh.getPublicKey()` | Mengembalikan kunci publik ECDH yang telah dihasilkan. |
| `ecdh.getPrivateKey()` | Mengembalikan kunci privat ECDH yang telah dihasilkan. | 
| `ecdh.setPublicKey()` | Menetapkan kunci publik secara manual (jarang dipakai pada alur normal). |
| `ecdh.setPrivateKey()` | Menetapkan kunci privat secara manual. | 
| `ECDH.convertKey()` | Mengonversi format titik kunci publik antar format (`compressed`, `uncompressed`, `hybrid`). | 

## Example

Berikut lima contoh sederhana penggunaan kelas **`ECDH`** pada Node.js:

### code snipet 1

Pertukaran kunci ECDH dasar menggunakan kurva `secp256k1`:

```
const crypto = require('crypto');

const alice = crypto.createECDH('secp256k1');
const aliceKey = alice.generateKeys();

const bob = crypto.createECDH('secp256k1');
const bobKey = bob.generateKeys();

const aliceSecret = alice.computeSecret(bobKey);
const bobSecret = bob.computeSecret(aliceKey);

console.log('ECDH match?', aliceSecret.equals(bobSecret));
```

### code snipet 2

Menggunakan *encoding* `'base64'` dan kurva standar web `prime256v1` (P-256):

```
const crypto = require('crypto');

const alice = crypto.createECDH('prime256v1');
const alicePublic = alice.generateKeys('base64');

const bob = crypto.createECDH('prime256v1');
const bobPublic = bob.generateKeys('base64');

const aliceSecret = alice.computeSecret(bobPublic, 'base64', 'hex');
const bobSecret = bob.computeSecret(alicePublic, 'base64', 'hex');

console.log('Match (P-256):', aliceSecret === bobSecret);
```

### code snipet 3

Menggunakan format kunci publik terkompresi (`'compressed'`) untuk menghemat ukuran data:

```
const crypto = require('crypto');

const ecdh = crypto.createECDH('secp256k1');
ecdh.generateKeys();

const uncompressed = ecdh.getPublicKey('hex', 'uncompressed');
const compressed = ecdh.getPublicKey('hex', 'compressed');

console.log('Uncompressed length:', uncompressed.length);
console.log('Compressed length:', compressed.length);
```

### code snipet 4

Mengonversi format kunci publik menggunakan metode statis `crypto.ECDH.convertKey()`:

```
const crypto = require('crypto');

const ecdh = crypto.createECDH('secp256k1');
const pubHex = ecdh.generateKeys('hex', 'uncompressed');

const compressedHex = crypto.ECDH.convertKey(
  pubHex,
  'secp256k1',
  'hex',
  'hex',
  'compressed'
);

console.log('Compressed:', compressedHex);
```

### code snipet 5

Menggabungkan *shared secret* ECDH dengan SHA-256 untuk menurunkan kunci enkripsi AES-256:

```
const crypto = require('crypto');

const alice = crypto.createECDH('prime256v1');
const bob = crypto.createECDH('prime256v1');
alice.generateKeys();
bob.generateKeys();

const sharedSecret = alice.computeSecret(bob.getPublicKey());
const aesKey = crypto.createHash('sha256').update(sharedSecret).digest();

console.log('Kunci AES-256 (hex):', aesKey.toString('hex'));
```

## Security and Privacy
- Pilih Kurva yang Aman: Gunakan kurva yang diakui secara luas seperti `prime256v1` (NIST P-256), `secp384r1` (P-384), atau `secp256k1`. Daftar kurva yang didukung mesin dapat dilihat lewat `crypto.getCurves()`.
- Rentan terhadap *Man-in-the-Middle* (MitM): Seperti DH klasik, ECDH murni tidak memverifikasi identitas lawan bicara. Selalu padukan dengan tanda tangan digital atau sertifikat TLS.
- Proses *Shared Secret* dengan KDF: Gunakan *Key Derivation Function* (HKDF atau SHA-256) sebelum memakai hasil `computeSecret()` sebagai kunci AES.
- Rahasiakan Kunci Privat: Jangan pernah mengekspos hasil `getPrivateKey()` ke luar proses atau ke dalam *log*.

## Technical Summary
- Kesamaan Kurva Wajib: Kedua pihak harus memakai `curveName` yang sama saat memanggil `crypto.createECDH()`.
- Efisiensi Ukuran: Kunci publik ECDH 256-bit menawarkan keamanan setara dengan kunci DH klasik 3072-bit.
- Dukungan Kompresi Titik: Format `'compressed'` memangkas ukuran kunci publik hampir separuh dibandingkan `'uncompressed'` tanpa mengurangi keamanan.

## Spesifications
- Modul Node.js: `crypto` (bawaan Node.js, berbasis OpenSSL)
- Kelas: `ECDH`
- Fungsi Pembuat: `crypto.createECDH(curveName)
- Metode Statis: `crypto.ECDH.convertKey(key, curve[, inputEncoding[, outputEncoding[, format]]])`
- Kurva Umum: `'prime256v1'` (P-256), `'secp256k1'`, `'secp384r1'` (P-384)

## Compability

| Fitur | Node.js (`crypto`) | Web Crypto API (Browser) | Python (`cryptography`) | Java (`javax.crypto`) |
| --- | --- | --- | --- | --- |
| **Pembuatan Kunci** | `createECDH(curve)` | `crypto.subtle.generateKey({ name: 'ECDH' })` | `ec.generate_private_key()` | `KeyPairGenerator.getInstance("EC")` |
| **Perhitungan Rahasia** | `ecdh.computeSecret()` | `crypto.subtle.deriveBits()` | `private_key.exchange(ec.ECDH(), ...)` | `KeyAgreement.getInstance("ECDH")` |

## Reference

* Node.js. (n.d.). *Crypto — Class: ECDH*. Node.js Documentation. https://nodejs.org/api/crypto.html#class-ecdh
* W3Schools. (n.d.). *Node.js Crypto ECDH*. https://www.w3schools.com/nodejs/ref_ecdh.asp
