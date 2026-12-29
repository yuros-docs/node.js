---
date: 2026-12-28T22:00:00+07:00
title: "Node.js: Perf_hooks Module"
group: "Node.js"
sorts: 93
terms: "programming"
owner: Shalwa Hilma
description: "Penggunaan modul perf_hooks pada Node.js untuk mengukur dan memantau performa aplikasi."
---

## General

`perf_hooks` adalah module bawaan Node.js untuk mengukur performa program. Rancangannya mengikuti standar W3C Performance Timeline. Kegunaannya:

- Mengukur lama sebuah proses.
- Mencari bagian program yang lambat.
- Membandingkan beberapa cara penulisan kode.
- Memantau performa aplikasi dari waktu ke waktu.

Beberapa kemampuan yang disediakan oleh modul ini meliputi 
- pengukuran waktu menggunakan `performance.now()`
- pemberian tanda waktu menggunakan `performance.mark()`
- pengukuran durasi menggunakan `performance.measure()`
- pemantauan data melalui `PerformanceObserver`
- pemantauan keterlambatan event loop.

Untuk menggunakan modul ini, programmer dapat mengimpor fungsi yang diperlukan melalui perintah berikut:

```js
const { performance, PerformanceObserver } = require('perf_hooks');
```
> Angka waktu pada semua hasil di materi ini akan berbeda di tiap komputer dan setiap kali program dijalankan.

## Attribute

Berikut beberapa fungsi dan fitur yang terdapat dalam modul `perf_hooks`.

| Fungsi atau fitur | Keterangan |
|---|---|
| `performance.now()` | Menghasilkan waktu saat ini dalam milidetik dengan angka desimal. Digunakan untuk mengukur durasi suatu proses. |
| `performance.mark()` | Membuat tanda pada titik waktu tertentu sebagai penanda awal atau akhir proses. |
| `performance.measure()` | Menghitung durasi antara dua tanda waktu atau berdasarkan waktu awal dan akhir yang ditentukan. |
| `performance.getEntries()` | Mengambil seluruh data pengukuran yang tersimpan dalam Performance Timeline. |
| `performance.getEntriesByType()` | Mengambil data pengukuran berdasarkan jenisnya, seperti `mark` atau `measure`. |
| `performance.getEntriesByName()` | Mengambil data pengukuran berdasarkan nama tertentu. |
| `performance.clearMarks()` | Menghapus tanda waktu yang telah dibuat. |
| `performance.clearMeasures()` | Menghapus data pengukuran durasi. |
| `PerformanceObserver` | Mengamati data performa yang masuk secara asynchronous dan menjalankan callback ketika data tersedia. |
| `monitorEventLoopDelay()` | Memantau keterlambatan event loop dan menghasilkan data statistik keterlambatan. |
| `process.hrtime()` | Mengukur waktu dengan tingkat ketelitian tinggi menggunakan satuan detik dan nanodetik. |
| `process.memoryUsage()` | Mengambil informasi penggunaan memori oleh proses Node.js. |

**Keterangan fitur:**

- **Mark dan Measure:** Mark digunakan untuk menandai titik waktu tertentu, sedangkan Measure digunakan untuk menghitung jarak waktu antara tanda-tanda tersebut.
- **Performance Timeline:** Menyimpan data pengukuran yang dapat diambil berdasarkan nama maupun jenisnya.
- **PerformanceObserver:** Memantau hasil pengukuran tanpa harus mengambil data secara manual setiap saat. Observer dapat dihentikan menggunakan `disconnect()` ketika sudah tidak diperlukan.
- **Event Loop Monitoring:** `monitorEventLoopDelay()` menghasilkan histogram yang dapat digunakan untuk melihat nilai minimum, maksimum, rata-rata, standar deviasi, serta persentil keterlambatan dalam nanodetik.
- **Pengukuran berulang:** Pengukuran performa sebaiknya dilakukan beberapa kali. Nilai rata-rata dan median dapat digunakan untuk memperoleh gambaran yang lebih stabil. Eksekusi pertama juga dapat berbeda karena proses JIT compilation.
- **Custom Metrics:** Pengukuran dapat dikembangkan dengan menyimpan durasi beberapa proses, menghitung statistik, dan menggunakan `detail` untuk menyimpan informasi tambahan.
- **Distributed Tracing:** Digunakan untuk menelusuri perjalanan satu permintaan melalui beberapa layanan. Trace merupakan keseluruhan perjalanan permintaan, sedangkan span merupakan satu tahapan dalam trace.
- **Optimasi:** Worker threads dapat digunakan untuk menjalankan perhitungan berat agar tidak menghambat thread utama. Stream Transform dapat digunakan untuk memproses data secara bertahap.

