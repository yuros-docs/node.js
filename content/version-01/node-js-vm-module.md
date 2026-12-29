---
date: 2026-12-28T22:40:00+07:00
title: "Node.js: VM Module"
group: "Node.js"
sorts: 94
terms: "programming"
owner: Shalwa Hilma
description: "Module vm pada Node.js."
---

## General

Module `vm` (Virtual Machine) dipakai untuk mengompilasi dan menjalankan kode JavaScript di dalam context yang terpisah. Kegunaannya:

- Menjalankan kode di ruang yang terisolasi.
- Menjalankan JavaScript secara dinamis.
- Membuat sistem plugin atau ekstensi.
- Membuat lingkungan scripting sendiri.
- Menguji kode secara terpisah.

> `vm` memisahkan kode dari program utama, tetapi bukan sandbox yang sepenuhnya aman. Jangan dijadikan satu-satunya pengaman untuk menjalankan kode yang tidak dipercaya.

Untuk menggunakan module `vm`, lakukan import dengan kode berikut:

```js
const vm = require('vm');
```

**Konsep Utama**

| Istilah | Arti |
|---------|------|
| Script | Kode JavaScript yang sudah dikompilasi dan bisa dijalankan berkali-kali di context berbeda |
| Context | Objek global terpisah tempat script dijalankan |
| Contextified object | Objek yang sudah dihubungkan dengan context dan menjadi objek globalnya |

Pada pemakaian dasar, objek yang berisi variabel dapat dijadikan context menggunakan `vm.createContext()`. Kode kemudian dijalankan menggunakan `vm.runInContext()`. Perubahan variabel di dalam context dapat terlihat langsung pada objek tersebut.

Urutannya:

1. Siapkan objek yang berisi variabel `stok`.
2. Jadikan objek itu context dengan `vm.createContext()`.
3. Jalankan kode yang mengubah `stok` dan membuat variabel `status`.
4. Perubahannya terlihat langsung di objek `data`.

## Attribute

**Daftar Method**

**Method Script**

| Method | Fungsi |
|--------|--------|
| `new vm.Script(kode[, opsi])` | Membuat script yang sudah dikompilasi |
| `script.runInContext(context[, opsi])` | Menjalankan script di context tertentu |
| `script.runInNewContext([objek][, opsi])` | Menjalankan script di context baru |
| `script.runInThisContext([opsi])` | Menjalankan script di context saat ini |

**Method Context**

| Method | Fungsi |
|--------|--------|
| `vm.createContext([objek][, opsi])` | Membuat context baru |
| `vm.isContext(objek)` | Mengecek apakah objek sudah menjadi context |
| `vm.runInContext(kode, context[, opsi])` | Mengompilasi dan menjalankan kode di context tertentu |
| `vm.runInNewContext(kode[, objek][, opsi])` | Mengompilasi dan menjalankan kode di context baru |
| `vm.runInThisContext(kode[, opsi])` | Mengompilasi dan menjalankan kode di context saat ini |

**Tiga Cara Menjalankan Kode**

1. `runInContext`

   Menjalankan kode di context yang sudah dibuat sebelumnya. Nilainya bertahan di antara pemanggilan.

2. `runInNewContext`

   Membuat context baru sekaligus menjalankan kode, jadi tidak perlu memanggil `createContext()` dulu.

3. `runInThisContext`

   Menjalankan kode di context saat ini. Mirip `eval()`, tetapi tidak bisa membaca variabel lokal. Variabel global tetap bisa dibaca.

   `runInThisContext()` tidak menemukan variabel `lokal`, sedangkan `eval()` bisa membacanya. Karena itu risikonya lebih kecil dibandingkan `eval()`.

### Opsi Timeout

Opsi `timeout` menghentikan kode yang berjalan terlalu lama, misalnya karena perulangan tanpa akhir. Waktu berhentinya tidak selalu tepat, bisa sedikit meleset dari angka yang ditentukan.

