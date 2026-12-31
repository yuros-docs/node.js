---
date: 2026-12-29
title: Node V8 Engine, Node Architecture, dan Node Event Loop
group: 3
sorts: 7,8,9
terms: Node V8 Engine, Node Architecture, dan Node Event Loop
owner: SITI NUR HANIFAH
description: dokumentasi Node V8 Engine, Node Architecture, dan Node Event Loop
---

## General
V8 adalah mesin pencari eksekusi (JavaScript & WebAssembly engine) open-source buatan Google yang ditulis menggunakan bahasa C++. Awalnya V8 dibangun untuk menjalankan JavaScript di dalam browser Google Chrome, lalu dipakai oleh Node.js sebagai mesin utama untuk mengeksekusi kode JavaScript di sisi server tanpa bantuan browser.
Architecture ialah operator yang merujuk pada eksekusi kode JavaScript-nya yang berjalan di satu Main Thread V8, bukan berarti seluruh proses Node.js di sistem operasi hanya punya satu thread saja.
Event Loop adalah siklus perulangan milik libuv yang mengatur kapan callback hasil operasi asinkron boleh masuk ke Call Stack V8. Selama masih ada timer aktif, pendengar server jaringan, atau operasi I/O yang belum rampung, Event Loop akan terus berputar menjaga proses Node.js tetap hidup.

## Attribute
1. Parsing dan Pembentukan AST: Parser membaca kode JavaScript, memecahnya menjadi potongan token (lexical analysis), lalu menyusunnya menjadi pohon struktur sintaks yang disebut AST (Abstract Syntax Tree).
2. Ignition (Interpreter) digunakan untuk mengubah menjadi bytecode. Memakai bytecode membuat aplikasi lebih hemat memori dan cepat menyala (startup singkat) karena V8 tidak perlu mengompilasi seluruh isi file ke kode mesin sekaligus di awal.
3. Profiling, Hidden Classes, dan Inline Caching: mengumpulkan catatan feedback (misalnya sebuah fungsi sudah dipanggil ribuan kali dan argumen yang masuk selalu bertipe angka atau punya bentuk properti objek yang sama). Di belakang layar, V8 juga membuat struktur internal bernama Hidden Classes (atau Shapes/Maps) dan Inline Caching supaya pencarian properti objek seperti produk
4. TurboFan (Optimizing Compiler) dan Deoptimization:TurboFan (Optimizing Compiler) dan Deoptimization

## Example

## Contoh 1: Memantau Memori Generasional V8 dan Optimasi JIT pada Pengolahan Data
```
const v8 = require('v8');

function ambilUkuranRuangHeap() {
  const daftarRuang = ['new_space', 'old_space', 'code_space'];
  const hasil = {};
  for (const ruang of v8.getHeapSpaceStatistics()) {
    if (daftarRuang.includes(ruang.space_name)) {
      hasil[ruang.space_name] = (ruang.space_used_size / 1024 / 1024).toFixed(2) + ' MB';
    }
  }
  return hasil;
}

console.log('Versi Node.js :', process.version);
console.log('Versi V8      :', process.versions.v8);
console.log('Heap Awal     :', ambilUkuranRuangHeap());

// Membuat 50.000 data transaksi dengan bentuk properti objek yang konsisten
// supaya Hidden Classes stabil dan perulangannya dioptimasi oleh TurboFan
const daftarTransaksi = [];
const kategoriList = ['Elektronik', 'Buku', 'Kebutuhan Pokok'];

for (let i = 1; i <= 50000; i++) {
  daftarTransaksi.push({
    id: i,
    kategori: kategoriList[i % kategoriList.length],
    nominal: (i % 20 + 1) * 15000,
    lunas: i % 4 !== 0,
  });
}

function rekapTransaksiLunas(data) {
  const rekap = {};
  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    if (!item.lunas) continue;
    rekap[item.kategori] = (rekap[item.kategori] || 0) + item.nominal;
  }
  return rekap;
}

const mulai = performance.now();
const ringkasan = rekapTransaksiLunas(daftarTransaksi);
const durasiMs = (performance.now() - mulai).toFixed(2);

console.log('\nHasil Rekap Transaksi Lunas:', ringkasan);
console.log(`Waktu Eksekusi Pengolahan  : ${durasiMs} ms`);
console.log('Heap Setelah Olah Data     :', ambilUkuranRuangHeap());
```