## Example

### code snipet 1

**Mengukur waktu proses menggunakan performance.now()**

Contoh berikut digunakan untuk mengukur waktu yang diperlukan program dalam menjumlahkan angka dari 1 sampai 500.000.

```js
const { performance } = require('perf_hooks');

const mulai = performance.now();

let total = 0;
for (let i = 1; i <= 500000; i++) {
  total += i;
}

const selesai = performance.now();

console.log('Total:', total);
console.log('Waktu:', (selesai - mulai).toFixed(2), 'ms');
```

**Output:**

```text
Total: 125000250000
Waktu: 2.00 ms
```

### code snipet 2

**Menggunakan mark dan measure**

Contoh berikut digunakan untuk memberikan tanda awal dan akhir proses, kemudian menghitung durasi yang diperlukan untuk menghitung faktorial angka 10.

```js
const { performance } = require('perf_hooks');

performance.mark('proses-mulai');

let hasil = 1;
for (let i = 1; i <= 10; i++) {
  hasil *= i;
}

performance.mark('proses-selesai');

performance.measure('Waktu proses', 'proses-mulai', 'proses-selesai');

const data = performance.getEntriesByName('Waktu proses')[0];

console.log('Hasil:', hasil);
console.log('Durasi:', data.duration.toFixed(2), 'ms');
```

**Output:**

```text
Hasil: 3628800
Durasi: 0.20 ms
```

### code snipet 3

**Mengukur proses asynchronous menggunakan Promise**

Contoh berikut digunakan untuk mengukur waktu yang dibutuhkan ketika mengambil data menggunakan Promise dan `async/await`.

```js
const { performance } = require('perf_hooks');

function ambilData() {
  return new Promise((resolve) => {
    setTimeout(() => resolve('Data berhasil diambil'), 500);
  });
}

async function main() {
  performance.mark('mulai');

  const data = await ambilData();

  performance.mark('selesai');
  performance.measure('Pengambilan data', 'mulai', 'selesai');

  const hasil = performance.getEntriesByName('Pengambilan data')[0];

  console.log(data);
  console.log('Waktu pengambilan:', hasil.duration.toFixed(0), 'ms');
}

main();
```

**Output:**

```text
Data berhasil diambil
Waktu pengambilan: 501 ms
```

### code snipet 4

**Mengamati hasil pengukuran menggunakan PerformanceObserver**

Contoh berikut digunakan untuk mengamati hasil pengukuran durasi proses. Observer akan menjalankan callback ketika data pengukuran tersedia.

```js
const { performance, PerformanceObserver } = require('perf_hooks');

const observer = new PerformanceObserver((list) => {
  for (const item of list.getEntries()) {
    console.log(item.name + ':', item.duration.toFixed(2), 'ms');
  }
});

observer.observe({ entryTypes: ['measure'] });

performance.mark('awal');

setTimeout(() => {
  performance.mark('akhir');
  performance.measure('Proses observer', 'awal', 'akhir');
  observer.disconnect();
}, 300);
```

**Output:**

```text
Proses observer: 301.00 ms
```

### code snipet 5