### Mengatur Akses ke Module Node.js

Kode di dalam context tidak bisa memakai module bawaan Node.js. Hanya yang dimasukkan ke objek context yang bisa dipakai. Pembatasan ini belum menjamin keamanan. Orang yang berniat jahat masih mungkin menemukan jalan keluar dari context.

### Membuat Template Engine Sederhana**

Template engine mengganti penanda seperti `{{ nama }}` dengan data sebenarnya. Di sini, isi setiap penanda dijalankan sebagai kode di dalam context. Untuk aplikasi nyata, lebih baik memakai library seperti Handlebars atau EJS. Versi sederhana ini rentan disusupi kode kalau data dari pengguna tidak disaring.

### Membuat Sistem Plugin

Plugin adalah kode tambahan yang dipasang ke program utama. Dengan `vm`, setiap plugin berjalan di context sendiri dan hanya bisa memakai fungsi yang disediakan program.

Plugin kedua gagal dimuat, tetapi program utama dan plugin pertama tetap berjalan. Plugin juga bisa dibaca dari file di sebuah folder dengan `fs.readdirSync()` dan `fs.readFileSync()`.

## Example

### code snipet 1

**Pemakaian Dasar**

```js
const vm = require('vm');

const data = { stok: 10 };
vm.createContext(data);

vm.runInContext('stok = stok - 3; status = "tersedia";', data);

console.log(data);
```

**Output:**

```text
{ stok: 7, status: 'tersedia' }
```

**Membuat dan Mengompilasi Script**

Kalau kode yang sama dijalankan berkali-kali, kompilasi sekali saja dengan `vm.Script`. Proses membaca dan mengompilasi kode tidak perlu diulang.

```js
const vm = require('vm');

const diskon = new vm.Script('harga = harga * 0.9;');

const buku = vm.createContext({ harga: 50000 });
const tas = vm.createContext({ harga: 200000 });

diskon.runInContext(buku);
diskon.runInContext(tas);

console.log('Buku:', buku.harga);
console.log('Tas :', tas.harga);
```

**Output:**

```text
Buku: 45000
Tas : 180000
```

### code snipet 2

**1. runInContext**

```js
const vm = require('vm');

const tabungan = vm.createContext({ saldo: 100 });

vm.runInContext('saldo += 50', tabungan);
console.log(tabungan.saldo);

new vm.Script('saldo *= 2').runInContext(tabungan);
console.log(tabungan.saldo);
```

**Output:**

```text
150
300
```

**2. runInNewContext**

```js
const vm = require('vm');

const persegi = { sisi: 6 };
vm.runInNewContext('luas = sisi * sisi; keliling = 4 * sisi;', persegi);

console.log(persegi);
```

**Output:**

```text
{ sisi: 6, luas: 36, keliling: 24 }
```

**3. runInThisContext**

```js
const vm = require('vm');

const lokal = 'variabel lokal';
global.umum = 'variabel global';

console.log(vm.runInThisContext('typeof lokal'));
console.log(vm.runInThisContext('umum'));
console.log(eval('lokal'));
```

**Output:**

```text
undefined
variabel global
variabel lokal
```

### code snipet 3

**Opsi Timeout**

```js
const vm = require('vm');

const context = vm.createContext({ hitungan: 0 });

try {
  vm.runInContext('while (true) { hitungan++; }', context, { timeout: 200 });
} catch (err) {
  console.log('Dihentikan:', err.message);
  console.log('Sempat menghitung:', context.hitungan > 0);
}
```

**Output:**

```text
Dihentikan: Script execution timed out after 200ms
Sempat menghitung: true
```

**Mengatur Akses ke Module Node.js**

```js
const vm = require('vm');

const context = vm.createContext({
  console: { log: console.log },
  hitung: {
    tambah: (a, b) => a + b,
    kali: (a, b) => a * b,
  },
});

vm.runInContext(`
  console.log('4 + 5 =', hitung.tambah(4, 5));
  console.log('4 x 5 =', hitung.kali(4, 5));

  try {
    console.log(process.version);
  } catch (err) {
    console.log('Akses ditolak:', err.message);
  }
