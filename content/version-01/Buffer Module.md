---
date: 2026-12-26T21:20:40+07:00
title: Node.js Buffer Module
group: Node.js
sorts: 29
terms: programming
owner: Aliffia Fitri Syaqillah
description: Mempelajari penggunaan Buffer di Node.js, mulai dari pembuatan dan manipulasi data biner, encoding, berbagai metode Buffer, hingga penerapannya pada Streams, File System, performa, dan keamanan data.
---

## General

What is the Buffer Module: Modul Buffer dalam Node.js digunakan untuk menangani data biner (binary data). Buffer memiliki kemiripan dengan array bilangan bulat, tetapi ukurannya tetap dan berhubungan dengan alokasi memori secara langsung di luar JavaScript V8 Engine.

Getting Started with Buffers: Node.js menyediakan class `Buffer` sebagai objek global sehingga tidak perlu mengimpor modul secara khusus. Buffer dapat digunakan untuk menyimpan serta mengolah data dalam bentuk byte.

Working with Encodings: Buffer mendukung berbagai encoding, seperti `utf8`, `ascii`, `latin1`, `base64`, `hex`, dan `ucs2/utf16le`, untuk mengubah teks menjadi data biner maupun sebaliknya.

## Attribute

| Informasi | Penjelasan |
| --- | --- |
| Buffer.alloc() | Membuat Buffer baru dengan ukuran tertentu yang seluruh isinya diinisialisasi dengan angka nol. |
| Buffer.allocUnsafe() | Membuat Buffer tanpa menginisialisasi isi memorinya, sehingga lebih cepat tetapi dapat berisi data lama. |
| Buffer.from() | Membuat Buffer dari string, array, atau ArrayBuffer. |
| Writing and Reading | Data ditulis dengan `write()` atau posisi byte, dan dibaca dengan `toString()`. |
| Buffer Methods | `compare()`, `copy()`, `slice()`, `toString()`, dan `equals()` digunakan untuk membandingkan, menyalin, memotong, dan mengubah Buffer. |
| Concatenating and Searching | `Buffer.concat()` menggabungkan Buffer, sedangkan `indexOf()`, `includes()`, dan `lastIndexOf()` mencari nilai. |
| Streams and File System | Buffer digunakan untuk memproses potongan data pada stream serta membaca dan menulis file. |
| Performance | Buffer pool membantu mengurangi alokasi memori yang berulang. |

## Example

### code snipet 1: Basic Buffer Example

```javascript
// Create a buffer from a string
const buf = Buffer.from('Selamat Belajar');

// Buffers can be converted to strings
console.log(buf.toString()); // 'Selamat Belajar'

// Access individual bytes
console.log(buf[0]); // 83 (ASCII for 'S')

// Buffers have a fixed length
console.log(buf.length); // 15
```

Kode `Buffer.from('Selamat Belajar')` digunakan untuk membuat Buffer dari sebuah teks. Perintah `buf.toString()` digunakan untuk mengubah data Buffer kembali menjadi teks agar dapat dibaca. Selanjutnya, `buf[0]` digunakan untuk mengakses byte pertama dari Buffer yang menghasilkan angka 83 sebagai kode ASCII huruf 'S'. Perintah `buf.length` digunakan untuk mengetahui jumlah byte yang terdapat dalam Buffer.


### code snipet 2: Creating Buffers

**Buffer.alloc()**

```javascript
// Create a buffer of 8 bytes filled with zeros
const buffer1 = Buffer.alloc(8);
console.log(buffer1);
```

Kode `Buffer.alloc(8)` digunakan untuk membuat Buffer baru dengan kapasitas 8 byte yang seluruh isinya diisi dengan angka nol. Selanjutnya, `console.log(buffer1)` digunakan untuk menampilkan isi Buffer yang telah dibuat.

**Buffer.allocUnsafe()**

```javascript
// Create an uninitialized buffer of 8 bytes
const buffer2 = Buffer.allocUnsafe(8);
console.log(buffer2);

// Fill the buffer with zeros for security
buffer2.fill(0);
console.log(buffer2);
```