## Contoh 2: Kerja Paralel `libuv` Worker Thread Pool Tanpa Memblokir Main Thread V8

```
const fs = require('fs/promises');
const crypto = require('crypto');
const { promisify } = require('util');

const pbkdf2Async = promisify(crypto.pbkdf2);
const mulai = Date.now();
const catatWaktu = (pesan) => console.log(`[+${Date.now() - mulai}ms] ${pesan}`);

async function jalankanDemo() {
  catatWaktu('Main Thread memulai pembacaan file & hashing password...');

  // fs.readFile dan crypto.pbkdf2 keduanya dikerjakan oleh Worker Thread Pool libuv
  const tugasFile = fs.readFile(__filename, 'utf8').then((isi) => {
    catatWaktu(`Baca file selesai di libuv (${isi.length} karakter)`);
    return isi.length;
  });

  const daftarPassword = ['rahasiaUser1', 'rahasiaUser2', 'rahasiaUser3'];
  const tugasHash = daftarPassword.map((pw, idx) =>
    pbkdf2Async(pw, 'garam_aplikasi', 250000, 32, 'sha256').then((hash) => {
      catatWaktu(`Hash password user-${idx + 1} selesai (${hash.toString('hex').slice(0, 12)}...)`);
    })
  );

  // Membuktikan Main Thread V8 tidak terblokir selama libuv bekerja di latar belakang
  const timerDetak = setInterval(() => {
    catatWaktu('Main Thread tetap responsif melayani tugas lain');
  }, 15);

  await Promise.all([tugasFile, ...tugasHash]);
  clearInterval(timerDetak);
  catatWaktu('Seluruh tugas asinkron di libuv selesai.');
}

```

## Contoh 3: Interaksi Tahapan Event Loop (`Poll`, `Check`, `Timers`) dengan `process.nextTick()` dan `Promise`

```
const fs = require('fs');

console.log('1. [Sync] Script utama mulai dijalankan di Call Stack');

// Membaca file memicu callback di fase POLL pada Event Loop
fs.readFile(__filename, () => {
  console.log('\n4. [Poll Phase] Callback fs.readFile mulai dieksekusi');

  setTimeout(() => {
    console.log('9. [Timers Phase] setTimeout 0ms jalan pada putaran berikutnya');
  }, 0);

  setImmediate(() => {
    console.log('7. [Check Phase] setImmediate jalan tepat setelah fase Poll');

    process.nextTick(() => {
      console.log('8. [NextTick Antar-Fase] jalan seusai Check sebelum lanjut ke Timers');
    });
  });

  Promise.resolve().then(() => {
    console.log('6. [Microtask - Promise] jalan setelah nextTick, sebelum pindah ke Check');
  });

  process.nextTick(() => {
    console.log('5. [NextTick] langsung jalan begitu callback Poll selesai');
  });
});

Promise.resolve().then(() => {
  console.log('3. [Microtask Awal] Promise.then dijalankan sebelum masuk Event Loop');
});

console.log('2. [Sync] Script utama selesai, Call Stack kosong');
```

## Contoh 4: Arsitektur Event-Driven dan Non-Blocking I/O pada Pembuatan REST API (`http`)

