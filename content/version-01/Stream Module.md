---
date: 2026-12-26T20:00:00+07:00
title: Node.js Streams Module
group: Node.js
sorts: 28
terms: programming
owner: Aliffia Fitri Syaqilah
description: Mengenal Streams di Node.js, konsep pengelolaan aliran data secara bertahap menggunakan Readable, Writable, Duplex, dan Transform Streams, serta penerapan pipe, pipeline, backpressure, dan pemrosesan data untuk mengelola file maupun komunikasi HTTP.
---

## General
### What are Streams?
Dalam Node.js, Streams merupakan kumpulan data yang dapat diproses secara bertahap tanpa harus menunggu seluruh data tersedia. Streams memungkinkan data dipindahkan dari satu tempat ke tempat lain seperti aliran, sehingga setiap bagian data dapat diproses ketika tersedia.

Streams banyak digunakan dalam beberapa kegiatan, seperti membaca dan menulis file, HTTP requests dan responses, kompresi data, operasi database, serta pemrosesan data secara langsung (real-time data processing).

### Getting Started with Streams
Streams merupakan salah satu konsep dasar dalam Node.js yang digunakan untuk mengelola data secara efisien. Streams memungkinkan data diproses dalam bagian-bagian kecil (chunks) ketika tersedia, tanpa harus memuat seluruh data ke dalam memori sekaligus.

### Why Use Streams?
Streams memiliki beberapa keuntungan dalam pengelolaan data, yaitu:

- Memory Efficiency: Memproses file berukuran besar tanpa harus memuat seluruh data ke dalam memori.
- Time Efficiency: Memulai pemrosesan data segera setelah data tersedia.
- Composability: Menghubungkan beberapa streams untuk membentuk alur pemrosesan data.
- Better User Experience: Mengirimkan data kepada pengguna secara bertahap, seperti pada layanan streaming video.

Sebagai contoh, ketika membaca file berukuran 1 GB pada server dengan kapasitas RAM 512 MB, penggunaan streams memungkinkan file diproses dalam bagian kecil, misalnya 64 KB, sehingga tidak perlu memuat seluruh file ke dalam memori sekaligus.

### Core Stream Types
Node.js menyediakan empat jenis utama streams yang memiliki fungsi berbeda dalam pengelolaan data.

| Stream Type | Description | Common Examples |
|---|---|---|
| Readable | Stream yang digunakan untuk membaca data dari sumber. | fs.createReadStream() |
| Writable | Stream yang digunakan untuk menulis data ke tujuan. | fs.createWriteStream() |
| Duplex | Stream yang dapat membaca sekaligus menulis data. | TCP sockets |
| Transform | Duplex stream yang dapat mengubah data ketika dibaca atau ditulis. | Zlib streams, crypto streams |

Catatan: Semua streams dalam Node.js merupakan bagian dari EventEmitter. Artinya, streams dapat menghasilkan event yang dapat didengarkan dan ditangani menggunakan event listener.

### Readable Streams
Readable streams digunakan untuk membaca data dari suatu sumber. Contohnya adalah membaca file, menerima HTTP responses pada client, menerima HTTP requests pada server, dan membaca input melalui `process.stdin`.

Readable streams memiliki dua mode pembacaan, yaitu:

- Flowing Mode: Data dibaca dari sumber dan diberikan kepada aplikasi secepat mungkin menggunakan event.
- Paused Mode: Data harus dibaca secara manual dengan memanggil metode `stream.read()`.

### Writable Streams
Writable streams digunakan untuk menulis data ke suatu tujuan. Contohnya adalah menulis data ke file, mengirim HTTP requests pada client, mengirim HTTP responses pada server, dan menampilkan data melalui `process.stdout`.

### Handling Backpressure
Ketika data ditulis ke dalam stream dengan kecepatan lebih tinggi daripada kemampuan proses penerimaannya, kondisi tersebut disebut backpressure. Metode `write()` akan mengembalikan nilai boolean yang menunjukkan apakah proses penulisan dapat dilanjutkan atau perlu menunggu.

### Pipe
Metode `pipe()` digunakan untuk menghubungkan readable stream dengan writable stream. Metode ini secara otomatis mengatur aliran data dan menangani kondisi backpressure sehingga proses pemindahan data menjadi lebih mudah.

