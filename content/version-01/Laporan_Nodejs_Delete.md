---
date: 2026-12-29
title: Nodejs Delete
group: Nodejs
sorts: 55
terms: Programing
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
  let sql = "DELETE FROM customers WHERE address = 'Mountain 21'";
  con.query(sql, function (err, result) {
    if (err) throw err;
    console.log("Number of records deleted: " + result.affectedRows);
  });
});

###  code snipet 2
DELETE FROM table_name
WHERE condition;

###  code snipet 3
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

###  code snipet 4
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

###  code snipet 5
DELETE FROM Employee 
WHERE age>50;

## Technical Summary
Contain of information about tecnical things

## Spesifications
Contain of information about technology spesification

## Compability
Contain of compability of subject to another technology, using table for this kind of informtion.

## Reference
list of reference for documentation compilation, Use APA Style of citation
- W3Schools Node.js MySQL Delete : https://www.w3schools.com/nodejs/nodejs_mysql_delete.asp
- TutorialsPoint Node.js MySQL Delete : https://www.tutorialspoint.com/nodejs/nodejs-mysql-delete.htm