Kode `Buffer.allocUnsafe(8)` digunakan untuk membuat Buffer dengan ukuran 8 byte tanpa menginisialisasi isi memorinya. Perintah `console.log(buffer2)` digunakan untuk menampilkan isi Buffer tersebut. Selanjutnya, `buffer2.fill(0)` digunakan untuk mengisi seluruh bagian Buffer dengan angka nol agar tidak menyisakan data lama di dalamnya. Perintah `console.log(buffer2)` berikutnya digunakan untuk menampilkan Buffer setelah seluruh isinya diisi dengan angka nol.

Catatan keamanan: `Buffer.allocUnsafe()` sebaiknya dihindari jika tidak benar-benar diperlukan karena dapat mengekspos data lama dari memori.

**Buffer.from()**

```javascript
// Create a buffer from a string
const buffer3 = Buffer.from('Perpustakaan Digital');
console.log(buffer3);
console.log(buffer3.toString());

// Create a buffer from an array of integers
const buffer4 = Buffer.from([70, 71, 72, 73]);
console.log(buffer4);
console.log(buffer4.toString());

// Create a buffer from another buffer
const buffer5 = Buffer.from(buffer4);
console.log(buffer5);
```

Kode `Buffer.from('Perpustakaan Digital')` digunakan untuk membuat Buffer berdasarkan teks yang diberikan. Perintah `console.log(buffer3)` digunakan untuk menampilkan isi Buffer dalam bentuk byte, sedangkan `buffer3.toString()` digunakan untuk mengubahnya kembali menjadi teks. Selanjutnya, `Buffer.from([70, 71, 72, 73])` digunakan untuk membuat Buffer dari array bilangan bulat yang mewakili kode karakter. Perintah `console.log(buffer4)` digunakan untuk menampilkan isi Buffer, sedangkan `buffer4.toString()` digunakan untuk menampilkan hasilnya dalam bentuk teks. Terakhir, `Buffer.from(buffer4)` digunakan untuk membuat Buffer baru dengan menyalin data dari Buffer sebelumnya.


### code snipet 3: Using Buffers

**Writing to Buffers**

```javascript
// Create an empty buffer
const buffer = Buffer.alloc(12);

// Write a string to the buffer
buffer.write('Selamat');
console.log(buffer);
console.log(buffer.toString());

// Write bytes at specific positions
buffer[7] = 32;
buffer[8] = 68;
buffer.write('ata', 9);
console.log(buffer.toString());
```

Kode `Buffer.alloc(12)` digunakan untuk membuat Buffer kosong dengan kapasitas 12 byte. Perintah `buffer.write('Selamat')` digunakan untuk menuliskan teks ke dalam Buffer. Selanjutnya, `console.log(buffer)` digunakan untuk menampilkan isi Buffer dalam bentuk byte, sedangkan `buffer.toString()` digunakan untuk menampilkan isinya dalam bentuk teks. Perintah `buffer[7] = 32` dan `buffer[8] = 68` digunakan untuk mengisi byte pada posisi tertentu dengan nilai yang telah ditentukan. Kemudian, `buffer.write('ata', 9)` digunakan untuk menuliskan teks mulai dari posisi byte ke-9 sehingga hasil akhirnya dapat ditampilkan menggunakan `console.log(buffer.toString())`.

**Reading from Buffers**

```javascript
// Create a buffer from a string
const buffer = Buffer.from('Belajar Node.js');

// Read the entire buffer as a string
console.log(buffer.toString());

// Read a portion of the buffer
console.log(buffer.toString('utf8', 0, 7));

// Read a single byte
console.log(buffer[0]);

// Convert the ASCII code to a character
console.log(String.fromCharCode(buffer[0]));
```

Kode `Buffer.from('Belajar Node.js')` digunakan untuk membuat Buffer berdasarkan teks yang diberikan. Perintah `buffer.toString()` digunakan untuk membaca seluruh isi Buffer dan mengubahnya menjadi teks. Selanjutnya, `buffer.toString('utf8', 0, 7)` digunakan untuk membaca sebagian data menggunakan format UTF-8, dimulai dari posisi 0 hingga sebelum posisi 7. Perintah `buffer[0]` digunakan untuk mengambil nilai byte pertama dari Buffer. Terakhir, `String.fromCharCode(buffer[0])` digunakan untuk mengubah nilai kode karakter tersebut menjadi huruf yang dapat dibaca.

