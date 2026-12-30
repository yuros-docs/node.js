---
date: 2026-12-24T09:00:00+07:00
title: "Node.js MySQL Update"
group: "Node.js"
sorts: 56
terms: "programing"
owner: Muhamad Zulfi Alfa Rhizzi
description: "Penjelasan umum, contoh penerapan, keamanan, dan kompatibilitas Node.js MySQL Update"
---

## General
Di Node.js pakai library mysql, perintah UPDATE dipakainya buat ngubah data yang udah ada di tabel. Bagian WHERE penting sekali buat nentuin baris mana yang mau diubah, jadi kalau lupa nulis WHERE, semua baris di tabel bisa ikut berubah. Setelah kueri jalan, MySQL ngirim objek result yang isinya info kayak affectedRows atau baris yang kena/cocok dan changedRows yaitu baris yang isinya beneran ke ganti.

## Attribute
| Komponen | Jenis | Peran dalam dokumentasi | Keterangan |
|---|----|-----|------|
| `UPDATE` | `UPDATE nama_tabel` | Menentukan tabel yang datanya mau diubah | Selalu cek ulang sebelum dirunning |
| `SET` | `SET kolom = nilai` | Mengisi nilai baru ke kolom | Bisa lebih dari satu kolom, pisahkan pakai koma |
| `WHERE` | `WHERE id = 2` | Membatasi baris mana yang diperbarui | Lupa WHERE bikin seluruh tabel ikut berubah |
| `affectedRows` | `result.affectedRows` | Melihat jumlah baris yang kena/cocok | Bisa lebih besar dari changedRows |
| `changedRows` | `result.changedRows` | Melihat baris yang isinya beneran ganti | Tetap 0 kalau nilainya sama persis |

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
  const sql = "UPDATE customers SET address = 'Canyon 123' WHERE address = 'Valley 345'";
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log(result.affectedRows + ' record(s) updated');
    con.end();
  });
});
```
Contoh 1 ngubah alamat lama jadi alamat baru tapi cuma pada baris yang cocok, terus tutup koneksi dengan con.end()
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
  const sql = "UPDATE menu SET harga = 18000, status = 'tersedia' WHERE nama = 'Kopi Kenangan'";
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log('Baris berubah:', result.changedRows);
    con.end();
  });
});
```
Contoh 2 ini kita mau update beberapa kolom sekaligus. Dimana kalau memperbarui lebih dari satu kolom dalam satu perintah UPDATE dengan memisahkannya pakai koma, teru kita cek changedRows.
### Code snippet 3
```
const mysql = require('mysql');

const con = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'latihan_db'
});

const alamatBaru = 'Jl. Jago';
const idTarget = 2;

con.connect(function (err) {
  if (err) throw err;
  const sql = 'UPDATE customers SET address = ? WHERE id = ?';
  con.query(sql, [alamatBaru, idTarget], function (err, result) {
    if (err) throw err;
    console.log('Affected rows:', result.affectedRows);
    con.end();
  });
});
```
Contoh 3 ini cara update aman pakai parameterized query (?). Nilai yang dikasih ke query disimpan lewat array [alamatBaru, idTarget] biar tanda kutip di teks tidak bikin query jadi berantakan atau rawan SQL injection.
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
  const sql = "UPDATE customers SET address = 'Canyon 123' WHERE address = 'Canyon 123'";
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log('Matched/Affected:', result.affectedRows);
    console.log('Actually changed:', result.changedRows);
    con.end();
  });
});
```
Contoh 4 mau ngebandingin affectedRows dan changedRows. maksdunya kita ngebedain antara baris yang ketemu oleh WHERE (affectedRows) dan baris yang isinya benar-benar berganti (changedRows).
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
  const sql = 'UPDATE menu SET harga = harga * 1.1 WHERE kategori = ?';
  con.query(sql, ['Minuman'], function (err, result) {
    if (err) throw err;
    console.log(result.affectedRows + ' item Minuman diperbarui.');
    con.end();
  });
});
```
Contoh 5 ini update harga massal (naik 10%). Kita hitung nilai baru langsung dari nilai lama di kolom harga, tetap dibatasi dengan WHERE biar kategori lain tidak ikut berubah.

## Security and Privacy
- Jangan tulis username atau password database langsung di file kode, dan selalu matikan sambungan pakai con.end() setelah selesai.
- Pakai tanda ? buat nilai yang datang dari luar biar tidak kena SQL injection.
- Selalu pasang WHERE yang jelas sebelum update massal biar data penting tidak ketimpa semua.

## Technical Summary
SQL nyaring baris yang cocok dulu, baru ngubah nilainya, kalau di Node.js kueri jalan lewat callback jadi con.end() ditaruh setelah hasil kueri beres.

## Spesifications
- Sintaks: UPDATE nama_tabel SET kolom = nilai WHERE kondisi.
- Nilai bisa dikirim lewat placeholder ?.
- Kueri dijalankan lewat con.query() dengan callback (err, result).
- Informasi hasil: affectedRows dan changedRows.

## Compability
| Sistem/Database | Status | Catatan singkat |
|--- |--- |--- |
| Node.js + MySQL | Tersedia | Mendukung UPDATE, result.affectedRows, dan changedRows |
| Node.js + MariaDB | Tersedia | Sintaks UPDATE dan tanda ? berjalan sama |
| Paket mysql yang lama | Terbatas | Aman buat latihan lokal dan proyek baru seringnya pakai mysql2 |

## Reference
- ref 1: W3Schools. (n.d.). Node.js MySQL update. W3Schools Online Web Tutorials. https://www.w3schools.com/nodejs/nodejs_mysql_update.asp
