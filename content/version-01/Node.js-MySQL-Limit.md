---
date: 2026-12-24T09:00:00+07:00
title: "Node.js MySQL Limit"
group: "Node.js"
sorts: 57
terms: "programing"
owner: Muhamad Zulfi Alfa Rhizzi
description: "Penjelasan umum, contoh penerapan, keamanan, dan kompatibilitas Node.js MySQL Limit"
---

## General
Di Node.js pakai paket mysql, LIMIT dipakai buat membatasi jumlah baris yang dikembalikan kueri, misalnya cuma ambil 5 data pertama. Kalau mau mulai dari posisi tertentu, kita bisa pakai OFFSET dan kalau `OFFSET 2` berarti mulai dari urutan ketiga melewati 2 baris pertama. Ada juga cara tulis singkat pakai koma seperti LIMIT 2, 5, yang urutannya dibalik dari LIMIT 5 OFFSET 2.

## Attribute
| Komponen | Jenis | Peran dalam dokumentasi | Keterangan |
|---|----|-----|------|
| LIMIT | LIMIT 5 | Membatasi jumlah baris hasil | Cocok buat potong data atau pagination |
| OFFSET | LIMIT 5 OFFSET 2 | Menentukan mulai dari posisi keberapa | OFFSET 2 melewati 2 baris pertama |
| Sintaks koma | LIMIT 2, 5 | Bentuk singkat LIMIT + OFFSET | Urutannya dibalik jadi mulai dulu, baru jumlah |
| Placeholder ? | LIMIT ? OFFSET ? | Menitipkan nilai batas dan offset | Lebih rapi saat nilai berasal dari variabel |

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
  const sql = 'SELECT * FROM customers LIMIT 5';
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log(result);
    con.end();
  });
});
```
Contoh 1 ini ambil 5 baris pertama & tutup koneksi. Caranya jadi kita ngambil 5 data awal dari tabel customers terus pakai koneksi con.end() biar proses Node.js tidak error.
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
  const sql = 'SELECT * FROM customers LIMIT 5 OFFSET 2';
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log(result);
    con.end();
  });
});
```
Contoh 2 ini kita pakai LIMIT dan OFFSET buat ngelompatin baris awal. jadi ngelompatin 2 data pertama lalu ngambil 5 data setelahnya, jadi cocok buat latihan batas awal pengambilan data.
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
  const sql = 'SELECT * FROM menu LIMIT 3, 4';
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log(result);
    con.end();
  });
});
```
Contoh 3 ini sintaks singkat LIMIT 3, 4 pada tabel menu. Disini kita nampilin 4 baris dari tabel menu setelah melewati 3 baris pertama, terus nutup koneksi dengan con.end()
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
  const sql = 'SELECT id, nama, harga FROM menu ORDER BY harga DESC LIMIT 3';
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log(result);
    con.end();
  });
});
```
Contoh 4 ini LIMIT dicampur sama ORDER BY. Jadi ngurutin isi tabel menu dari harga tertinggi dulu, baru dipotong pakai LIMIT 3 biar kita cuma dapat 3 item teratas aja
### Code snippet 5
```
const mysql = require('mysql');

const con = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'latihan_db'
});

const jumlahAmbil = 5;
const lewati = 2;

con.connect(function (err) {
  if (err) throw err;
  const sql = 'SELECT * FROM customers LIMIT ? OFFSET ?';
  con.query(sql, [jumlahAmbil, lewati], function (err, result) {
    if (err) throw err;
    console.log(result);
    con.end();
  });
});
```
Di contoh 5 ini LIMIT & OFFSET aman pakai parameterized query. Nilai batas dan offset dititipkan lewat array [jumlahAmbil, lewati] jadi lebih rapih kalau dipakai buat latihan halaman (pagination).

## Security and Privacy
- Jangan tulis username atau password database langsung di file kode, lalu matikan koneksi pakai con.end() kalau sudah selesai.
- Pastiin angka LIMIT dan OFFSET dari input pengguna divalidasi dulu dan harus bilangan bulat positif biar tidak bikin kueri aneh atau error.
- Hindari membiarkan query tanpa batas di tabel besar karena bisa menghabiskan memori.

## Technical Summary
SQL nyaring dan ngurutin data dulu, baru dipotong pakai LIMIT dan OFFSET di Node.js, terus con.end() wajib ditaruh di dalam hasil kueri biar sambungannya tidak kepotong sebelum selesai.

## Spesifications
- Sintaks: LIMIT jumlah, LIMIT jumlah OFFSET mulai, atau LIMIT mulai, jumlah.
- OFFSET dihitung dari 0.
- Nilai batas bisa dikirim lewat placeholder ?.
- result berbentuk array berisi objek per baris.

## Compability
| Sistem/Database | Status | Catatan singkat |
|--- |--- |--- |
| Node.js + MySQL | Tersedia | Mendukung LIMIT, OFFSET, dan sintaks koma LIMIT offset, count |
| Node.js + MariaDB | Tersedia | Sintaks LIMIT dan OFFSET berjalan sama |
| Paket mysql yang lama | Terbatas | Aman buat latihan lokal dan proyek baru sering pakainya mysql2 |

## Reference
- ref 1: W3Schools. (n.d.). Node.js MySQL limit. W3Schools Online Web Tutorials. https://www.w3schools.com/nodejs/nodejs_mysql_limit.asp