**Iterating Through Buffers**

```javascript
// Create a buffer from a string
const buffer = Buffer.from('Data');

// Iterate using for...of loop
for (const byte of buffer) {
  console.log(byte);
}

// Iterate using forEach
buffer.forEach((byte, index) => {
  console.log(`Byte at position ${index}: ${byte}`);
});
```

Kode `Buffer.from('Data')` digunakan untuk membuat Buffer dari teks yang diberikan. Perulangan `for...of` digunakan untuk membaca setiap byte yang terdapat dalam Buffer dan menampilkannya melalui `console.log(byte)`. Selanjutnya, metode `buffer.forEach()` digunakan untuk mengulangi setiap byte dengan menggunakan parameter `byte` sebagai nilai byte dan `index` sebagai posisi byte dalam Buffer. Perintah `console.log()` digunakan untuk menampilkan nilai byte beserta posisi masing-masing.


### code snipet 4: Buffer Methods

**Buffer.compare()**

```javascript
const buffer1 = Buffer.from('DEF');
const buffer2 = Buffer.from('EFG');
const buffer3 = Buffer.from('DEF');

console.log(Buffer.compare(buffer1, buffer2));
console.log(Buffer.compare(buffer2, buffer1));
console.log(Buffer.compare(buffer1, buffer3));
```

Kode `Buffer.from()` digunakan untuk membuat tiga Buffer yang berisi teks berbeda. Perintah `Buffer.compare(buffer1, buffer2)` digunakan untuk membandingkan isi Buffer pertama dengan Buffer kedua. Jika hasilnya negatif, berarti Buffer pertama berada sebelum Buffer kedua. Jika hasilnya positif, berarti Buffer pertama berada setelah Buffer kedua. Sementara itu, jika hasilnya nol, berarti kedua Buffer memiliki isi yang sama. Perintah `console.log()` digunakan untuk menampilkan hasil perbandingan tersebut.

**buffer.copy()**

```javascript
// Create source and target buffers
const source = Buffer.from('Perpustakaan');
const target = Buffer.alloc(source.length);

// Copy from source to target
source.copy(target);
console.log(target.toString());

// Create a target buffer for partial copy
const partialTarget = Buffer.alloc(6);

// Copy only part of the source
source.copy(partialTarget, 0, 0, 6);
console.log(partialTarget.toString());
```

Kode `Buffer.from('Perpustakaan')` digunakan untuk membuat Buffer sumber yang berisi teks Perpustakaan. Selanjutnya, `Buffer.alloc(source.length)` digunakan untuk membuat Buffer tujuan dengan ukuran yang sama seperti Buffer sumber. Perintah `source.copy(target)` digunakan untuk menyalin seluruh data dari Buffer sumber ke Buffer tujuan, sedangkan `target.toString()` digunakan untuk menampilkan hasil penyalinan dalam bentuk teks. Kemudian, `Buffer.alloc(6)` digunakan untuk membuat Buffer baru dengan kapasitas 6 byte. Perintah `source.copy(partialTarget, 0, 0, 6)` digunakan untuk menyalin sebagian data dari Buffer sumber, dimulai dari posisi 0 hingga sebelum posisi 6, ke Buffer tujuan yang dimulai dari posisi 0. Terakhir, `partialTarget.toString()` digunakan untuk menampilkan hasil penyalinan sebagian data.

**buffer.slice()**

```javascript
const buffer = Buffer.from('Perpustakaan Digital');

// Create a slice from position 13 to the end
const slice = buffer.slice(13);
console.log(slice.toString());

// Create a slice from position 0 to 12
const slice2 = buffer.slice(0, 12);
console.log(slice2.toString());

// Modify the slice
slice[0] = 100;
console.log(slice.toString());
console.log(buffer.toString());
```

Kode `Buffer.from('Perpustakaan Digital')` digunakan untuk membuat Buffer dari teks yang diberikan. Perintah `buffer.slice(13)` digunakan untuk mengambil bagian Buffer mulai dari posisi byte ke-13 hingga akhir. Selanjutnya, `buffer.slice(0, 12)` digunakan untuk mengambil bagian Buffer mulai dari posisi 0 hingga sebelum posisi 12. Perintah `slice.toString()` dan `slice2.toString()` digunakan untuk menampilkan hasil potongan Buffer dalam bentuk teks. Kemudian, `slice[0] = 100` digunakan untuk mengubah nilai byte pertama pada bagian Buffer yang telah dipotong. Karena `slice()` menggunakan area memori yang sama dengan Buffer asli, perubahan tersebut juga dapat memengaruhi isi Buffer awal.