```
const http = require('http');

const dataProduk = [
  { id: 1, nama: 'SSD NVMe 1TB', kategori: 'penyimpanan', harga: 1150000, stok: 12 },
  { id: 2, nama: 'RAM DDR4 16GB', kategori: 'memori', harga: 620000, stok: 20 },
  { id: 3, nama: 'Flashdisk 64GB', kategori: 'penyimpanan', harga: 95000, stok: 45 },
];

function bacaBodyJson(req) {
  return new Promise((resolve, reject) => {
    let buffer = '';
    req.on('data', (potongan) => {
      buffer += potongan;
    });
    req.on('end', () => {
      try {
        resolve(buffer ? JSON.parse(buffer) : {});
      } catch (err) {
        reject(new Error('Format JSON tidak valid'));
      }
    });
    req.on('error', reject);
  });
}

function kirimJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  // Endpoint GET /api/produk (mendukung filter ?kategori=...)
  if (req.method === 'GET' && url.pathname === '/api/produk') {
    const filterKategori = url.searchParams.get('kategori');
    const hasil = filterKategori
      ? dataProduk.filter((p) => p.kategori === filterKategori)
      : dataProduk;

    const totalNilaiStok = hasil.reduce((total, p) => total + p.harga * p.stok, 0);
    return kirimJson(res, 200, { jumlah: hasil.length, totalNilaiStok, data: hasil });
  }

  // Endpoint POST /api/produk untuk menambah data baru
  if (req.method === 'POST' && url.pathname === '/api/produk') {
    try {
      const body = await bacaBodyJson(req);
      if (!body.nama || typeof body.harga !== 'number') {
        return kirimJson(res, 400, { pesan: 'Field nama dan harga (angka) wajib diisi' });
      }
      const produkBaru = {
        id: dataProduk.length + 1,
        nama: body.nama,
        kategori: body.kategori || 'umum',
        harga: body.harga,
        stok: body.stok ?? 1,
      };
      dataProduk.push(produkBaru);
      return kirimJson(res, 201, { pesan: 'Produk berhasil ditambahkan', data: produkBaru });
    } catch (err) {
      return kirimJson(res, 400, { pesan: err.message });
    }
  }

  kirimJson(res, 404, { pesan: 'Endpoint tidak ditemukan' });
});

// Menjalankan server lalu menguji endpoint POST dan GET secara langsung
server.listen(0, '127.0.0.1', async () => {
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;
  console.log(`Server REST API aktif di ${baseUrl}`);

  const resPost = await fetch(`${baseUrl}/api/produk`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nama: 'HDD Eksternal 2TB',
      kategori: 'penyimpanan',
      harga: 1050000,
      stok: 8,
    }),
  });
  console.log('\n[POST /api/produk] Status:', resPost.status);
  console.log(await resPost.json());

  const resGet = await fetch(`${baseUrl}/api/produk?kategori=penyimpanan`);
  console.log('\n[GET /api/produk?kategori=penyimpanan] Status:', resGet.status);
  console.log(await resGet.json());

  server.close();
});
```

## Contoh 5: Kerja Sama V8 dan C++ Bindings pada Koneksi Database SQLite (`node:sqlite`) dan Pengolahan Data

```javascript
const { DatabaseSync } = require('node:sqlite');

// Membuka koneksi database SQLite (bisa diganti path file seperti './toko.db')
const db = new DatabaseSync(':memory:');

db.exec(`
  CREATE TABLE pelanggan (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama TEXT NOT NULL,
    kota TEXT NOT NULL
  );

  CREATE TABLE pesanan (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pelanggan_id INTEGER NOT NULL,
    produk TEXT NOT NULL,
    jumlah INTEGER NOT NULL,
    harga_satuan INTEGER NOT NULL,
    FOREIGN KEY (pelanggan_id) REFERENCES pelanggan(id)
  );
`);

const tambahPelanggan = db.prepare('INSERT INTO pelanggan (nama, kota) VALUES (?, ?)');
tambahPelanggan.run('Raka Pratama', 'Bandung');
tambahPelanggan.run('Sinta Dewi', 'Surabaya');
tambahPelanggan.run('Dimas Aditya', 'Bandung');

const tambahPesanan = db.prepare(
  'INSERT INTO pesanan (pelanggan_id, produk, jumlah, harga_satuan) VALUES (?, ?, ?, ?)'
);
const daftarPesananAwal = [
  [1, 'Keyboard Mechanical', 1, 550000],
  [1, 'Mouse Wireless', 2, 175000],
  [2, 'Monitor 24 Inch', 1, 1850000],
  [3, 'USB Hub Type-C', 3, 120000],
];

for (const baris of daftarPesananAwal) {
  tambahPesanan.run(...baris);
}

// Query agregasi untuk menghitung total belanja masing-masing pelanggan
const laporanPelanggan = db.prepare(`
  SELECT
    p.nama,
    p.kota,
    COUNT(o.id) AS total_item_pesanan,
    SUM(o.jumlah * o.harga_satuan) AS total_belanja
  FROM pelanggan p
  JOIN pesanan o ON o.pelanggan_id = p.id
  GROUP BY p.id
  ORDER BY total_belanja DESC
