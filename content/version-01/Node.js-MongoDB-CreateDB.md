---
date: 28-12-2026
title: "MongoDB Create DB"
group: "MongoDB"
sorts: 4
terms: "programing"
owner: Nabila Zahra
description: "Dokumentasi cara membuat dan mengecek keberadaan database di MongoDB menggunakan Node.js."
---

## General

Untuk membuat *database* di MongoDB, buat objek `MongoClient`, hubungkan ke server, lalu pilih nama *database*. Jika belum ada, MongoDB akan membuatnya. *Database* baru benar-benar terbentuk setelah ada isinya (misalnya *collection* atau dokumen pertama). Jadi, memanggil `client.db("name")` saja belum cukup untuk membentuk *database* secara fisik.

## Attribute

| Atribut | Deskripsi |
| :--- | :--- |
| **`client.db("name")`** | Memilih atau merujuk *database* dengan nama tertentu. |
| **`insertOne()`** | Memasukkan satu dokumen pertama sehingga *database* otomatis terbentuk. |
| **`createCollection()`** | Membuat *collection* secara eksplisit sehingga *database* langsung terbentuk. |
| **`admin().listDatabases()`** | Mengambil daftar seluruh *database* yang sudah terbentuk di server. |

## Example

Berikut adalah contoh kode untuk membuat dan melihat *database* di MongoDB.

### code snipet 1

**Database `school`** — *Database* terbentuk karena langsung diisi satu dokumen.

```javascript
const run = require("./connection");

run(async (client) => {
  const db = client.db("school");
  await db.collection("students").insertOne({ name: "Bila" });
  console.log("Database school created");
});
```

### code snipet 2

**Database `store`** — Membuat *database* `store` sekaligus mengisi *collection* `items`.

```javascript
const run = require("./connection");

run(async (client) => {
  const db = client.db("store");
  await db.collection("items").insertOne({ name: "Pen", price: 5000 });
  console.log("Database store created");
});
```

### code snipet 3

**Database `library`** — *Database* juga terbentuk saat *collection* dibuat secara eksplisit.

```javascript
const run = require("./connection");

run(async (client) => {
  await client.db("library").createCollection("books");
  console.log("Database library created");
});
```

### code snipet 4

**Melihat Daftar Database** — Berguna untuk melihat *database* yang sudah terbentuk.

```javascript
const run = require("./connection");

run(async (client) => {
  const { databases } = await client.db().admin().listDatabases();
  databases.forEach((d) => console.log(d.name));
});
```

### code snipet 5

**Mengecek Keberadaan Database** — Mencari satu nama *database* di dalam daftar.

```javascript
const run = require("./connection");

run(async (client) => {
  const { databases } = await client.db().admin().listDatabases();
  const exists = databases.some((d) => d.name === "clinic");
  console.log(exists ? "Database clinic exists" : "Database clinic does not exist");
});
```

## Security and Privacy

* **Hak Akses Admin:** Fungsi `listDatabases()` memerlukan hak akses *admin* pada server MongoDB; batasi akses ini di lingkungan produksi agar daftar *database* tidak terekspos.
* **Isolasi Data:** Pisahkan data berdasarkan domain aplikasi (misalnya `school`, `store`, `library`) ke *database* berbeda untuk memudahkan pengelolaan hak akses.

## Technical Summary

* **Lazy Creation:** MongoDB menunda pembuatan fisik *database* hingga terdapat minimal satu *collection* atau dokumen di dalamnya.
* **Verifikasi:** Daftar *database* dapat diperiksa melalui perintah `admin().listDatabases()` dan difilter menggunakan `Array.prototype.some()`.

## Spesifications

* **Database Engine:** MongoDB (NoSQL)
* **Runtime:** Node.js
* **Driver:** `mongodb`
* **Helper Module:** `connection.js`

## Compability

| Teknologi / Platform | Dukungan | Keterangan |
| :--- | :--- | :--- |
| **MongoDB Local** | Kompatibel Penuh | Mendukung pembuatan *database* otomatis dan pengecekan daftar *database*. |
| **MongoDB Atlas** | Kompatibel Penuh | Dapat membuat *database* sesuai kuota dan izin *cluster*. |
| **Node.js (npm `mongodb`)** | Kompatibel Penuh | Menggunakan API `db()`, `createCollection()`, dan `listDatabases()`. |

## Reference

- W3Schools. (2026). *Node.js MongoDB Create Database*. https://www.w3schools.com/nodejs/nodejs_mongodb_create_db.asp