Catatan: Metode `buffer.slice()` menghasilkan tampilan dari memori Buffer yang sama, sehingga perubahan pada Buffer asli maupun hasil potongannya dapat memengaruhi satu sama lain.

**buffer.toString()**

```javascript
const buffer = Buffer.from('Teknologi Informasi');

// Default encoding is UTF-8
console.log(buffer.toString());

// Specify encoding
console.log(buffer.toString('utf8'));

// Decode only a portion of the buffer
console.log(buffer.toString('utf8', 0, 10));

// Using different encodings
const hexBuffer = Buffer.from('44617461', 'hex');
console.log(hexBuffer.toString());

const base64Buffer = Buffer.from('QnVrdQ==', 'base64');
console.log(base64Buffer.toString());
```

Kode `Buffer.from('Teknologi Informasi')` digunakan untuk membuat Buffer dari teks yang diberikan. Perintah `buffer.toString()` digunakan untuk mengubah seluruh isi Buffer menjadi teks menggunakan format UTF-8 sebagai format bawaan. Selanjutnya, `buffer.toString('utf8')` digunakan untuk menentukan format encoding secara langsung. Perintah `buffer.toString('utf8', 0, 10)` digunakan untuk membaca sebagian isi Buffer mulai dari posisi 0 hingga sebelum posisi 10. Kemudian, `Buffer.from('44617461', 'hex')` digunakan untuk membuat Buffer dari data dengan format Hex, sedangkan `Buffer.from('QnVrdQ==', 'base64')` digunakan untuk membuat Buffer dari data dengan format Base64. Perintah `toString()` digunakan untuk mengubah kedua Buffer tersebut kembali menjadi teks.

**buffer.equals()**

```javascript
const buffer1 = Buffer.from('Data');
const buffer2 = Buffer.from('Data');
const buffer3 = Buffer.from('File');

console.log(buffer1.equals(buffer2));
console.log(buffer1.equals(buffer3));
console.log(buffer1 === buffer2);
```

Kode `Buffer.from()` digunakan untuk membuat tiga Buffer dengan isi yang berbeda. Perintah `buffer1.equals(buffer2)` digunakan untuk membandingkan isi Buffer pertama dan kedua, sedangkan `buffer1.equals(buffer3)` digunakan untuk membandingkan isi Buffer pertama dan ketiga. Jika isi kedua Buffer sama, hasilnya adalah `true`, sedangkan jika berbeda hasilnya `false`. Perintah `buffer1 === buffer2` digunakan untuk membandingkan apakah kedua variabel merujuk pada objek Buffer yang sama, bukan sekadar memiliki isi yang sama.


### code snipet 5: Encodings and Advanced Operations

**Working with Encodings**

```javascript
// Create a string
const str = 'Informasi Buku';

// Convert to different encodings
const utf8Buffer = Buffer.from(str, 'utf8');
console.log('UTF-8:', utf8Buffer);

const base64Str = utf8Buffer.toString('base64');
console.log('Base64 string:', base64Str);

const hexStr = utf8Buffer.toString('hex');
console.log('Hex string:', hexStr);

// Convert back to original
const fromBase64 = Buffer.from(base64Str, 'base64').toString('utf8');
console.log('From Base64:', fromBase64);

const fromHex = Buffer.from(hexStr, 'hex').toString('utf8');
console.log('From Hex:', fromHex);
```

Kode `const str = 'Informasi Buku'` digunakan untuk membuat variabel yang berisi teks. Perintah `Buffer.from(str, 'utf8')` digunakan untuk mengubah teks tersebut menjadi Buffer dengan format UTF-8. Selanjutnya, `utf8Buffer.toString('base64')` digunakan untuk mengubah data Buffer menjadi format Base64, sedangkan `utf8Buffer.toString('hex')` digunakan untuk mengubahnya menjadi format Hex. Perintah `Buffer.from(base64Str, 'base64').toString('utf8')` digunakan untuk mengembalikan data dari format Base64 menjadi teks UTF-8. Begitu juga dengan `Buffer.from(hexStr, 'hex').toString('utf8')` yang digunakan untuk mengembalikan data dari format Hex menjadi teks semula.