`, context);
```

**Output:**

```text
4 + 5 = 9
4 x 5 = 20
Akses ditolak: process is not defined
```

**Membuat Template Engine Sederhana**

```js
const vm = require('vm');

function render(template, data) {
  const context = vm.createContext({ ...data });
  return template.replace(/\{\{(.+?)\}\}/g, (_, kode) => vm.runInContext(kode, context));
}

const template = `<h1>{{ judul }}</h1>
<p>Halo, {{ nama }}!</p>
<p>Rata-rata nilai: {{ (tugas + ujian) / 2 }}</p>`;

console.log(render(template, { judul: 'Rapor', nama: 'Andi', tugas: 80, ujian: 90 }));
```

**Output:**

```text
<h1>Rapor</h1>
<p>Halo, Andi!</p>
<p>Rata-rata nilai: 85</p>
```

### code snipet 4

**Membuat Sistem Plugin**

```js
const vm = require('vm');

class SistemPlugin {
  constructor() {
    this.hook = { mulai: [], proses: [], selesai: [] };
  }

  muat(nama, kode) {
    const context = vm.createContext({
      console: { log: (pesan) => console.log(`[${nama}] ${pesan}`) },
      api: { daftar: (jenis, fungsi) => this.hook[jenis].push(fungsi) },
    });
    try {
      vm.runInContext(kode, context, { timeout: 1000 });
      console.log(`Plugin ${nama} dimuat`);
    } catch (err) {
      console.log(`Plugin ${nama} gagal: ${err.message}`);
    }
  }

  jalankan(data) {
    for (const jenis of ['mulai', 'proses', 'selesai']) {
      for (const fungsi of this.hook[jenis]) data = fungsi(data) ?? data;
    }
    return data;
  }
}

const sistem = new SistemPlugin();

sistem.muat('pajak', `
  api.daftar('mulai', (data) => console.log('Harga awal ' + data.harga));
  api.daftar('proses', (data) => ({ ...data, harga: data.harga * 1.1 }));
`);
sistem.muat('rusak', 'fungsiTidakAda()');

console.log('Harga akhir:', Math.round(sistem.jalankan({ harga: 10000 }).harga));
```

**Output:**

```text
Plugin pajak dimuat
Plugin rusak gagal: fungsiTidakAda is not defined
[pajak] Harga awal 10000
Harga akhir: 11000
```

**Context dengan Variabel Global Sendiri**

Fungsi bawaan seperti `console.log` dan `require` bisa diganti dengan versi sendiri. Contoh ini hanya mengizinkan module tertentu:

```js
const vm = require('vm');

const diizinkan = ['path', 'url'];

const context = vm.createContext({
  console: { log: (...isi) => console.log('[context]', ...isi) },
  require: (nama) => {
    if (!diizinkan.includes(nama)) throw new Error(`Module ${nama} tidak diizinkan`);
    return require(nama);
  },
});

vm.runInContext(`
  const path = require('path');
  console.log('Nama file:', path.basename('/tugas/algoritma.md'));

  try {
    require('fs');
  } catch (err) {
    console.log(err.message);
  }
`, context, { filename: 'kode-pengguna.js' });
```

**Output:**

```text
[context] Nama file: algoritma.md
[context] Module fs tidak diizinkan
```

**Sistem Module di Dalam VM**

Node.js membungkus setiap file dengan fungsi yang menyediakan `module`, `exports`, dan `require`. Cara yang sama bisa ditiru dengan `vm`, lengkap dengan cache supaya module yang sama tidak dijalankan dua kali.

