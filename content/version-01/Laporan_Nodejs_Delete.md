---
date: 2026-12-29T09:00:00+07:00
title: Nodejs Delete
group: Nodejs
sorts: 55
terms: Framework 
owner: Muhammad Taqy Asyam 
description: Dokumentasi Nodejs bagian Delete . Berisi fitur-fitur/properti yang dimiliki serta penjelasan dan juga contoh.
---

## General
- Hapus Rekaman :
Anda dapat menghapus data dari tabel yang sudah ada dengan menggunakan pernyataan "DELETE FROM

- Objek Hasil :
Saat menjalankan kueri, objek hasil akan dikembalikan.
Objek hasil berisi informasi tentang bagaimana kueri tersebut memengaruhi tabel.

## Attribute
- Delete From : untuk menentukan tabel mana yang dihapus, baris mana yang menjadi target, dan batasannya.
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
  let sql = "DELETE FROM customers WHERE address = 'Mountain 21'";
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log("Number of records deleted: " + result.affectedRows);
  });
});
```
###  Code Snipet 2
```
DELETE FROM table_name
WHERE condition;
```
###  Code Snipet 3
```
let mysql = require('mysql');
let con = mysql.createConnection({
   host: "localhost",
   user: "root",
   password: "mypassword",
   database: "mydb"
});

let qry ="DELETE FROM employee WHERE age>25;";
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
###  Code Snipet 4
```
let mysql = require('mysql');
let con = mysql.createConnection({
   host: "localhost",
   user: "root",
   password: "mypassword",
   database: "world"
});

let qry ="DELETE FROM city WHERE CountryCode='IND' ORDER BY population LIMIT 5;";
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
###  Code Snipet 5
```
DELETE FROM Employee 
WHERE age>50;
```
## Security and Privacy 
- Prinsip Least Privilege: Akun database MySQL yang digunakan oleh aplikasi Node.js sebaiknya hanya diberikan hak akses standar (SELECT, INSERT, UPDATE, DELETE) dan tidak memiliki hak akses administratif seperti DROP TABLE atau TRUNCATE.
## Technical Summary
- Delete From : untuk menentukan tabel mana yang dihapus, baris mana yang menjadi target, dan batasannya.

## Spesifications
-Nodesqlite 

## Compability
| Versi | Dukungan | Keterangan|
| ----------- | ----------- | ----------- |
|SQLite 3.35+ | Didukung  | Klausa Delete From didukung sejak versi tersebut |


## Reference
- W3Schools. (2026) Node.js MySQL Delete. https://www.w3schools.com/nodejs/nodejs_mysql_delete.asp
- TutorialsPoint. (2026) Node.js MySQL Delete. https://www.tutorialspoint.com/nodejs/nodejs-mysql-delete.htm
- Owasp Cheat Sheet. (2026). SQL Injection Prevention Cheat Sheet. https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