**Concatenating Buffers**

```javascript
const buf1 = Buffer.from('Data ');
const buf2 = Buffer.from('Perpustakaan');

// Concatenate buffers
const combined = Buffer.concat([buf1, buf2]);
console.log(combined.toString());

// With a maximum length parameter
const partial = Buffer.concat([buf1, buf2], 8);
console.log(partial.toString());
```

Kode `Buffer.from('Data ')` dan `Buffer.from('Perpustakaan')` digunakan untuk membuat dua Buffer dengan isi teks yang berbeda. Perintah `Buffer.concat([buf1, buf2])` digunakan untuk menggabungkan kedua Buffer tersebut menjadi satu Buffer baru. Selanjutnya, `combined.toString()` digunakan untuk menampilkan hasil penggabungan dalam bentuk teks. Perintah `Buffer.concat([buf1, buf2], 8)` digunakan untuk menggabungkan kedua Buffer dengan batas maksimal 8 byte sehingga hanya sebagian data yang disimpan. Terakhir, `partial.toString()` digunakan untuk menampilkan hasil penggabungan tersebut.

**Searching in Buffers**

```javascript
const buf = Buffer.from('Perpustakaan Digital Indonesia');

// Find the first occurrence of a value
console.log(buf.indexOf('Digital'));

// Check if buffer contains a value
console.log(buf.includes('Indonesia'));

// Find the last occurrence of a value
console.log(buf.lastIndexOf('a'));
```

Kode `Buffer.from('Perpustakaan Digital Indonesia')` digunakan untuk membuat Buffer dari teks yang akan dicari. Perintah `buf.indexOf('Digital')` digunakan untuk mencari posisi pertama kata Digital dalam Buffer. Selanjutnya, `buf.includes('Indonesia')` digunakan untuk memeriksa apakah kata Indonesia terdapat di dalam Buffer dan menghasilkan nilai `true` atau `false`. Perintah `buf.lastIndexOf('a')` digunakan untuk mencari posisi kemunculan terakhir karakter 'a' dalam Buffer. Hasil pencarian tersebut ditampilkan menggunakan `console.log()`.

**Buffer and Streams**

```javascript
const fs = require('fs');
const { Transform } = require('stream');

// Create a transform stream that processes data in chunks
const transformStream = new Transform({
  transform(chunk, encoding, callback) {
    // Process each chunk
    const processed = chunk.toString().toLowerCase();
    this.push(Buffer.from(processed));
    callback();
  }
});

// Create a read stream from a file
const readStream = fs.createReadStream('dataAsli.txt');

// Create a write stream to a file
const writeStream = fs.createWriteStream('dataBaru.txt');

// Process the file in chunks
readStream.pipe(transformStream).pipe(writeStream);
```

Kode `require('fs')` digunakan untuk memanggil modul File System, sedangkan `require('stream')` digunakan untuk mengambil class `Transform`. Perintah `new Transform({...})` digunakan untuk membuat transform stream yang berfungsi mengolah data dalam bentuk potongan-potongan kecil. Metode `transform(chunk, encoding, callback)` digunakan untuk memproses setiap bagian data yang diterima. Perintah `chunk.toString().toLowerCase()` digunakan untuk mengubah data menjadi teks dengan huruf kecil, sedangkan `this.push(Buffer.from(processed))` digunakan untuk mengubah hasil pemrosesan kembali menjadi Buffer dan meneruskannya ke stream berikutnya. Selanjutnya, `fs.createReadStream('dataAsli.txt')` digunakan untuk membaca file sumber, sedangkan `fs.createWriteStream('dataBaru.txt')` digunakan untuk membuat file tujuan. Metode `pipe()` digunakan untuk menghubungkan kedua stream melalui proses transformasi sehingga isi file yang sudah diubah menjadi huruf kecil dapat disimpan ke file baru.

**Buffer and File System**

