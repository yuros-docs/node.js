---
date: 2026-12-24T09:00:00+07:00
title: "hmac (crypto)"
group: "nodejs"
sorts: 37
terms: "runtime"
owner: Aston Kelana Untara
description: "dokumentasi hmac (crypto)"
---

## General

HMAC adalah hash yang digabung dengan kunci rahasia. Gunanya memastikan
data tidak diubah dan berasal dari pihak yang memegang kunci.
HMAC bukan enkripsi: isi pesan tetap terbaca.
Dibuat dengan: crypto.createHmac(algorithm, key[, options])

FUNGSI
- hmac.update(data[, inputEncoding]) : menambahkan data.
- hmac.digest([encoding])            : menghasilkan kode HMAC; hanya sekali.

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

1. hmac dasar
```
const crypto = require('node:crypto');
const key = crypto.randomBytes(32);
console.log(crypto.createHmac('sha256', key).update('pesan').digest('hex'));
```

2. Update bertahap
```
const crypto = require('node:crypto');
const hmac = crypto.createHmac('sha512', crypto.randomBytes(64));
hmac.update('header.');
hmac.update('payload');
console.log(hmac.digest('base64url'));
```

3. verifikasi timing attack
```
const crypto = require('node:crypto');
const key = crypto.randomBytes(32);
const buat = (m) => crypto.createHmac('sha256', key).update(m).digest();
function cocok(pesan, mac) {
  const harapan = buat(pesan);
  return mac.length === harapan.length && crypto.timingSafeEqual(mac, harapan);
}
const mac = buat('transfer=100');
console.log(cocok('transfer=100', mac)); // true
console.log(cocok('transfer=900', mac)); // false
```

4. keyObject
```
const crypto = require('node:crypto');
const key = crypto.createSecretKey(crypto.randomBytes(32));
console.log(crypto.createHmac('sha256', key).update('data').digest('hex'));
```

5. tanda tangan permintaan API
```
const crypto = require('node:crypto');
const crypto = require('node:crypto');
const secret = crypto.randomBytes(32);
const waktu = new Date().toISOString();
const teks = ['POST', '/api/users', JSON.stringify({ id: 1 }), waktu].join('\n');
const sig = crypto.createHmac('sha256', secret).update(teks).digest('hex');
console.log({ 'X-Timestamp': waktu, 'X-Signature': sig });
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
