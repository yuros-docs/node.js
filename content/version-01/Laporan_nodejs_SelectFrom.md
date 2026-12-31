---
date: 2026-12-29T09:00:00+07:00
title: Nodejs MySQL Select From
group: Nodejs
sorts: 52
terms: Framework 
owner: Muhammad Taqy Asyam 
description: Dokumentasi Nodejs bagian MySQL Select From. Berisi fitur-fitur/properti yang dimilikinya beserta penjelasan dan juga contoh.
---

## General
- Memilih dari Tabel
Untuk memilih data dari sebuah tabel di MySQL, gunakan pernyataan "SELECT".
- Memilih Kolom
Untuk memilih hanya beberapa kolom dalam sebuah tabel, gunakan pernyataan "SELECT" diikuti dengan nama kolom.
- Objek Fields:
Parameter ketiga dari fungsi callback adalah sebuah array yang berisi informasi tentang setiap field dalam hasilnya.

## Attribute
- Select : berfungsi untuk menentukan kolom, ekspresi, atau perhitungan spesifik yang ingin diambil dari basis data dan dikembalikan.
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
  con.query("SELECT name, address FROM customers", function (err, result, fields) {
    if (err) throw err;
    console.log(result);
  });
});
```

###  code snipet 3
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
  con.query("SELECT name, address FROM customers", function (err, result, fields) {
    if (err) throw err;
    console.log(fields);
  });
});
```

###  Code Snipet 4
```
SELECT field1, field2, ... 
FROM table_name;
```
###  Code Snipet 5
```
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
```

## Security and Privacy 
- Parameterized Queries : Definisikan struktur SQL secara terpisah dari nilai datanya dan ikat nilai-nilai tersebut melalui API basis data. Menggabungkan nilai-nilai yang tidak tepercaya ke dalam kueri sebelum mempersiapkannya akan menggagalkan perlindungan ini.
## Technical Summary
name: 'John', address: 'Highway 71'},
  { name: 'Peter', address: 'Lowstreet 4'},
  { name: 'Amy', address: 'Apple st 652'},``
  
- Objek Hasil
Seperti yang Anda lihat dari hasil contoh di atas, objek hasilnya adalah sebuah array yang berisi setiap baris sebagai sebuah objek. Untuk mengembalikan misalnya alamat dari record ketiga, cukup merujuk pada properti alamat dari objek array ketiga. Console.log(result[2].address);

Yang akan menghasilkan hasil ini:
Apple st 652

## Spesifications
- node:sqlite

## Compability
| Versi | Dukungan | Keterangan|
| ----------- | ----------- | ----------- |
| Sqlite 3.53+| Didukung  | SELECT ... FROM didukung sejak versi tersebut |

## Reference
- W3Schools. (2026) Node.js MySQL Select. https://www.w3schools.com/nodejs/nodejs_mysql_select.asp
- TutorialsPoint. (2026). Node.js MySQL SELECT FROM. https://www.tutorialspoint.com/nodejs/nodejs-mysql-select-from.htm
- Owasp Cheat Sheet. (2026). SQL Injection Prevention Cheat Sheet. https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