```javascript
const fs = require('fs');

// Write buffer to file
const writeBuffer = Buffer.from('Data Arsip Digital');

fs.writeFile('arsip.txt', writeBuffer, (err) => {
  if (err) throw err;

  console.log('File berhasil disimpan');

  // Read file into buffer
  fs.readFile('arsip.txt', (err, data) => {
    if (err) throw err;

    // 'data' is a buffer
    console.log('Read buffer:', data);
    console.log('Buffer content:', data.toString());

    // Read only part of the file into a buffer
    const smallBuffer = Buffer.alloc(6);

    fs.open('arsip.txt', 'r', (err, fd) => {
      if (err) throw err;

      // Read 6 bytes starting at position 6
      fs.read(fd, smallBuffer, 0, 6, 6, (err, bytesRead, buffer) => {
        if (err) throw err;

        console.log('Partial read:', buffer.toString());

        fs.close(fd, (err) => {
          if (err) throw err;
        });
      });
    });
  });
});
```

Kode `require('fs')` digunakan untuk memanggil modul File System, sedangkan `Buffer.from('Data Arsip Digital')` digunakan untuk membuat Buffer dari teks yang akan disimpan. Perintah `fs.writeFile('arsip.txt', writeBuffer, ...)` digunakan untuk menulis data Buffer ke dalam file bernama `arsip.txt`. Parameter `err` digunakan untuk memeriksa apakah terjadi kesalahan selama proses penyimpanan. Selanjutnya, `fs.readFile('arsip.txt', ...)` digunakan untuk membaca seluruh isi file ke dalam Buffer. Perintah `console.log('Read buffer:', data)` digunakan untuk menampilkan data dalam bentuk Buffer, sedangkan `data.toString()` digunakan untuk menampilkan isi Buffer sebagai teks. Kemudian, `Buffer.alloc(6)` digunakan untuk membuat Buffer dengan kapasitas 6 byte. Perintah `fs.open('arsip.txt', 'r', ...)` digunakan untuk membuka file dalam mode baca. Selanjutnya, `fs.read(fd, smallBuffer, 0, 6, 6, ...)` digunakan untuk membaca 6 byte data mulai dari posisi ke-6 dan menyimpannya ke dalam `smallBuffer`. Perintah `buffer.toString()` digunakan untuk menampilkan bagian file yang berhasil dibaca. Terakhir, `fs.close(fd, ...)` digunakan untuk menutup file setelah proses pembacaan selesai.

**Buffer Pool**

```javascript
// Simple buffer pool implementation
class BufferPool {
  constructor(bufferSize = 512, poolSize = 5) {
    this.bufferSize = bufferSize;
    this.pool = Array(poolSize).fill().map(() => Buffer.alloc(bufferSize));
    this.used = Array(poolSize).fill(false);
  }

  // Get a buffer from the pool
  get() {
    const index = this.used.indexOf(false);

    if (index === -1) {
      // Pool is full, create a new buffer
      console.log('Pool penuh, membuat buffer baru');
      return Buffer.alloc(this.bufferSize);
    }

    this.used[index] = true;
    return this.pool[index];
  }

  // Return a buffer to the pool
  release(buffer) {
    const index = this.pool.indexOf(buffer);

    if (index !== -1) {
      // Zero the buffer for security
      buffer.fill(0);
      this.used[index] = false;
    }
  }
}

// Usage example
const pool = new BufferPool(12, 2);

const buf1 = pool.get();
const buf2 = pool.get();
const buf3 = pool.get();

buf1.write('Informasi');
console.log(buf1.toString());

// Return buf1 to the pool
pool.release(buf1);

// Get another buffer
const buf4 = pool.get();
console.log(buf4.toString());
```

