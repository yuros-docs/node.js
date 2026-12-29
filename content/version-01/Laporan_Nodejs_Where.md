---
date: 2026-12-24T09:00:00+07:00
title: Nodejs Where
group: Nodejs
sorts: 53
terms: Programing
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
Contain attribute of documentation
## Example

Conain of example of code

###  code snipet 1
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

###  code snipet 2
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

###  code snipet 3
let adr = 'Mountain 21';
let sql = 'SELECT * FROM customers WHERE address = ' + mysql.escape(adr);
con.query(sql, function (err, result) {
  if (err) throw err;
  console.log(result);
});

###  code snipet 4
let adr = 'Mountain 21';
let sql = 'SELECT * FROM customers WHERE address = ?';
con.query(sql, [adr], function (err, result) {
  if (err) throw err;
  console.log(result);
});

###  code snipet 5
let name = 'Amy';
let adr = 'Mountain 21';
let sql = 'SELECT * FROM customers WHERE name = ? OR address = ?';
con.query(sql, [name, adr], function (err, result) {
  if (err) throw err;
  console.log(result);
});

## Technical Summary
Contain of information about tecnical things

## Spesifications
Contain of information about technology spesification

## Compability
Contain of compability of subject to another technology, using table for this kind of informtion.
Tidak ditemukan kompatibilitas 
## Reference
list of reference for documentation compilation, Use APA Style of citation
- W3Schools Node.js MySQL Where : https://www.w3schools.com/nodejs/nodejs_mysql_where.asp
- TutorialsPoint Node.js MySQL WHERE : https://www.tutorialspoint.com/nodejs/nodejs-mysql-where.htm
  