**Membandingkan waktu dua proses**

Contoh berikut digunakan untuk membandingkan durasi dua fungsi dengan jumlah perulangan yang berbeda. Pengukuran dilakukan menggunakan `performance.now()`.

```js
const { performance } = require('perf_hooks');

function prosesA() {
  let total = 0;
  for (let i = 0; i < 100000; i++) {
    total += i;
  }
}

function prosesB() {
  let total = 0;
  for (let i = 0; i < 500000; i++) {
    total += i;
  }
}

let mulai = performance.now();
prosesA();
let waktuA = performance.now() - mulai;

mulai = performance.now();
prosesB();
let waktuB = performance.now() - mulai;

console.log('Proses A:', waktuA.toFixed(2), 'ms');
console.log('Proses B:', waktuB.toFixed(2), 'ms');
```

**Output:**

```text
Proses A: 2.00 ms
Proses B: 5.00 ms
```

*Catatan: Angka durasi pada output merupakan contoh. Hasil pengukuran sebenarnya dapat berubah sesuai perangkat, kondisi komputer, dan proses yang sedang berjalan.*

## Security and Privacy

Modul `perf_hooks` berfokus pada pengukuran dan pemantauan performa aplikasi. Materi sumber tidak membahas mekanisme keamanan dan privasi secara khusus.

Sebagai keterangan tambahan dalam penggunaan aplikasi, beberapa hal yang perlu diperhatikan adalah:

- Data hasil pengukuran sebaiknya digunakan sesuai kebutuhan pemantauan performa aplikasi.
- Informasi yang dicatat dalam log perlu diperhatikan agar tidak memuat data pribadi atau informasi sensitif pengguna.
- Data penggunaan memori dan aktivitas proses sebaiknya dikelola dengan baik agar tidak menimbulkan risiko terhadap aplikasi.
- Pemantauan performa perlu dilakukan secara tepat agar proses pengukuran tidak menambah beban kerja aplikasi secara berlebihan.

## Technical Summary

Modul `perf_hooks` menyediakan fasilitas pengukuran performa yang dapat digunakan untuk menganalisis berbagai proses dalam aplikasi Node.js.

Beberapa hal teknis yang perlu diperhatikan meliputi:

1. **Pengukuran waktu:** `performance.now()` dapat digunakan untuk mengukur durasi proses dengan ketelitian tinggi. Sementara itu, `Date.now()` dan `process.hrtime()` dapat digunakan sebagai metode pengukuran pembanding.
2. **Pengukuran berbasis tanda waktu:** `performance.mark()` digunakan untuk membuat tanda waktu, sedangkan `performance.measure()` digunakan untuk menghitung durasi antara tanda tersebut.
3. **Pemantauan data:** `PerformanceObserver` memungkinkan program mengamati hasil pengukuran secara asynchronous.
4. **Performance Timeline:** Data pengukuran dapat diambil menggunakan `getEntries()`, `getEntriesByType()`, dan `getEntriesByName()`.
5. **Pemantauan event loop:** `monitorEventLoopDelay()` membantu mengetahui keterlambatan event loop. Proses berat yang berjalan pada thread utama dapat menghambat event loop sehingga aplikasi menjadi kurang responsif.
6. **Pengukuran operasi asynchronous:** Pengukuran harus mencakup waktu sampai operasi benar-benar selesai, bukan hanya waktu ketika operasi dimulai.
7. **Pemantauan memori:** `process.memoryUsage()` dapat digunakan untuk memantau penggunaan memori. Kenaikan penggunaan memori yang terus-menerus dapat menjadi indikasi adanya memory leak. Pemeriksaan berkala dan heap snapshot dapat membantu menemukan objek yang terus menumpuk.
8. **Custom Metrics:** Data durasi beberapa proses dapat dikumpulkan untuk menghasilkan statistik seperti jumlah pengukuran, rata-rata, nilai minimum, maksimum, dan persentil ke-90.
9. **Distributed Tracing:** Trace ID dapat digunakan untuk menghubungkan aktivitas dalam beberapa layanan. Span mencatat satu tahapan proses, termasuk waktu awal, waktu akhir, dan hubungan dengan tahapan sebelumnya.
10. **Optimasi aplikasi:** Worker threads dapat membantu menjalankan perhitungan berat tanpa menghambat thread utama. Stream Transform dapat digunakan untuk mengolah data berukuran besar secara bertahap.