Kode `class BufferPool` digunakan untuk membuat class yang mengelola kumpulan Buffer agar dapat digunakan kembali. Konstruktor `constructor(bufferSize = 512, poolSize = 5)` digunakan untuk menentukan ukuran Buffer dan jumlah Buffer yang tersedia dalam pool. Perintah `Buffer.alloc(bufferSize)` digunakan untuk membuat Buffer dengan ukuran yang telah ditentukan, sedangkan `Array(poolSize).fill(false)` digunakan untuk mencatat status penggunaan setiap Buffer. Metode `get()` digunakan untuk mengambil Buffer yang belum digunakan dengan mencari posisi bernilai `false` melalui `this.used.indexOf(false)`. Jika seluruh Buffer sedang digunakan, program akan membuat Buffer baru menggunakan `Buffer.alloc()`. Selanjutnya, metode `release(buffer)` digunakan untuk mengembalikan Buffer ke dalam pool. Perintah `buffer.fill(0)` digunakan untuk mengosongkan isi Buffer dengan angka nol sebelum digunakan kembali, sedangkan `this.used[index] = false` digunakan untuk menandai bahwa Buffer sudah tersedia. Pada bagian penggunaan, `new BufferPool(12, 2)` digunakan untuk membuat pool dengan dua Buffer berukuran 12 byte. Perintah `pool.get()` digunakan untuk mengambil Buffer, sedangkan `buf1.write('Informasi')` digunakan untuk menuliskan teks ke dalam Buffer. Kemudian, `pool.release(buf1)` digunakan untuk mengembalikan Buffer pertama agar dapat digunakan kembali.

**Handling Sensitive Data**

```javascript
// Example: Safely handling sensitive data
function processToken(token) {
  // Create a buffer to hold the token
  const tokenBuffer = Buffer.from(token);

  // Process the token
  const hashedToken = hashToken(tokenBuffer);

  // Zero out the original token buffer
  tokenBuffer.fill(0);

  return hashedToken;
}

// Simple hashing function for demonstration
function hashToken(buffer) {
  let hash = 0;

  for (let i = 0; i < buffer.length; i++) {
    hash = ((hash << 5) - hash) + buffer[i];
    hash |= 0;
  }

  return hash.toString(16);
}

// Usage
const token = 'dataAman456';
const hashedToken = processToken(token);
console.log('Hashed token:', hashedToken);
```

Fungsi `processToken(token)` digunakan untuk mengolah data token yang diterima melalui parameter `token`. Perintah `Buffer.from(token)` digunakan untuk mengubah token menjadi Buffer agar dapat diproses dalam bentuk byte. Selanjutnya, `hashToken(tokenBuffer)` digunakan untuk menjalankan proses pengubahan data Buffer menjadi nilai hash. Perintah `tokenBuffer.fill(0)` digunakan untuk mengisi Buffer asli dengan angka nol setelah proses selesai agar data awal tidak tetap tersimpan di dalam Buffer tersebut. Fungsi `hashToken(buffer)` digunakan untuk melakukan perhitungan hash sederhana dengan membaca setiap byte menggunakan perulangan `for`. Perintah `hash.toString(16)` digunakan untuk mengubah hasil perhitungan menjadi format heksadesimal. Terakhir, `processToken(token)` digunakan untuk memproses token yang diberikan, sedangkan `console.log()` digunakan untuk menampilkan hasil hash.

## Security and Privacy
Buffer dapat berisi data sensitif yang tersimpan di dalam memori. Oleh karena itu, penggunaannya perlu diperhatikan, terutama ketika data tersebut ditampilkan kepada pengguna atau dimasukkan ke dalam log program. Penggunaan `Buffer.allocUnsafe()` sebaiknya dihindari, kecuali benar-benar diperlukan untuk meningkatkan kinerja dan seluruh Buffer langsung diisi sebelum digunakan. Apabila Buffer sebelumnya menyimpan informasi sensitif, isinya perlu diganti dengan angka nol setelah digunakan. Selain itu, pembagian instance Buffer atau hasil potongannya harus dilakukan dengan hati-hati karena perubahan pada satu bagian dapat memengaruhi bagian lainnya. Data Buffer yang diterima dari sumber eksternal juga perlu diperiksa dan divalidasi.

## Technical Summary
Buffer digunakan untuk menangani data biner di Node.js, baik untuk operasi file, komunikasi jaringan, maupun pemrosesan data.

## Spesifications
Konstruktor `Buffer()` sudah tidak disarankan (deprecated) sejak Node.js versi 6.0.0.

## Compability
Buffer dapat digunakan pada aplikasi yang berjalan di Node.js dan tersedia sebagai objek global tanpa perlu diimpor.

## Reference
W3Schools. (n.d.). *Node.js buffer module*. https://www.w3schools.com/nodejs/nodejs_buffer.asp
