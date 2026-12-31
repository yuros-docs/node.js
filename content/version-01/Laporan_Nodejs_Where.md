---
date: 2026-12-24T09:00:00+07:00
title: Nodejs Where
group: Nodejs
sorts: 53
terms: Framework 
owner: Muhammad Taqy Asyam 
description: Dokumentasi Nodejs bagian Where . Berisi fitur-fitur/properti yang dimiliki serta penjelasan dan juga contoh.
---

## General
- Pilih dengan Filter :
Saat memilih data dari sebuah tabel, Anda dapat memfilter pilihan tersebut dengan menggunakan pernyataan "WHERE":
- Karakter Wildcard :
Anda juga dapat memilih catatan yang diawali, berisi, atau diakhiri dengan huruf atau frasa tertentu.
Gunakan karakter pengganti '%' untuk mewakili nol, satu, atau beberapa karakter:
- Mengescape Nilai Kueri
Saat nilai kueri berupa variabel yang diberikan oleh pengguna, Anda harus melakukan escaping pada nilai tersebut.
Hal ini bertujuan untuk mencegah injeksi SQL, yang merupakan teknik peretasan web umum untuk menghancurkan atau menyalahgunakan basis data Anda.

## Attribute
- ? : Dapat berfungsi sebagai placeholder untuk nilai yang ingin dihindari/escape.
- % : Dapat berfungsi untuk mewakili nol, satu, atau beberapa karakter:

## Example

###  Code Snipet 1
``` 
let mysql = require('mysql');
let con = mysql.createConnection({
  host: "localhost",
  user: "yourusername",
  password: "yourpassword",
  database: "mydb"
});

con.connect(function(err) {
  if (err) throw err;
  con.query("SELECT * FROM customers WHERE address LIKE 'S%'", function (err, result) {
    if (err) throw err;
    console.log(result);
  });
});
```
###  Code Snipet 2
``` 
let mysql = require('mysql');
let con = mysql.createConnection({
  host: "localhost",
  user: "yourusername",
  password: "yourpassword",
  database: "mydb"
});

con.connect(function(err) {
  if (err) throw err;
  con.query("SELECT * FROM customers WHERE address = 'Park Lane 38'", function (err, result) {
    if (err) throw err;
    console.log(result);
  });
});
```

###  Code Snipet 3
```
let adr = 'Mountain 21';
let sql = 'SELECT * FROM customers WHERE address = ' + mysql.escape(adr);
con.query(sql, function (err, result) {
  if (err) throw err;
  console.log(result);
}); 
```
###  Code Snipet 4
```
let adr = 'Mountain 21';
let sql = 'SELECT * FROM customers WHERE address = ?';
con.query(sql, [adr], function (err, result) {
  if (err) throw err;
  console.log(result);
});
```
###  Code Snipet 5
```
let name = 'Amy';
let adr = 'Mountain 21';
let sql = 'SELECT * FROM customers WHERE name = ? OR address = ?';
con.query(sql, [name, adr], function (err, result) {
  if (err) throw err;
  console.log(result);
});
```
## Security and Privacy 
Paksa Tipe Data Primitif : Selalu pastikan parameter WHERE bertipe string atau number untuk meminimalisir disalahgunakan.
Terapkan Least Privilege : Batasi hak yang dipunya hanya sebatas SELECT, INSERT, UPDATE, DELETE pada tabel terkait, tanpa hak FILE, DROP, atau GRANT. Tujuannya untuk meminimalisir penyalahgunaan.

## Technical Summary
-

## Spesifications
- Modul nodesqlite

## Compability
| Versi | Dukungan | Keterangan|
| ----------- | ----------- | ----------- |
| MySQLServer| Didukung  | WHERE id = ? didukung MySQLServer

## Reference
- W3Schools. (2026) Node.js MySQL Where. https://www.w3schools.com/nodejs/nodejs_mysql_where.asp
- TutorialsPoint. (2026) Node.js MySQL WHERE. https://www.tutorialspoint.com/nodejs/nodejs-mysql-where.htm
- Invicti. (2026) Lembar Panduan Pencegahan Injeksi SQL. https://share.google/czPJxtKDx9pLW4Xeh
  
