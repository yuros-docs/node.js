---
date: 2026-12-24T09:00:00+07:00.
title: "Node.js Test Runner"
group: "Node.js"
sorts: 76
terms: "Runtime"
owner: "Mutia Irzaini Rahma
description: "Dokumentasi lengkap mengenai modul bawaan Node.js Test Runner (node:test) untuk menulis dan menjalankan pengujian otomatis tanpa pustaka pihak ketiga."
---

## General
Node.js Test Runner (`node:test`) adalah modul bawaan (*built-in module*) yang diperkenalkan untuk memudahkan pengembang menulis dan menjalankan pengujian otomatis (*unit test* maupun *integration test*) di JavaScript secara langsung tanpa perlu memasang *framework* pihak ketiga seperti Jest atau Mocha. Modul ini biasanya dipasangkan dengan modul bawaan `node:assert` untuk memvalidasi hasil keluaran dari kode yang diuji.

## Attribute
Berikut adalah atribut dan fungsi utama yang digunakan dalam `node:test`:
- **test(name, fn)**: Fungsi utama untuk mendefinisikan satu kasus uji (*test case*) dengan nama dan fungsi *callback*.
- **describe(name, fn)**: Digunakan untuk mengelompokkan beberapa pengujian yang saling berkaitan ke dalam satu *test suite*.
- **it(name, fn)**: Alias dari `test()` yang umum digunakan di dalam blok `describe()` agar kode pengujian lebih mudah dibaca.
- **before() / after()**: *Hook* yang dijalankan satu kali sebelum atau sesudah seluruh pengujian dalam suatu cakupan selesai.
- **beforeEach() / afterEach()**: *Hook* yang dijalankan sebelum atau sesudah setiap kasus uji individu dieksekusi.
- **t.skip() / t.todo()**: Opsi konteks untuk melewati (*skip*) pengujian tertentu atau menandainya sebagai rencana pengerjaan (*todo*).

## Example
Berikut adalah 5 contoh pendek penggunaan Node.js Test Runner (`node:test`):

### code snipet 1
Pengujian sinkron sederhana menggunakan `node:test` dan `node:assert`:
```javascript
import test from 'node:test';
import assert from 'node:assert/strict';

test('penjumlahan sederhana', () => {
  assert.strictEqual(2 + 2, 4);
});
```

### code snipet 2
Pengujian asinkron menggunakan `async/await`:
```javascript
import test from 'node:test';
import assert from 'node:assert/strict';

test('pengujian async berhasil', async () => {
  const hasil = await Promise.resolve('ok');
  assert.strictEqual(hasil, 'ok');
});
```

### code snipet 3
Mengelompokkan pengujian dengan `describe` dan `it`:
```javascript
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

describe('Operasi Matematika', () => {
  it('harus mengalikan dua angka', () => {
    assert.strictEqual(3 * 4, 12);
  });
});
```

### code snipet 4
Menggunakan *hook* `beforeEach` untuk menyiapkan data uji:
```javascript
import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

let angka;
beforeEach(() => { angka = 10; });

describe('Pengujian dengan Hook', () => {
  it('nilai awal harus 10', () => {
    assert.strictEqual(angka, 10);
  });
});
```

### code snipet 5
Melewati (*skip*) pengujian sementara waktu:
```javascript
import test from 'node:test';

test('pengujian yang dilewati', { skip: 'Belum siap dijalankan' }, () => {
  throw new Error('Tidak akan dieksekusi');
});
```

## Security and Privacy
- **Isolasi Eksekusi**: Secara bawaan, Node.js Test Runner dapat menjalankan file pengujian dalam proses terpisah (*child process*) atau isolasi konteks untuk mencegah pencemaran variabel global antar pengujian.
- **Data Uji Dummy**: Hindari penggunaan kredensial asli, token API produksi, atau data pribadi pengguna (PII) di dalam skrip pengujian; gunakan variabel lingkungan tiruan atau *mocking* (`t.mock`).
- **Mengurangi Risiko Rantai Pasok (*Supply Chain*)**: Karena merupakan modul bawaan resmi dari Node.js, penggunaannya mengurangi ketergantungan pada paket eksternal `npm` yang berpotensi memiliki kerentanan keamanan.

## Technical Summary
Node.js Test Runner dieksekusi melalui antarmuka baris perintah (CLI) dengan perintah `node --test`. Secara teknis, modul ini mendukung pelaporan hasil dalam berbagai format (seperti *spec*, *tap*, dan *junit*), mode pemantauan otomatis (*watch mode* dengan `--watch`), serta fitur *mocking* bawaan melalui `t.mock` untuk fungsi dan modul.

## Spesifications
- **Nama Modul**: `node:test` (umumnya dikombinasikan dengan `node:assert`)
- **Perintah Eksekusi**: `node --test`
- **Format Modul**: Mendukung *ES Modules* (`import`) maupun *CommonJS* (`require`).
- **Fitur Bawaan**: *Subtests*, *Hooks*, *Mocking*, *Code Coverage* (`--experimental-test-coverage`), dan *Watch Mode*.

## Compability
| Platform / Teknologi | Dukungan Standar | Catatan Kompatibilitas |
| :--- | :---: | :--- |
| Node.js v18.x | Eksperimental | Modul `node:test` pertama kali diperkenalkan (stabil di v20). |
| Node.js v20.x+ | Ya (Stabil) | Siap digunakan untuk produksi beserta *mocking* dan *watch mode*. |
| CommonJS (`.js`/`.cjs`) | Ya | Menggunakan sintaks `const test = require('node:test');`. |
| ES Modules (`.mjs`) | Ya | Menggunakan sintaks `import test from 'node:test';`. |
| TypeScript | Ya | Dapat dijalankan dengan *flag* `--experimental-strip-types` (Node 22+) atau *loader* seperti `tsx`. |

## Reference
- W3Schools. (n.d.). *Node.js Test Runner*. Diakses pada 28 Desember 2026, dari https://www.w3schools.com/nodejs/nodejs_test_runner.asp
- Node.js Foundation. (n.d.). *Test runner — Node.js Documentation*. Diakses pada 28 Desember 2026, dari https://nodejs.org/api/test.html
