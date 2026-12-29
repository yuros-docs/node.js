---
date: 2026-12-29
title: Nodejs MySQL Select From
group: Nodejs
sorts: 52
terms: Programing
owner: Muhammad Taqy Asyam 
description: Dokumentasi Nodejs bagian MySQL Select From. Berisi fitur-fitur/properti yang dimilikinya beserta penjelasan dan juga contoh.
---

## General
- Memilih dari Tabel
Untuk memilih data dari sebuah tabel di MySQL, gunakan pernyataan "SELECT".

- Memilih Kolom
Untuk memilih hanya beberapa kolom dalam sebuah tabel, gunakan pernyataan "SELECT" diikuti dengan nama kolom.

- Objek Hasil
Seperti yang Anda lihat dari hasil contoh di atas, objek hasilnya adalah sebuah array yang berisi setiap baris sebagai sebuah objek. Untuk mengembalikan misalnya alamat dari record ketiga, cukup merujuk pada properti alamat dari objek array ketiga.

- Objek Fields:
Parameter ketiga dari fungsi callback adalah sebuah array yang berisi informasi tentang setiap field dalam hasilnya.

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
  con.query("SELECT * FROM customers", function (err, result, fields) {
    if (err) throw err;
    console.log(result);
  });
});
let mysql = require('mysql');

let con = mysql.createConnection({
  host: "localhost",
  user: "yourusername",
  password: "yourpassword",
  database: "mydb"
});

con.connect(function(err) {
  if (err) throw err;
  con.query("SELECT name, address FROM customers", function (err, result, fields) {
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
  con.query("SELECT name, address FROM customers", function (err, result, fields) {
    if (err) throw err;
    console.log(result);
  });
});

###  code snipet 3
let mysql = require('mysql');

let con = mysql.createConnection({
  host: "localhost",
  user: "yourusername",
  password: "yourpassword",
  database: "mydb"
});

con.connect(function(err) {
  if (err) throw err;
  con.query("SELECT name, address FROM customers", function (err, result, fields) {
    if (err) throw err;
    console.log(fields);
  });
});

###  code snipet 4
SELECT field1, field2, ... 
FROM table_name;

###  code snipet 5
var mysql = require('mysql');
var con = mysql.createConnection({
   host: "localhost",
   user: "root",
   password: "mypassword",
   database: "mydb"
});

var qry =`SELECT name,salary FROM employee;`;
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
Contain of information about tecnical things
## Spesifications
Contain of information about technology spesification

## Compability
Contain of compability of subject to another technology, using table for this kind of informtion.
Tidak ditemukan kompatibilitas 
## Reference
list of reference for documentation compilation, Use APA Style of citation
- W3Schools Node.js MySQL Select : https://www.w3schools.com/nodejs/nodejs_mysql_select.asp
- TutorialsPoint Node.js MySQL SELECT FROM : https://www.tutorialspoint.com/nodejs/nodejs-mysql-select-from.htm
