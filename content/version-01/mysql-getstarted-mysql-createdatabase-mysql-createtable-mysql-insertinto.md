---
date: 2026-12-27
title: MySQL Get Started, MySQL Create Database, MySQL Create Table, MySQL Insert Into
group: Node.js
sorts: 4
terms: MySQL
owner: Refa Medina
description: Dokumentasi 5 contoh dari MySQL Get Started, MySQL Create Database, MySQL Create Table, MySQL Insert Into
---

## General
MySQL Get Started digunakan untuk memulai penggunaan MySQL dengan Node.js melalui pembuatan koneksi ke database.

MySQL Create Database digunakan untuk membuat database baru.

MySQL Create Table digunakan untuk membuat tabel beserta kolom di dalam database.

MySQL Insert Into digunakan untuk memasukkan satu atau beberapa data ke dalam tabel.

## Attribute
Connection: Koneksi antara aplikasi Node.js dan server MySQL.

Host: Alamat server database.

User: Nama pengguna untuk mengakses database.

Password: Kata sandi untuk mengakses database.

Database: Tempat penyimpanan kumpulan data.

Database Name: Nama database yang digunakan.

Query: Perintah SQL yang dikirim ke database.

CREATE DATABASE: Perintah untuk membuat database baru.

CREATE TABLE: Perintah untuk membuat tabel baru.

INSERT INTO: Perintah untuk memasukkan data ke dalam tabel.

VALUES: Menentukan nilai yang akan dimasukkan ke dalam tabel.

## Example
###  Contoh 1
var mysql = require('mysql');

var koneksi = mysql.createConnection({

  host: "localhost",

  user: "username",
 
  password: "password"

});

koneksi.connect(function(err) {
  
  if (err) throw err;
 
  console.log("Berhasil terhubung!");

});

###  Contoh 2
var mysql = require('mysql');

var koneksi = mysql.createConnection({
 
  host: "localhost",
 
  user: "username",
 
  password: "password"

});

koneksi.connect(function(err) {
 
  if (err) throw err;

  koneksi.query("CREATE DATABASE sekolah",
 
  function(err, hasil) {
   
    if (err) throw err;
    
    console.log("Database berhasil dibuat");
 
  });

});

###  Contoh 3
var mysql = require('mysql');

var koneksi = mysql.createConnection({
  
  host: "localhost",
 
  user: "username",
  
  password: "password",
 
  database: "sekolah"

});

koneksi.connect(function(err) {
  
  if (err) throw err;

  var sql = "CREATE TABLE siswa (nama VARCHAR(255), alamat VARCHAR(255))";

  koneksi.query(sql, function(err, hasil) {
  
    if (err) throw err;
  
    console.log("Tabel berhasil dibuat");

  });

});

###  Contoh 4
var mysql = require('mysql');

var koneksi = mysql.createConnection({
 
  host: "localhost",
 
  user: "username",
 
  password: "password",
 
  database: "sekolah"

});

koneksi.connect(function(err) {

  if (err) throw err;

  var sql = "INSERT INTO siswa (nama, alamat) VALUES ('Andi', 'Jakarta')";

  koneksi.query(sql, function(err, hasil) {
   
    if (err) throw err;
    
    console.log("Data berhasil ditambahkan");
 
  });

});

###  Contoh 5
var mysql = require('mysql');

var koneksi = mysql.createConnection({

  host: "localhost",
 
  user: "username",
 
  password: "password",
  
  database: "sekolah"

});

koneksi.connect(function(err) {
 
  if (err) throw err;

  var sql = "INSERT INTO siswa (nama, alamat) VALUES ?";

  var data = [
   
    ['Budi', 'Bandung'],
   
    ['Siti', 'Jakarta'],
   
    ['Rina', 'Depok']
 
  ];

  koneksi.query(sql, [data], function(err, hasil) {
    
    if (err) throw err;
  
    console.log("Jumlah data: " + hasil.affectedRows);

  });

});

## Security and Privacy
Penggunaan MySQL dengan Node.js perlu memperhatikan keamanan informasi login database.

## Technical Summary
MySQL dengan Node.js digunakan untuk menghubungkan aplikasi ke database, membuat database dan tabel, serta memasukkan data menggunakan perintah SQL.

## Spesifications
MySQL dengan Node.js menggunakan modul mysql untuk menghubungkan aplikasi Node.js dengan database MySQL.

## Compability
NPM, JavaScript, MySQL Module.

## Reference
W3Schools. (n.d.). W3Schools online web tutorials. https://www.w3schools.com/