`).all();

// Mengolah hasil query database di JavaScript untuk penentuan status member
const laporanTerolah = laporanPelanggan.map((baris) => ({
  pelanggan: baris.nama,
  kota: baris.kota,
  jumlahTransaksi: baris.total_item_pesanan,
  totalBelanjaRp: 'Rp' + baris.total_belanja.toLocaleString('id-ID'),
  kategoriMember: baris.total_belanja >= 1000000 ? 'Prioritas' : 'Reguler',
}));

console.log('=== Rekap Belanja Pelanggan dari Database SQLite ===');
console.table(laporanTerolah);

db.close();
```

## Security and Privacy

Aplikasi ini melindungi data pengguna melalui beberapa cara. Server menyimpan kata sandi dalam bentuk hash memakai bcrypt, dan pengguna mengakses API dengan JSON Web Token (JWT). Pengembang menyimpan kunci API serta kredensial basis data di file .env yang tidak masuk ke Git. Aplikasi memakai Helmet untuk memasang header keamanan dan express-rate-limit untuk membatasi jumlah permintaan dari tiap alamat IP. Server juga memeriksa data masukan sebelum memprosesnya, sedangkan pengembang memeriksa celah keamanan pada dependensi dengan npm audit. Aplikasi ini hanya mengumpulkan [jenis data] untuk [tujuan]

## Technical Summary

Aplikasi ini berjalan pada Node.js versi [versi] dengan framework Express dan basis data [nama basis data]. Aplikasi menggunakan arsitektur REST API dengan format data JSON serta npm sebagai manajer paket. Untuk memasang dependensi, pengguna menjalankan perintah npm install. Setelah itu, pengguna menjalankan aplikasi dengan perintah npm start

## Spesification
tidak ada spesifikasi khusus 

## Compability

kemampuan aplikasi beserta pustaka yang Anda gunakan untuk berjalan dengan benar pada versi Node.js, sistem operasi, dan format modul tertentu, sehingga Anda perlu memperhatikan ketiga hal tersebut sejak awal pengembangan agar pengguna tidak menemui galat saat memasang atau menjalankan aplikasi. Aplikasi ini mendukung Node.js versi 22 atau yang lebih baru, dan pengguna dapat memeriksa versi yang terpasang di komputernya dengan perintah node -v sebelum memasang dependensi melalui npm install. Pengguna juga dapat menjalankan aplikasi ini pada Windows, macOS, maupun Linux, asalkan pengembang menyusun path file dengan modul path supaya perbedaan penulisan path antarsistem operasi tidak menimbulkan masalah. Dari sisi format modul, Node.js mendukung CommonJS yang memakai require serta ES Modules yang memakai import, dan pengembang dapat menentukan format proyek melalui kolom "type" pada file package.json. Selain itu, pengembang perlu memeriksa persyaratan versi dari setiap pustaka npm, terutama pustaka dengan modul native seperti bcrypt, karena pengguna kadang harus memasang ulang pustaka tersebut setelah mengganti versi Node.js.

## Reference
1.  [The V8 JavaScript Engine (Node.js Docs)](https://nodejs.org/en/learn/getting-started/the-v8-javascript-engine)
2. [The Node.js Event Loop, Timers, and process.nextTick() (Node.js Docs)](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)
3. [Don't Block the Event Loop (Node.js Docs)](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)
4. [Node.js Tutorial (W3Schools)](https://www.w3schools.com/nodejs/)
