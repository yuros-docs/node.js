---
date: 2026-12-24T09:00:00+07:00
title: "sign (crypto)"
group: "nodejs"
sorts: 37
terms: "runtime"
owner: Aston Kelana Untara
description: "dokumentasi sign (crypto)"
---

## General

Sign membuat tanda tangan digital dengan PRIVATE KEY.
Dibuat dengan: crypto.createSign(algorithm[, options])

FUNGSI
- sign.update(data[, inputEncoding])      : menambahkan data.
- sign.sign(privateKey[, outputEncoding]) : menghasilkan tanda tangan.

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

1. rsa dasar
```
const crypto = require('node:crypto');
const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
const s = crypto.createSign('SHA256').update('dokumen');
console.log(s.sign(privateKey, 'base64'));
```

2. ECDSA P-256
```
const crypto = require('node:crypto');
const { privateKey } = crypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' });
console.log(crypto.createSign('SHA256').update('data').sign(privateKey, 'hex'));
```

3. RSA-PSS
```
const crypto = require('node:crypto');
const { privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 3072 });
const sig = crypto.createSign('SHA256').update('data').sign({
  key: privateKey,
  padding: crypto.constants.RSA_PKCS1_PSS_PADDING,
  saltLength: crypto.constants.RSA_PSS_SALTLEN_DIGEST,
});
console.log(sig.length, 'byte');
```

4. private key terenkripsi
```
const crypto = require('node:crypto');
const passphrase = crypto.randomBytes(24).toString('hex');
const { privateKey } = crypto.generateKeyPairSync('rsa', {
  modulusLength: 2048,
  publicKeyEncoding: { type: 'spki', format: 'pem' },
  privateKeyEncoding: {
    type: 'pkcs8', format: 'pem', cipher: 'aes-256-cbc', passphrase,
  },
});
const s = crypto.createSign('SHA256').update('rahasia');
console.log(s.sign({ key: privateKey, passphrase }, 'hex'));
```

5. Ed25519 (memakai crypto.sign, bukan createSign)
```
const crypto = require('node:crypto');
const { privateKey } = crypto.generateKeyPairSync('ed25519');
const sig = crypto.sign(null, Buffer.from('data'), privateKey);
console.log(sig.length, 'byte'); // 64 byte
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
Pola kerja: buat objek -> update() -> digest()/sign()/verify().
Objek dipakai sekali untuk hasil akhir.
Pilih Hash untuk checksum, Hmac untuk dua pihak yang berbagi rahasia,
Sign/Verify bila penerima tidak boleh bisa memalsukan tanda tangan.
Hash tanpa kunci hanya menjamin integritas bila digest pembandingnya
didapat dari jalur tepercaya.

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
https://nodejs.org/en/blog/announcements/evolving-the-nodejs-release-schedule
