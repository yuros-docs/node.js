---
date: 2026-12-24T09:00:00+07:00
title: "Node.js MySQL Join"
group: "Node.js"
sorts: 58
terms: "programing"
owner: Muhamad Zulfi Alfa Rhizzi
description: "Penjelasan umum, contoh penerapan, keamanan, dan kompatibilitas Node.js MySQL Join"
---

## General
Di Node.js pakai paket mysql, perintah JOIN dipakai buat nyambungin baris dari dua tabel atau lebih lewat kolom yang saling cocok, misalnya `users.favorite_product = products.id`. Kalau cuma pakai JOIN atau INNER JOIN, baris yang tidak punya pasangan bakal kelewat, jadi kalau mau tetap nampilin data dari tabel kiri pakai LEFT JOIN, dan kalau dari tabel kanan pakai RIGHT JOIN.

## Attribute
| Komponen | Jenis | Peran dalam dokumentasi | Keterangan |
|---|----|-----|------|
| JOIN/INNER JOIN | `... JOIN products ON ...` | Mengambil data yang cocok di kedua tabel | Baris tanpa pasangan tidak ikut tampil |
| LEFT JOIN | `... LEFT JOIN products ON ...` | Mempertahankan semua baris tabel kiri | yang tidak cocok diisi null di sisi kanan |
| RIGHT JOIN | `... RIGHT JOIN products ON ...` | Mempertahankan semua baris tabel kanan | Yang tidak cocok diisi null di sisi kiri |
| ON | `ON users.favorite_product = products.id` | Menentukan kunci penghubung antartabel | Biasanya menyambungkan foreign key ke primary key |
| AS | `users.name AS user` | Ngasih alias kolom atau tabel | Bikin kueri dan hasil JSON lebih rapi |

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
  const sql =
    'SELECT users.name AS user, products.name AS favorite ' +
    'FROM users JOIN products ON users.favorite_product = products.id';
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log(result);
    con.end();
  });
});
```
Di contoh 1, JOIN (inner join) menggabungkan users dan products cuma buat baris yang cocok di keduanya, terus menutup koneksi dengan con.end().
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
  const sql =
    'SELECT users.name AS user, products.name AS favorite ' +
    'FROM users LEFT JOIN products ON users.favorite_product = products.id';
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log(result);
    con.end();
  });
});
```
Di contoh 2, LEFT JOIN mempertahankan semua data dari tabel users termasuk yang favorite_productnya kosong, jadi kolom favorite bernilai null.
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
  const sql =
    'SELECT users.name AS user, products.name AS favorite ' +
    'FROM users RIGHT JOIN products ON users.favorite_product = products.id';
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log(result);
    con.end();
  });
});
```
Di contoh 3, RIGHT JOIN mertahanin semua data dari tabel products, biar produk yang belum ada peminatnya tetap muncul dengan user: null.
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
  const sql =
    'SELECT users.name AS user ' +
    'FROM users LEFT JOIN products ON users.favorite_product = products.id ' +
    'WHERE products.id IS NULL';
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log(result);
    con.end();
  });
});
```
Di contoh 4, hasil LEFT JOIN digabung WHERE dan IS NULL buat menyaring khusus user yang belum memilih produk favorit.
### Code snippet 5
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
  const sql =
    'SELECT u.name AS user, p.name AS favorite ' +
    'FROM users AS u ' +
    'INNER JOIN products AS p ON u.favorite_product = p.id ' +
    'ORDER BY u.name ASC';
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log(result);
    con.end();
  });
});
```
JOIN memakai alias tabel u dan p biar query lebih ringkas dibaca, lalu hasilnya diurutkan berdasarkan nama user lewat ORDER BY

## Security and Privacy
- Jangan gabung input dari pengguna langsung ke teks JOIN atau ORDER BY tanpa penyaringan biar tidak kena SQL injection.
- Ambil bagian kolom yang emang dibutuhin (jangan asal SELECT *) supaya data sensitif tidak ikut kebawa ke hasil kueri.
- Pisahkan data login database dari file .js biar tidak ikut keupload dan jangan lupa matiin koneksinya kalau udah selesai.

## Technical Summary
Operasi JOIN nyocokkin tuple antartabel berdasarkan predikat pada ON, dengan outer join (LEFT/RIGHT)  terus ngisi kolom sisi yang tidak berpasangan dengan NULL. Di driver mysql Node.js, kueri dirunning secara asinkronus lewat callback, jadi con.end() dipanggil di dalam callback hasil.

## Spesifications
- Jenis join yang dibahas: INNER JOIN, LEFT JOIN, dan RIGHT JOIN.
- Kondisi penghubung antartabel ditulis di klausa ON.
- Kueri dijalankan lewat con.query() dengan callback (err, result).
- result berbentuk array berisi objek per baris.

## Compability
| Sistem/Database | Status | Catatan singkat |
|--- |--- |--- |
| Node.js + MySQL | Tersedia | Mendukung penuh JOIN, LEFT JOIN, dan RIGHT JOIN |
| Node.js + MariaDB | Tersedia | Sintaks join dan alias berjalan sama |
| Paket mysql yang lama | Terbatas | Aman buat latihan lokal dan proyek baru seringnya pakai mysql2 |

## Reference
- ref 1: W3Schools. (n.d.). Node.js MySQL join. W3Schools Online Web Tutorials. https://www.w3schools.com/nodejs/nodejs_mysql_join.asp