Dalam melakukan pengujian performa, terdapat beberapa praktik yang perlu diperhatikan:

- Gunakan lingkungan pengujian yang mendekati kondisi penggunaan sebenarnya, termasuk spesifikasi perangkat, jumlah data, dan pola penggunaan.
- Gunakan jumlah data yang cukup dan lakukan pengujian secara berulang.
- Perhatikan nilai rata-rata, median, interval kepercayaan, dan kemungkinan adanya nilai ekstrem.
- Pantau penggunaan sumber daya seperti CPU, memori, garbage collection, dan kemungkinan memory leak.
- Lakukan pengukuran sebelum optimasi agar bagian yang lambat dapat diketahui.
- Bandingkan hasil sebelum dan sesudah optimasi untuk mengetahui dampak perubahan yang dilakukan.

## Spesifications

Berikut spesifikasi umum dan karakteristik teknis modul `perf_hooks`.

| Spesifikasi | Keterangan |
|---|---|
| Nama modul | `perf_hooks` |
| Platform | Node.js |
| Jenis modul | Modul bawaan (built-in module) |
| Standar acuan | W3C Performance Timeline |
| Satuan waktu utama | Milidetik (ms) |
| Ketelitian pengukuran | Mendukung nilai waktu dengan angka desimal |
| Pengukuran waktu | `performance.now()` |
| Penanda waktu | `performance.mark()` |
| Pengukuran durasi | `performance.measure()` |
| Pemantauan performa | `PerformanceObserver` |
| Pemantauan event loop | `monitorEventLoopDelay()` |
| Data penggunaan memori | `process.memoryUsage()` |
| Pengelolaan data pengukuran | Performance Timeline |

## Compability

Modul `perf_hooks` memiliki konsep pengukuran performa yang juga tersedia pada browser melalui Performance API. Namun, beberapa fitur hanya tersedia atau lebih lengkap pada lingkungan Node.js.

| Fitur | Browser | Node.js |
|---|---|---|
| Titik awal pengukuran | Ketika halaman dibuka | Ketika proses dimulai |
| Resource Timing | Tersedia | Tidak berlaku seperti pada browser |
| Navigation Timing | Tersedia | Tidak berlaku seperti pada browser |
| Mark dan Measure | Tersedia | Tersedia |
| Pengukuran waktu berpresisi tinggi | Tersedia | Tersedia |
| Pemantauan event loop | Terbatas | Tersedia |
| Pemantauan penggunaan memori proses | Bergantung pada API browser | Tersedia melalui API Node.js |

Pada Node.js, `perf_hooks` juga dapat digunakan bersama modul lain sesuai kebutuhan aplikasi.

| Modul | Kegunaan Penggunaan |
|---|---|
| `fs` | Mengukur durasi operasi pembacaan atau penulisan file. |
| `http` | Mengukur waktu pemrosesan permintaan dan respons HTTP. |
| `crypto` | Menghasilkan ID untuk membantu proses distributed tracing. |
| `worker_threads` | Menjalankan perhitungan berat pada worker agar tidak menghambat thread utama. |
| `stream` | Memproses data secara bertahap menggunakan Readable dan Transform. |
| Promise dan `async/await` | Mengukur durasi operasi asynchronous. |

## Reference

W3Schools. (n.d.). *Node.js Performance Hooks Module*. W3Schools. https://www.w3schools.com/nodejs/nodejs_perf_hooks.asp
