---
date: 2026-12-24T09:00:00+07:00
title: "Node.js Testing Apps"
group: "Node.js"
sorts: 2
terms: "runtime"
owner: Salsabila Lutfiyah Azizah (1251170094-3C)
description: "Transliterasi dan 5 contoh pengujian aplikasi Node.js menggunakan assert dan node:test"
---

## General
Testing memastikan aplikasi bekerja sesuai harapan. Jenis umumnya: unit test (satu fungsi), integration test (gabungan komponen), dan end-to-end test (alur lengkap). Node.js modern memiliki modul bawaan assert dan node:test (test runner bawaan) untuk melakukan unit testing tanpa instalasi pustaka eksternal.

## Attribute
- `node:assert` (`strictEqual`, `deepStrictEqual`, `throws`)
- `node:test` (`test()`)
- Sokongan *async/await*

## Example
###  code snipet 1
Pengujian kesetaraan ketat dengan assert.strictEqual
```
const assert = require('assert');
assert.strictEqual(2 + 2, 4);
```
###  code snipet 2
Pengujian objek mendalam dengan assert.deepStrictEqual
```
const assert = require('assert');
assert.deepStrictEqual({ a: 1 }, { a: 1 });
```
###  code snipet 3
Memastikan fungsi melempar error dengan assert.throws
```
const assert = require('assert');
assert.throws(() => { throw new Error('Gagal'); }, Error);
```
###  code snipet 4
Menulis tes dengan node:test
```
const test = require('node:test');
const assert = require('node:assert');
test('pengurangan benar', () => {
  assert.strictEqual(10 - 3, 7);
 });
```
###  code snipet 5
Tes asinkron dengan node:test
```
const test = require('node:test');
const assert = require('node:assert');
test('tes async', async () => {
  const hasil = await Promise.resolve(42);
  assert.strictEqual(hasil, 42);
 });
```
## Security and Privacy
Gunakan data sintetik atau fixture terasing semasa menjalankan ujian agar kredensial, token, dan data peribadi pengguna sebenar tidak terdedah dalam log CI/CD.

## Technical Summary
Modul `node:test` bertindak sebagai test runner terbina dalam yang boleh digabungkan dengan `node:assert` untuk semakan kesetaraan ketat dan ralat tak segerak.

## Spesifications
- Runtime: Node.js Moden
- Modul: assert, node:test

## Compability
| Ciri / Modul | Node.js Lama | Node.js Moden (18/20+) | Catatan |
| :--- | :--- | :--- | :--- |
| `assert.strictEqual` | Disokong | Disokong | Bandingkan nilai & jenis secara ketat |
| `assert.deepStrictEqual` | Disokong | Disokong | Sesuai untuk objek/tatasusunan bersarang |
| `node:test` | Tidak tersedia | Disokong terbina dalam | Tidak perlu pemasangan pakej luaran |

## Reference
Node.js Testing. (t.t.). W3Schools. Diambil 26 Desember 2026, dari https://www.w3schools.com/nodejs/nodejs_testing.asp
