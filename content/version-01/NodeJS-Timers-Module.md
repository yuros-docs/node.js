---
date: 2026-12-28T16:35:00+07:00
title: "TIMERS MODULE"
group: "NODE.JS"
sorts: 31
terms: "programing, NODE.JS, Timers module"
owner: Habil Aditya Darmawan
description: "Dokumentasi mengenai NODE.JS Timers module"
---

## General
Modul `timers` digunakan untuk menjadwalkan eksekusi kode. Fungsinya tersedia secara global sehingga tidak wajib dipanggil dengan `require`.
 
- `setTimeout()` menjalankan fungsi satu kali setelah jeda tertentu dalam milidetik.
- `setInterval()` menjalankan fungsi berulang kali dengan jarak waktu tertentu.
- `setImmediate()` menjalankan fungsi pada tahap pemeriksaan (check) di event loop, setelah proses I/O.
- `clearTimeout()`, `clearInterval()`, dan `clearImmediate()` membatalkan jadwal yang sudah dibuat.
 
Ada juga `process.nextTick()` yang bukan bagian dari modul Timers. Callback miliknya dijalankan setelah operasi yang sedang berjalan selesai dan sebelum event loop melanjutkan ke tahap berikutnya. Versi Promise dari timer tersedia melalui `timers/promises` sehingga dapat digunakan dengan `async/await`.

## Attribute

| Modul | Method | Fungsi |
|----|----|----|
| Timers | `setTimeout()` | Menunda eksekusi. |
| Timers | `setInterval()` | Mengulang eksekusi. |
| Timers | `setImmediate()` | Menjalankan kode setelah tahap I/O. |

## Example

### Contoh 1: Timer berbasis Promise

```
const { setTimeout } = require('timers/promises');
 
async function main() {
  console.log('Mulai');
  await setTimeout(2000);
  console.log('Selesai setelah 2 detik');
}
 
main();
```

### Contoh 2: Urutan eksekusi timer

```
console.log('Awal');
 
setTimeout(() => console.log('setTimeout'), 0);
setImmediate(() => console.log('setImmediate'));
process.nextTick(() => console.log('nextTick'));
 
console.log('Akhir');
// Urutan: Awal, Akhir, nextTick, lalu setTimeout dan setImmediate
// (urutan dua yang terakhir dapat berbeda)
```

### Contoh 3: Menjalankan dan membatalkan `setTimeout`

```
setTimeout((nama) => console.log(`Halo, ${nama}!`), 1000, 'Habil');

const batal = setTimeout(() => console.log('Tidak akan tampil'), 5000);
clearTimeout(batal);
```

### Contoh 4: Menghentikan `setInterval` setelah tiga kali

```
let hitung = 0;

const id = setInterval(() => {
  hitung++;
  console.log(`Hitungan ke-${hitung}`);
  if (hitung === 3) clearInterval(id);
}, 1000);
```

### Contoh 5: Debounce: hanya panggilan terakhir yang dijalankan

```
function debounce(fn, jeda) {
  let id;
  return (...args) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...args), jeda);
  };
}

const cari = debounce((kata) => console.log('Mencari:', kata), 300);
cari('n');
cari('no');
cari('node'); // hanya "Mencari: node" yang tampil
```

## Security and Privacy
Interval yang tidak dihentikan dapat menimbulkan memory leak. Data besar atau sensitif yang dirujuk callback juga tetap tersimpan di memori sampai timer selesai atau dibatalkan.

## Technical Summary
Waktu pada timer tidak selalu tepat karena dipengaruhi beban sistem dan operasi lain. Hentikan timer yang sudah tidak dibutuhkan.

## Specifications
Tidak ada spesifikasi khusus yang diberikan oleh sumber dokumentasi

## Compatibility

| Teknologi | Kompatibilitas | Keterangan |
|----|----|----|
| CommonJS | Didukung | Modul dipanggil dengan `require()`. |
| ES Modules | Didukung | Modul dipanggil dengan `import`. |
| TypeScript | Didukung | Memerlukan tipe dari paket `@types/node`. |
| Express.js | Didukung | Dapat digunakan di dalam route maupun middleware. |
| Peramban | Terbatas | `setTimeout()` dan `setInterval()` tersedia, tetapi `setImmediate()` tidak menjadi standar. |

## Reference

- W3Schools. (n.d.). *Node.js timers module*. https://www.w3schools.com/nodejs/nodejs_timers.asp