```js
const vm = require('vm');

const file = {
  './matematika': `
    console.log('matematika dijalankan');
    exports.kuadrat = (n) => n * n;
  `,
  './utama': `
    const { kuadrat } = require('./matematika');
    require('./matematika'); // diambil dari cache
    module.exports = kuadrat(9);
  `,
};

const cache = new Map();

function muat(nama) {
  if (cache.has(nama)) return cache.get(nama).exports;
  if (!(nama in file)) throw new Error(`Module ${nama} tidak ditemukan`);

  const module = { exports: {} };
  cache.set(nama, module);

  const bungkus = `(function (module, exports, require) {${file[nama]}\n})`;
  const fungsi = new vm.Script(bungkus, { filename: nama }).runInNewContext({ console });
  fungsi(module, module.exports, muat);

  return module.exports;
}

console.log('Output:', muat('./utama'));
```

**Output:**

```text
matematika dijalankan
Hasil: 81
```

Isi file di sini disimpan di objek supaya ringkas. Pada sistem yang sebenarnya, isinya dibaca dari disk dengan `fs.readFileSync()`.

### code snipet 5

**Praktik Keamanan**

Bandingkan dua cara ini. Yang pertama berbahaya karena kode mendapat akses ke seluruh lingkungan Node.js:

```js
// Tidak aman
vm.runInThisContext(kodeDariPengguna);
```

Yang kedua lebih aman: context hanya berisi yang dibutuhkan, `eval` di dalamnya dimatikan lewat `codeGeneration`, dan ada batas waktu.

```js
const vm = require('vm');

function jalankanAman(kode) {
  const context = vm.createContext(Object.create(null), {
    codeGeneration: { strings: false, wasm: false },
  });
  try {
    return vm.runInContext(kode, context, { timeout: 100 });
  } catch (err) {
    return `Diblokir: ${err.message}`;
  }
}

console.log('1.', jalankanAman('2 + 3'));
console.log('2.', jalankanAman('process.exit(1)'));
console.log('3.', jalankanAman('while (true) {}'));
console.log('4.', jalankanAman('eval("1 + 1")'));
```

**Output:**

```text
1. 5
2. Diblokir: process is not defined
3. Diblokir: Script execution timed out after 100ms
4. Diblokir: Code generation from strings disallowed for this context
```

> `vm` tetap bukan batas keamanan. Untuk kode yang benar-benar tidak dipercaya, pakai solusi khusus seperti Docker atau layanan cloud function.

**Optimasi Performa**

Contoh ini membandingkan kode yang dikompilasi setiap kali dengan yang dikompilasi sekali:

```js
const vm = require('vm');
const { performance } = require('perf_hooks');

const kode = 'let t = 0; for (let i = 0; i < 100; i++) t += i; t;';
const bungkus = `(() => { ${kode} })()`;
const context = vm.createContext({});

function ukur(nama, fungsi) {
  const awal = performance.now();
  for (let i = 0; i < 20000; i++) fungsi(i);
  console.log(`${nama}: ${(performance.now() - awal).toFixed(0)} ms`);
}

ukur('Kompilasi setiap kali', (i) => vm.runInContext(`${bungkus} // ${i}`, context));

const script = new vm.Script(bungkus);
ukur('Kompilasi sekali     ', () => script.runInContext(context));
```

**Output:**

```text
Kompilasi setiap kali: 182 ms
Kompilasi sekali     : 20 ms
```

Tips lainnya:

- Pakai ulang satu context untuk beberapa script.
- Isi context seperlunya.
- Simpan script yang sering dipakai di cache, misalnya dengan `Map`.
- Ukur performanya untuk menemukan bagian yang lambat.
- Pakai worker thread untuk perhitungan berat.

**Contoh 4: Menjalankan Kode Terpisah dan Mengukur Waktunya**

Contoh ini menggabungkan module `vm` dan `perf_hooks` dari Bagian 1.

```js
const vm = require('vm');
const { performance } = require('perf_hooks');

const siswa1 = vm.createContext({ nilai: 70 });
const siswa2 = vm.createContext({ nilai: 90 });

