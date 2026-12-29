---
date: 2026-12-29
title: NodeJS OrderBy 
group: NodeJS
sorts: 54
terms: Programing
owner: Muhammad Taqy Asyam 
description: Dokumentasi NodeJS bagian OrderBy . Berisi fitur-fitur/properti yang dimiliki   serta penjelasan dan juga contoh.
---
## General
- Urutkan Hasil
Gunakan pernyataan ORDER BY untuk mengurutkan hasilnya dalam urutan naik atau turun.
Kata kunci ORDER BY secara default mengurutkan hasil secara menaik. Untuk mengurutkan hasil secara menurun, gunakan kata kunci DESC.

- Urutkan berdasarkan Desimal:
Gunakan kata kunci DESC untuk mengurutkan hasil dalam urutan menurun.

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
  con.query("SELECT * FROM customers ORDER BY name", function (err, result) {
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
  con.query("SELECT * FROM customers ORDER BY name DESC", function (err, result) {
    if (err) throw err;
    console.log(result);
  });
});

###  code snipet 3
SELECT select_list FROM table_name 
ORDER BY column1 [ASC|DESC], column2 [ASC|DESC], ...;

###  code snipet 4
var mysql = require('mysql');
var con = mysql.createConnection({
   host: "localhost",
   user: "root",
   password: "mypassword",
   database: "world"
});

var qry =`select * from city where name like 'D%' and countrycode='IND' order by district, population;`;
con.connect(function (err) {
   if (err) throw err;
   console.log("Connected!");
  
   con.query(qry, function (err, results) {
      if (err) throw err;
      console.log(results);
   });

   con.end();
});
###  code snipet 5
var mysql = require('mysql');
var con = mysql.createConnection({
   host: "localhost",
   user: "root",
   password: "mypassword",
   database: "mydb"
});

var qry =`SELECT * FROM employee ORDER BY salary;`;
con.connect(function (err) {
   if (err) throw err;
   console.log("Connected!");
   con.query(qry, function (err, results) {
      if (err) throw err;
      console.log(results);
   });

   con.end();
});

## Technical Summary
• Arah urutan: ASC (kecil ke besar / A–Z, default) atau DESC (besar ke kecil / Z–A).
• Multi-kolom (tie-breaker): Pisahkan dengan koma, misal ORDER BY kategori ASC, nama_produk ASC.
• Posisi klausa: Ditulis setelah WHERE, GROUP BY, dan HAVING, serta sebelum LIMIT.

## Spesifications
• Arah urutan: ASC (kecil ke besar / A–Z, default) atau DESC (besar ke kecil / Z–A).
• Multi-kolom (tie-breaker): Pisahkan dengan koma, misal ORDER BY kategori ASC, nama_produk ASC.
• Posisi klausa: Ditulis setelah WHERE, GROUP BY, dan HAVING, serta sebelum LIMIT.

## Compability
Contain of compability of subject to another technology, using table for this kind of informtion.
Tidak ditemukan kompatibilitas 
## Reference to
list of reference for documentation compilation, Use APA Style of citation
- W3Schools Node.js MySQL Order By : https://www.w3schools.com/nodejs/nodejs_mysql_orderby.asp
- Tutorialspoint Node.js MySQL Order By : https://www.tutorialspoint.com/nodejs/nodejs-mysql-order-by.htm
