---
date: 2026-12-24T09:00:00+07:00
title: "Node.js MySQL Drop Table"
group: "Node.js"
sorts: 55
terms: "programing"
owner: Muhamad Zulfi Alfa Rhizzi
description: "Penjelasan umum, contoh penerapan, keamanan, dan kompatibilitas Node.js MySQL Drop Table"
---

## General
Di Node.js pakai paket mysql, perintah DROP TABLE dipakai buat ngehapus tabel beserta seluruh isinya dari database. Biar tidak error kalau tabelnya udah tidak ada, kita bisa tambahin IF EXISTS di kuerinya.

Pertama, `mysql.createConnection(...)` dipakai buat nyiapin sambungan ke server MySQL/MariaDB, terus `con.connect(...)` buka koneksi itu sebelum kita jalanin kueri. Di dalamnya, ada `DROP TABLE nama_tabel` bakal ngehapus tabel secara langsung dan kalau tabelnya tidak ada, bisa bikin error. jadi biar lebih aman, kita bisa pakai `DROP TABLE IF EXISTS nama_tabel` biar cuma dihapus kalau tabelnya emang ada dan kalau ternyata tidak ada biasanya `result.warningCount` bernilai 1. Kalau udah jangan lupa panggil `con.end()` buat nutup koneksi setelah urusan beres.

## Attribute
| Komponen | Jenis | Peran dalam dokumentasi | Keterangan |
|---|----|-----|------|
| `DROP TABLE` | `DROP TABLE nama_tabel` | Menghapus tabel permanen dari database | Struktur dan isi tabel ikut hilang |
| `IF EXISTS` | `DROP TABLE IF EXISTS ...` | Mencegah error saat tabel tidak ditemukan | Cek `result.warningCount` buat tahu ada atau tidaknya |
| `con.query()` | `con.query(sql, cb)` | Mengirim perintah SQL ke MySQL | Selalu cek parameter err di callback |
| `con.end()` | `con.end()` | Menutup koneksi database | Taruh setelah kueri atau antrean kueri selesai |

## Example
### Code snippet 1
```
const mysql = require('mysql');

const con = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'latihan_db'
});

con.connect(function (err) {
  if (err) throw err;
  const sql = 'DROP TABLE log_sementara';
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log('Tabel log_sementara berhasil dihapus.');
    con.end();
  });
});
```
Disini kita hapus tabel secara langsung terus kita tutup koneksi pakai con.end() agar skripnya tidak error
### Code snippet 2
```
const mysql = require('mysql');

const con = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'latihan_db'
});

con.connect(function (err) {
  if (err) throw err;
  const sql = 'DROP TABLE IF EXISTS draft_pesanan';
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log('Warning count:', result.warningCount);
    con.end();
  });
});
```
Contoh 2 ini kita hapus tabel dengan aman pakai IF EXISTS. Ini cocok buat latihan berulang, jadi kalau tabelnya udah kehapus sebelumnya, tidak ada error dan cuma naikkin warningCount jadi 1
### Code snippet 3
```
const mysql = require('mysql');

const con = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'latihan_db'
});

con.connect(function (err) {
  if (err) throw err;
  const sql = 'DROP TABLE IF EXISTS arsip_lama';
  con.query(sql, function (err, result) {
    if (err) throw err;
    if (result.warningCount === 0) {
      console.log('Tabel arsip_lama ada dan sudah dihapus.');
    } else {
      console.log('Tabel arsip_lama memang tidak ada.');
    }
    con.end();
  });
});
```
Contoh 3 ini kita mau cek warningCount buat pesan status yang emang udah jelas. Jadi kitamangfaatin nilai result.warningCount biar output di terminal lebih mudah kita baca daripada sekedar cetak objek mentah.
### Code snippet 4
```
const mysql = require('mysql');

const con = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'latihan_db'
});

con.connect(function (err) {
  if (err) throw err;
  const sql = 'DROP TABLE IF EXISTS temp_a, temp_b';
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log('Tabel sementara dibersihkan:', result.serverStatus);
    con.end();
  });
});
```
Contoh 4 ini menghapus beberapa tabel sekaligus. Jadi disini kita hapus lebih dari satu tabel dalam satu perintah SQL biar tidak perlu menulis con.query() berulang-ulang.
### Code snippet 5
```
const mysql = require('mysql');

const con = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'latihan_db'
});

const daftarTabel = ['cache_menu', 'cache_stok'];

con.connect(function (err) {
  if (err) throw err;

  let index = 0;
  function hapusBerikutnya() {
    if (index >= daftarTabel.length) {
      con.end();
      return;
    }
    const namaTabel = daftarTabel[index];
    const sql = `DROP TABLE IF EXISTS ${namaTabel}`;
    con.query(sql, function (err) {
      if (err) throw err;
      console.log(`Selesai cek/hapus: ${namaTabel}`);
      index++;
      hapusBerikutnya();
    });
  }

  hapusBerikutnya();
});
```
Contoh 5 ini kita hapus tabel dari daftar nama yang berurutan. Cara hapus beberapa tabel satu per satu secara berurutan kita pakai callback terus habis itu kita tutup koneksinya setelah daftarnya habis.

## Security and Privacy
- Jangan tempel input nama tabel dari user langsung ke string SQL karena gampang bikin tabel penting kehapus atau kena serangan.
- Batasi akun database di koneksi Node.js kalau aplikasi cuma butuh baca/tulis data dan jangan kasih izin DROP.
- Jangan taruh password asli database di kode yang diupload ke repositori publik.

## Technical Summary
DROP TABLE bekerja di level DDL (mengubah struktur database), bukan cuma menghapus baris data seperti DELETE atau mengosongkan isi seperti TRUNCATE TABLE. Pada driver mysql di Node.js, eksekusinya asinkronus lewat callback, jadi nutup koneksi (con.end()) harus diletakkan di dalam callback terakhir atau setelah antrean selesai.

## Spesifications
- Sintaks: DROP TABLE [IF EXISTS] nama_tabel.
- Beberapa tabel bisa dihapus sekaligus dengan pemisah koma.
- Akun database harus punya izin DROP.
- Termasuk perintah DDL, jadi tidak bisa dibatalkan pakai ROLLBACK.

## Compability
| Sistem/Database | Status | Catatan singkat |
|--- |--- |--- |
| Node.js + MySQL | Tersedia | Mendukung DROP TABLE, IF EXISTS, dan warningCount |
| Node.js + MariaDB | Tersedia | Sintaks dasar dan IF EXISTS berjalan sama |
| Paket mysql yang lama | Terbatas | Masih jalan buat latihan lokal aja, tapi proyek baru seringnya pakai mysql2 |

## Reference
- ref 1: W3Schools. (n.d.). Node.js MySQL drop table. W3Schools Online Web Tutorials. https://www.w3schools.com/nodejs/nodejs_mysql_drop_table.asp