const script = new vm.Script('nilai += 5; lulus = nilai >= 80;');

const mulai = performance.now();
script.runInContext(siswa1);
script.runInContext(siswa2);
const selesai = performance.now();

console.log('Siswa 1:', siswa1.nilai, siswa1.lulus);
console.log('Siswa 2:', siswa2.nilai, siswa2.lulus);
console.log('Apakah "nilai" ada di program utama?', typeof nilai !== 'undefined');
console.log(`Waktu eksekusi: ${(selesai - mulai).toFixed(3)} ms`);

try {
  vm.runInContext('while (true) {}', siswa1, { timeout: 100 });
} catch (err) {
  console.log('Dihentikan:', err.message);
}
```

**Output:**

```text
Siswa 1: 75 false
Siswa 2: 95 true
Apakah "nilai" ada di program utama? false
Waktu eksekusi: 0.071 ms
Dihentikan: Script execution timed out after 100ms
```

**Penjelasan:**

- Script dikompilasi sekali, lalu dijalankan di dua context. Nilai tiap siswa tidak saling memengaruhi.
- Variabel `nilai` hanya ada di dalam context, jadi tidak ditemukan di program utama.
- `performance.now()` dipakai untuk menghitung lama eksekusi. Angkanya akan berbeda setiap kali program dijalankan.
- Perulangan tanpa akhir berhasil dihentikan oleh `timeout` setelah 100 milidetik.

## Security and Privacy

- Jangan hanya mengandalkan `vm`, tambahkan pengaman lain untuk kode yang tidak dipercaya.
- Batasi waktu eksekusi dan pemakaian memori.
- Masukkan ke context hanya fungsi yang benar-benar dibutuhkan.
- Periksa semua input sebelum diproses.
- Untuk keamanan tertinggi, jalankan kode di proses atau container terpisah.

## Technical Summary

Module `vm` menjalankan kode JavaScript di context V8 yang terpisah. Module ini cocok untuk kode dinamis, sistem plugin, template engine, dan pengujian. Isolasinya lebih baik daripada `eval()`, tetapi bukan solusi keamanan yang lengkap.

**Optimasi Performa**

- Kompilasi sekali dengan `new vm.Script()` untuk kode yang dijalankan berulang.
- Pakai ulang context, karena membuatnya cukup berat.
- Jaga ukuran context tetap kecil.
- Hindari memindahkan data besar antar context.
- Pakai ulang satu context untuk beberapa script.
- Simpan script yang sering dipakai di cache, misalnya dengan `Map`.
- Ukur performanya untuk menemukan bagian yang lambat.
- Pakai worker thread untuk perhitungan berat.

## Spesifications

**Keterbatasan VM**

- **Bukan sandbox penuh.** Isolasinya tidak sekuat proses terpisah.
- **Tidak ada batas CPU dan memori.** Yang tersedia hanya `timeout`.
- **Risiko prototype pollution.** Kode di dalam context masih mungkin mengubah prototype objek JavaScript.
- **Berjalan synchronous.** Event loop terhambat selama kode dijalankan, kecuali dijalankan di worker thread.
- **Sulit di-debug.** Mencari kesalahan di dalam context lebih merepotkan.

## Compability

**VM Dibandingkan eval()**

| Aspek | `vm` | `eval()` |
|-------|------|----------|
| Akses variabel lokal | Tidak (dengan `runInThisContext`) | Ya |
| Isolasi | Lebih baik, context terpisah | Tidak ada, context sama |
| Keamanan | Lebih baik, context bisa diatur | Lebih buruk, semuanya bisa diakses |
| Performa untuk kode berulang | Lebih baik, bisa dikompilasi dulu | Lebih buruk, dikompilasi setiap kali |
| Kontrol eksekusi | Lebih banyak, misalnya timeout | Lebih sedikit |

## Reference

W3Schools. (n.d.). Node.js VM module. https://www.w3schools.com/nodejs/nodejs_vm.asp