### Chaining Pipes
Beberapa streams dapat dihubungkan secara berurutan menggunakan metode `pipe()`. Cara ini berguna ketika data perlu melalui beberapa proses, seperti membaca file, mengompres data, kemudian menyimpan hasilnya ke file baru.

### Duplex Streams
Duplex streams merupakan jenis stream yang dapat digunakan untuk membaca sekaligus menulis data. Contohnya adalah TCP socket yang memungkinkan data diterima dan dikirim melalui satu koneksi.

### Transform Streams
Transform streams merupakan jenis Duplex streams yang dapat mengubah data ketika data tersebut melewati stream. Jenis stream ini berguna untuk memproses data melalui beberapa tahapan, misalnya mengubah seluruh teks menjadi huruf kapital.

### Stream Events
Semua streams dalam Node.js merupakan bagian dari EventEmitter sehingga dapat menghasilkan beberapa event yang bisa didengarkan dan ditangani.

Beberapa event yang terdapat pada readable streams adalah:

- `data`: Dijalankan ketika stream memiliki data yang tersedia untuk dibaca.
- `end`: Dijalankan ketika tidak ada lagi data yang dapat dibaca.
- `error`: Dijalankan ketika terjadi kesalahan selama proses pembacaan.
- `close`: Dijalankan ketika sumber daya yang digunakan stream telah ditutup.
- `readable`: Dijalankan ketika data tersedia untuk dibaca.

Beberapa event yang terdapat pada writable streams adalah:

- `drain`: Dijalankan ketika stream siap menerima data kembali setelah metode `write()` mengembalikan nilai `false`.
- `finish`: Dijalankan ketika seluruh data telah selesai ditulis.
- `error`: Dijalankan ketika terjadi kesalahan selama proses penulisan.
- `close`: Dijalankan ketika sumber daya yang digunakan stream telah ditutup.
- `pipe`: Dijalankan ketika metode `pipe()` dipanggil pada readable stream.
- `unpipe`: Dijalankan ketika metode `unpipe()` dipanggil pada readable stream.

### The stream.pipeline() Method
Fungsi `pipeline()` tersedia sejak Node.js versi 10.0.0 dan digunakan untuk menghubungkan beberapa streams dengan penanganan kesalahan yang lebih baik. Metode ini juga membantu membersihkan stream ketika terjadi kesalahan selama proses berlangsung.

### Object Mode Streams
Secara default, streams bekerja dengan data berupa string dan objek Buffer. Namun, streams juga dapat diatur menggunakan object mode agar dapat memproses objek JavaScript secara langsung.

### Best Practices
Beberapa hal yang perlu diperhatikan ketika menggunakan streams dalam Node.js, yaitu:

- Error Handling: Selalu tangani event `error` pada streams untuk mencegah aplikasi mengalami kesalahan yang tidak tertangani.
- Use pipeline(): Gunakan `stream.pipeline()` dibandingkan `.pipe()` karena memiliki penanganan kesalahan dan pembersihan stream yang lebih baik.
- Handle Backpressure: Perhatikan nilai yang dikembalikan oleh metode `write()` untuk menghindari masalah penggunaan memori.
- End Streams: Selalu panggil metode `end()` pada writable streams ketika proses penulisan data telah selesai.
- Avoid Synchronous Operations: Hindari penggunaan operasi sinkron di dalam stream handler karena dapat menghambat event loop.
- Buffer Size: Perhatikan pengaturan `highWaterMark` yang digunakan untuk menentukan ukuran buffer.

## Attribute
- `Readable`
- `Writable`
- `Duplex`
- `Transform`
- `pipe()`
- `pipeline()`
- `objectMode`
- `highWaterMark`

## Example

### code snippet 1: Basic Stream
```javascript
const fs = require('fs');

// Create a readable stream from a file
const readableStream = fs.createReadStream('dataBuku.txt', 'utf8');

// Create a writable stream to a file
const writableStream = fs.createWriteStream('salinanBuku.txt');

// Pipe the data from readable to writable stream
readableStream.pipe(writableStream);

// Handle completion and errors
writableStream.on('finish', () => {
  console.log('Penyalinan file berhasil!');
});

readableStream.on('error', (err) => {
  console.error('Kesalahan membaca file:', err);
});

writableStream.on('error', (err) => {
  console.error('Kesalahan menulis file:', err);
});
```

