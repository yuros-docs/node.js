---
date: 2026-12-28T18:01:00+07:00
title: "Node.js Crypto: DiffieHellman"
group: "Node.js"
sorts: 113
terms: "programing"
owner: Fakhrul Rozi Armadani
description: "Rangkuman lengkap kelas DiffieHellman pada modul crypto Node.js dalam bahasa Indonesia berdasarkan referensi W3Schools, mencakup tabel metode, 5 contoh kode, keamanan dan privasi, ringkasan teknis, spesifikasi, kompatibilitas, serta daftar referensi APA."
---

## General

Kelas **`DiffieHellman`** pada modul bawaan **`crypto`** Node.js digunakan untuk melakukan pertukaran kunci **Diffie-Hellman (DH)**. Protokol ini memungkinkan dua pihak (misalnya Alice dan Bob) untuk secara independen menghasilkan kunci rahasia bersama (*shared secret*) melalui saluran komunikasi yang tidak aman, hanya dengan saling bertukar kunci publik dan parameter grup (`prime` dan `generator`).

## Attribute

Berikut daftar metode utama pada kelas **`DiffieHellman`** berdasarkan referensi W3Schools:

| Method | Description |
| --- | --- | 
| `crypto.createDiffieHellman()` | Membuat objek `DiffieHellman` dengan panjang bit bilangan prima atau nilai prima tertentu. |
| `dh.computeSecret()` | Menghitung kunci rahasia bersama (*shared secret*) menggunakan kunci publik pihak lain. |
| `dh.getPrime()` | Mengembalikan bilangan prima (`prime`) yang digunakan oleh objek DH. | 
| `dh.getGenerator()` | Mengembalikan nilai generator yang digunakan oleh objek DH. |
| `dh.getPublicKey()` | Mengembalikan kunci publik yang telah dihasilkan. | 
| `dh.getPrivateKey()` | Mengembalikan kunci privat yang telah dihasilkan. |
| `dh.setPublicKey()` | Menetapkan kunci publik secara manual. | 
| `dh.setPrivateKey()` | Menetapkan kunci privat secara manual. | 

## Example

Berikut lima contoh sederhana penggunaan kelas **`DiffieHellman`** pada Node.js:

### code snipet 1

Pertukaran kunci dasar antara Alice dan Bob hingga menghasilkan *shared secret* yang identik:

```
const crypto = require('crypto');

const alice = crypto.createDiffieHellman(2048);
const aliceKey = alice.generateKeys();

const bob = crypto.createDiffieHellman(alice.getPrime(), alice.getGenerator());
const bobKey = bob.generateKeys();

const aliceSecret = alice.computeSecret(bobKey);
const bobSecret = bob.computeSecret(aliceKey);

console.log('Sama?', aliceSecret.equals(bobSecret));
```

### code snipet 2

Menggunakan *encoding* `'hex'` saat menghasilkan kunci dan menghitung rahasia bersama:

```
const crypto = require('crypto');

const alice = crypto.createDiffieHellman(1024);
const alicePublicHex = alice.generateKeys('hex');

const bob = crypto.createDiffieHellman(
  alice.getPrime('hex'), 'hex',
  alice.getGenerator('hex'), 'hex'
);
const bobPublicHex = bob.generateKeys('hex');

const aliceSecret = alice.computeSecret(bobPublicHex, 'hex', 'hex');
const bobSecret = bob.computeSecret(alicePublicHex, 'hex', 'hex');

console.log('Match (hex):', aliceSecret === bobSecret);
```

### code snipet 3

Memeriksa nilai `prime`, `generator`, `publicKey`, dan `privateKey` dari objek DH:

```
const crypto = require('crypto');

const dh = crypto.createDiffieHellman(512);
dh.generateKeys();

console.log('Prime (hex):', dh.getPrime('hex').slice(0, 32) + '...');
console.log('Generator (hex):', dh.getGenerator('hex'));
console.log('Public Key (hex):', dh.getPublicKey('hex').slice(0, 32) + '...');
console.log('Private Key (hex):', dh.getPrivateKey('hex').slice(0, 32) + '...');
```

