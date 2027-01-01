
---
date: 2026-12-28T20:38:00+07:00
title: "Process Management"
group: "Node.js"
sorts: 37
terms: "runtimes"
owner: Alisa Andini Berliana Fitri
description: "about node.js process management"
---

## General

**1. Apa itu Process Management?**

Mengontrol siklus hidup aplikasi Node.js, meliputi:

- Memulai dan menghentikan aplikasi.
- Memulai ulang setelah *crash*.
- Memantau performa.
- Menangani sinyal sistem.
- Mengelola *environment variables*.

**2. Accessing Process Information**

Objek `process` digunakan untuk mengakses informasi proses Node.js.

- `process.pid`: Menampilkan ID proses.
- `process.platform`: Menampilkan sistem operasi.
- `process.version`: Menampilkan versi Node.js.
- `process.memoryUsage()`: Menampilkan penggunaan memori.
- `process.argv`: Menampilkan argumen command line.

Contoh:
```javascript
console.log(process.pid);
console.log(process.platform);
console.log(process.version);
console.log(process.argv);
```

**3. Exiting a Process**

Menghentikan program menggunakan `process.exit()`.

- `process.exit(0)`: Program berhenti dengan status sukses.
- `process.exit(1)`: Program berhenti karena error.
- `beforeExit`: Event yang dijalankan sebelum proses benar-benar keluar.

Contoh:
```javascript
process.exit(0);
```

**4. Handling Process Events**

Menangani sinyal dan event sistem pada proses Node.js.

- `SIGINT`: Menangani perintah Ctrl+C.
- `SIGTERM`: Menangani permintaan penghentian proses.
- `uncaughtException`: Menangani error yang tidak tertangkap.

Contoh:
```javascript
// Menangani Ctrl+C
process.on('SIGINT', () => {
  console.log('Program dihentikan');
  process.exit(0);
});
```

**5. Process Managers**

Process manager digunakan untuk menjaga aplikasi tetap berjalan dan memudahkan pemantauan. Salah satu yang populer adalah PM2.

**Instalasi PM2**

input ini:
```bash
 npm install -g pm2
```

**Perintah PM2**

- `pm2 start app.js`: Menjalankan aplikasi.
- `pm2 list`: Melihat aplikasi yang berjalan.
- `pm2 monit`: Memantau penggunaan sumber daya.
- `pm2 logs`: Melihat log aplikasi.
- `pm2 stop app_name`: Menghentikan aplikasi.
- `pm2 restart app_name`: Memulai ulang aplikasi.
- `pm2 delete app_name`: Menghapus aplikasi dari PM2.

**6. Environment Variables**

Pasangan nilai *key-value* yang digunakan untuk mengatur konfigurasi aplikasi pada lingkungan berbeda.

**Mengakses Environment Variables**

```javascript
const apiKey = process.env.API_KEY;
const port = process.env.PORT || 3000;
```

- `process.env`: Mengakses variabel lingkungan.
- `||`: Memberikan nilai default jika variabel belum tersedia.

**Menggunakan file `.env`**

Instal package:

input ini:
```bash
npm install dotenv
```

Memuat file `.env`:

```javascript
require('dotenv').config();
```

**Praktik terbaik:**

1. Jangan memasukkan data sensitif ke sistem kontrol versi.
2. Gunakan file `.env` untuk pengembangan lokal.
3. Atur variabel lingkungan di platform hosting untuk production.
4. Dokumentasikan variabel yang diperlukan dalam README.

**7. Child Processes**

Modul `child_process` digunakan untuk menjalankan perintah sistem atau skrip lain dari Node.js.

`exec()`

- Menjalankan perintah sistem.
- Hasil perintah diterima melalui callback.

```javascript
const { exec } = require('child_process');

exec('node --version', (error, stdout, stderr) => {
  if (error) {
    console.error(error.message);
    return;
  }
  console.log(stdout);
});
```

`spawn()`

- Digunakan untuk keluaran data berukuran besar.
- Data diterima secara bertahap melalui event `data`.

**8. Process Monitoring and Performance**

**Memory Usage**

Memantau penggunaan memori menggunakan `process.memoryUsage()`.

- `rss`: Total memori yang digunakan proses.
- `heapTotal`: Total memori heap yang dialokasikan.
- `heapUsed`: Memori heap yang sedang digunakan.
- `external`: Memori yang digunakan oleh objek C++ di luar JavaScript heap.

**CPU Usage**

Memantau penggunaan CPU menggunakan `process.cpuUsage()`.

```javascript
const startUsage = process.cpuUsage();

// Proses yang dijalankan

const endUsage = process.cpuUsage(startUsage);
console.log(endUsage);
```

**Poin Penting** (ada pada web)

- **Process Object**: Mengakses informasi sistem dan proses.
- **Process Control**: Mengelola siklus hidup aplikasi.
- **Environment Variables**: Mengatur konfigurasi aplikasi.
- **Child Processes**: Menjalankan perintah sistem dari Node.js.
- **Performance Monitoring**: Memantau penggunaan memori dan CPU.

## Attribute
---

## Example

### code snipet 1

Informasi proses (hasilnya berbeda di tiap komputer)

```javascript
console.log(process.pid); // nomor proses
console.log(process.platform); // sistem operasi
console.log(process.version); // versi Node.js
```

### code snipet 2

*Environment variable*

```javascript
const port = process.env.PORT || 3000;
console.log(port); // 3000 jika PORT belum diatur
```

### code snipet 3

Menghentikan program

```javascript
console.log('Program selesai'); // Program selesai
process.exit(0); // 0 artinya sukses
console.log('Baris ini tidak dijalankan');
```

### code snipet 4

Menangani Ctrl+C

```javascript
process.on('SIGINT', () => {
  console.log('Program dihentikan');
  process.exit(0);
});

console.log('Tekan Ctrl+C untuk berhenti');
setInterval(() => {}, 1000); // menjaga program tetap berjalan
```

### code snipet 5

Menjalankan perintah dengan *child process*

```javascript
const { exec } = require('child_process');

exec('node --version', (error, stdout) => {
  if (error) {
    console.error(error.message);
    return;
  }
  console.log(stdout); // versi Node.js
});
```

## Security and Privacy
---

## Technical Summary
---

## Spesifications
| spesifikasi | penjelasan |
| --- | --- |
| tidak ada | - |


## Compability

| Komponen | Kompatibilitas | Kegunaan |
| --- | --- | --- |
| Node.js | Windows, Linux, macOS | Menjalankan aplikasi; dukungan sinyal di Windows terbatas |
| PM2 | Windows, Linux, macOS | Mengelola proses aplikasi di produksi |
| dotenv | Proyek Node.js | Memuat *environment variable* dari berkas `.env` |
| Platform hosting | Tergantung penyedia | Mengatur *environment variable* produksi |

## Reference

W3Schools. (n.d.). *Node.js process management*. https://www.w3schools.com/nodejs/nodejs_process_management.asp