Penjelasan kode:

Kode `require('fs')` digunakan untuk memanggil modul File System agar program dapat membaca dan menulis file. Perintah `fs.createReadStream('dataBuku.txt', 'utf8')` digunakan untuk membuat readable stream yang membaca file `dataBuku.txt` dengan format teks UTF-8. Selanjutnya, `fs.createWriteStream('salinanBuku.txt')` digunakan untuk membuat writable stream yang menuliskan data ke file baru bernama `salinanBuku.txt`. Perintah `readableStream.pipe(writableStream)` digunakan untuk mengalirkan data dari file pertama ke file tujuan. Kemudian, `writableStream.on('finish', ...)` digunakan untuk menampilkan pesan ketika proses penulisan selesai, sedangkan `readableStream.on('error', ...)` dan `writableStream.on('error', ...)` digunakan untuk menangani kesalahan saat membaca maupun menulis file.

### code snippet 2: Readable Stream
```javascript
const fs = require('fs');

// Create a readable stream from a file
const readableStream = fs.createReadStream('koleksi.txt', {
  encoding: 'utf8',
  highWaterMark: 64 * 1024
});

// Events for readable streams
readableStream.on('data', (chunk) => {
  console.log(`Data diterima sebanyak ${chunk.length} karakter.`);
  console.log(chunk);
});

readableStream.on('end', () => {
  console.log('Tidak ada lagi data yang dibaca.');
});

readableStream.on('error', (err) => {
  console.error('Kesalahan membaca data:', err);
});
```

Penjelasan kode:

Kode `require('fs')` digunakan untuk memanggil modul File System. Perintah `fs.createReadStream('koleksi.txt', {...})` digunakan untuk membuat readable stream yang membaca file `koleksi.txt`. Pengaturan `encoding: 'utf8'` digunakan untuk menentukan format teks yang dibaca, sedangkan `highWaterMark: 64 * 1024` digunakan untuk menentukan ukuran maksimal bagian data yang dibaca dalam satu waktu, yaitu 64 KB. Selanjutnya, `readableStream.on('data', ...)` digunakan untuk menangani data yang diterima secara bertahap. Perintah `readableStream.on('end', ...)` digunakan untuk menampilkan pesan ketika seluruh data selesai dibaca, sedangkan `readableStream.on('error', ...)` digunakan untuk menangani kesalahan selama proses pembacaan.

### code snippet 3: Paused Mode
```javascript
const fs = require('fs');

// Paused mode example
const readableStream = fs.createReadStream('arsip.txt', {
  encoding: 'utf8',
  highWaterMark: 64 * 1024
});

// Manually consume the stream using read()
readableStream.on('readable', () => {
  let chunk;

  while (null !== (chunk = readableStream.read())) {
    console.log(`Data dibaca sebanyak ${chunk.length} karakter.`);
    console.log(chunk);
  }
});

readableStream.on('end', () => {
  console.log('Seluruh data selesai dibaca.');
});
```

Penjelasan kode:

Kode `fs.createReadStream('arsip.txt', {...})` digunakan untuk membuat readable stream yang membaca file `arsip.txt`. Perintah `readableStream.on('readable', ...)` digunakan untuk menjalankan fungsi ketika data tersedia untuk dibaca. Variabel `chunk` digunakan untuk menampung bagian data yang dibaca, sedangkan `readableStream.read()` digunakan untuk mengambil data dari stream secara manual. Perulangan `while` digunakan untuk membaca data selama masih tersedia. Selanjutnya, `readableStream.on('end', ...)` digunakan untuk menampilkan pesan ketika seluruh data telah selesai dibaca.

### code snippet 4: Writable Stream
```javascript
const fs = require('fs');

// Create a writable stream to a file
const writableStream = fs.createWriteStream('laporan.txt');

// Write data to the stream
writableStream.write('Laporan Koleksi Perpustakaan\n');
writableStream.write('Jumlah buku: 250\n');
writableStream.write('Jumlah majalah: 75\n');

// End the stream
writableStream.end();

// Events for writable streams
writableStream.on('finish', () => {
  console.log('Semua data berhasil ditulis ke file.');
});

writableStream.on('error', (err) => {
  console.error('Kesalahan menulis data:', err);
});
```