### code snipet 4

Menggunakan grup Diffie-Hellman standar (`crypto.getDiffieHellman('modp14')`):

```
const crypto = require('crypto');

const alice = crypto.getDiffieHellman('modp14');
const bob = crypto.getDiffieHellman('modp14');

alice.generateKeys();
bob.generateKeys();

const aliceSecret = alice.computeSecret(bob.getPublicKey());
const bobSecret = bob.computeSecret(alice.getPublicKey());

console.log('modp14 match?', aliceSecret.equals(bobSecret));
```

### code snipet 5

Menurunkan kunci AES-256 (32 *byte*) dari *shared secret* DH menggunakan SHA-256:

```
const crypto = require('crypto');

const alice = crypto.getDiffieHellman('modp14');
const bob = crypto.getDiffieHellman('modp14');
alice.generateKeys();
bob.generateKeys();

const sharedSecret = alice.computeSecret(bob.getPublicKey());
const aesKey = crypto.createHash('sha256').update(sharedSecret).digest();

console.log('Panjang kunci AES:', aesKey.length, 'byte');
```

## Security and Privacy
- Rentan terhadap *Man-in-the-Middle* (MitM): Diffie-Hellman murni tidak mengautentikasi identitas pihak lawan. Kombinasikan dengan sertifikat digital (TLS) atau tanda tangan digital.
- Gunakan *Key Derivation Function* (KDF): Jangan gunakan *shared secret* mentah langsung sebagai kunci enkripsi simetris; proses terlebih dahulu melalui HKDF atau hash kriptografis seperti SHA-256.
- Lindungi Kunci Privat: Nilai `getPrivateKey()` tidak boleh pernah dibagikan atau ditulis ke dalam *log*.

## Technical Summary
- Kesamaan Parameter Grup: Kedua pihak wajib memakai nilai `prime` dan `generator` yang persis sama sebelum memanggil `computeSecret()`.
- Kecepatan Pembuatan `prime`: Pembuatan bilangan prima baru ukuran besar (`createDiffieHellman(2048)`) cukup berat bagi CPU; gunakan grup baku `crypto.getDiffieHellman('modp14')` untuk mempercepat inisialisasi.
- Alternatif Modern: Untuk performa lebih tinggi dengan ukuran kunci lebih kecil, pertimbangkan menggunakan **ECDH**.

## Spesifications
- Modul Node.js: `crypto` (bawaan Node.js, berbasis OpenSSL)
- Kelas: `DiffieHellman` dan `DiffieHellmanGroup`
- Fungsi Pembuat: `crypto.createDiffieHellman(...)` dan `crypto.getDiffieHellman(groupName)`
- Standar Grup Populer: `modp14` (2048-bit), `modp15` (3072-bit), `modp16` (4096-bit)

## Compability

| Fitur | Node.js (`crypto`) | Python (`cryptography`) | Java (`javax.crypto`) | OpenSSL CLI |
| :--- | :--- | :--- | :--- | :--- |
| **Pembuatan Grup/Kunci** | `createDiffieHellman()` / `getDiffieHellman()` | `dh.generate_parameters()` | `KeyPairGenerator.getInstance("DH")` | `openssl dhparam` |
| **Perhitungan Rahasia** | `dh.computeSecret()` | `private_key.exchange()` | `KeyAgreement.getInstance("DH")` | `openssl pkeyutl -derive` |

## Reference

* Node.js. (n.d.). *Crypto — Class: DiffieHellman*. Node.js Documentation. https://nodejs.org/api/crypto.html#class-diffiehellman
* W3Schools. (n.d.). *Node.js Crypto DiffieHellman*. https://www.w3schools.com/nodejs/ref_diffiehellman.asp