Penjelasan kode:

Kode `require('fs')` digunakan untuk memanggil modul File System. Perintah `fs.createWriteStream('laporan.txt')` digunakan untuk membuat writable stream yang berfungsi menulis data ke file `laporan.txt`. Selanjutnya, `writableStream.write()` digunakan untuk memasukkan beberapa data ke dalam file secara bertahap. Perintah `writableStream.end()` digunakan untuk mengakhiri proses penulisan data. Kemudian, `writableStream.on('finish', ...)` digunakan untuk menampilkan pesan ketika seluruh data berhasil ditulis, sedangkan `writableStream.on('error', ...)` digunakan untuk menangani kesalahan selama proses penulisan.

### code snippet 5: Backpressure
```javascript
const fs = require('fs');
const writableStream = fs.createWriteStream('dataLaporan.txt');

function writeData() {
  let i = 50;

  function write() {
    let ok = true;

    do {
      i--;

      if (i === 0) {
        // Last time, close the stream
        writableStream.write('Data terakhir!\n');
        writableStream.end();
      } else {
        // Continue writing data
        const data = `Data laporan ${i}\n`;

        // Write and check if we should continue
        ok = writableStream.write(data);
      }
    }
    while (i > 0 && ok);

    if (i > 0) {
      // Wait for the drain event before writing more
      writableStream.once('drain', write);
    }
  }

  write();
}

writeData();

writableStream.on('finish', () => {
  console.log('Seluruh data berhasil ditulis.');
});
```

Penjelasan kode:

Kode `fs.createWriteStream('dataLaporan.txt')` digunakan untuk membuat writable stream yang menuliskan data ke file `dataLaporan.txt`. Fungsi `writeData()` digunakan untuk mengatur proses penulisan data, sedangkan variabel `i` digunakan untuk menghitung jumlah data yang akan ditulis. Fungsi `write()` digunakan untuk menjalankan proses penulisan secara berulang. Perintah `writableStream.write(data)` digunakan untuk menulis setiap bagian data dan mengembalikan nilai boolean yang disimpan dalam variabel `ok`. Perulangan `do...while` digunakan untuk melanjutkan penulisan selama jumlah data masih tersedia dan proses penulisan masih memungkinkan. Jika penulisan harus menunggu, perintah `writableStream.once('drain', write)` digunakan untuk menjalankan kembali fungsi `write()` ketika stream siap menerima data berikutnya. Sementara itu, `writableStream.end()` digunakan untuk mengakhiri stream setelah seluruh data selesai ditulis.

## Security and Privacy
Penggunaan streams yang tidak tepat dapat menyebabkan kebocoran memori (memory leaks) dan masalah kinerja aplikasi. Oleh karena itu, selalu tangani kesalahan dan akhiri streams dengan benar.

## Technical Summary
Streams merupakan konsep dasar dalam Node.js yang digunakan untuk mengelola data secara efisien. Streams memiliki beberapa fungsi utama, yaitu:
- Memproses data secara bertahap tanpa harus memuat seluruh data ke dalam memori.
- Menghemat penggunaan memori ketika menangani kumpulan data berukuran besar.
- Memungkinkan proses pengolahan data dimulai sebelum seluruh data tersedia.
- Menghubungkan beberapa proses pengolahan data melalui stream pipeline.
- Digunakan secara luas dalam berbagai fitur dan modul bawaan Node.js.

## Specifications
Fungsi `pipeline()` tersedia sejak Node.js versi 10.0.0.

## Compatibility
| Modul | Tersedia di Node.js | Perlu Dipasang | Keterangan |
|---|---|---|---|
| `stream` | Ya | Tidak | Modul bawaan |
| `fs` | Ya | Tidak | Modul bawaan |
| `zlib` | Ya | Tidak | Modul bawaan |
| `net` | Ya | Tidak | Modul bawaan |
| `http` | Ya | Tidak | Modul bawaan |
| `csv-parser` | Tidak | Ya | Pasang dengan `npm install csv-parser` |

## Reference
W3Schools. (n.d.). *Node.js streams*. https://www.w3schools.com/nodejs/nodejs_streams.asp
