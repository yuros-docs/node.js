---
date: 28-12-2026
title: "MongoDB Collection"
group: "MongoDB"
sorts: 4
terms: "programing"
owner: Nabila Zahra
description: "Dokumentasi cara membuat, menampilkan, dan memvalidasi collection di MongoDB menggunakan Node.js."
---

## General

**Collection** di MongoDB setara dengan tabel di MySQL. *Collection* dibuat secara eksplisit menggunakan *method* `createCollection()`, atau terbentuk secara otomatis saat dokumen pertama dimasukkan ke dalamnya.

## Attribute

| Atribut | Deskripsi |
| :--- | :--- |
| **`createCollection(name, options)`** | Membuat *collection* baru secara eksplisit beserta opsi opsional (seperti *validator*). |
| **`listCollections()`** | Mengambil daftar *collection* yang ada di dalam suatu *database*. |
| **`.hasNext()`** | Mengecek apakah hasil kursor `listCollections()` memiliki *collection* yang dicari. |
| **`$jsonSchema`** | Aturan validasi skema JSON untuk memastikan dokumen memenuhi tipe dan *field* wajib. |

## Example

Berikut adalah contoh kode untuk mengelola *collection* di MongoDB.

### code snipet 1

**Membuat Satu Collection** — Membuat *collection* `customers` di dalam *database* `store`.

```javascript
const run = require("./connection");

run(async (client) => {
  await client.db("store").createCollection("customers");
  console.log("Collection created");
});
```

### code snipet 2

**Membuat Beberapa Collection** — Menggunakan perulangan `for...of` untuk membuat banyak *collection* sekaligus.

```javascript
const run = require("./connection");

run(async (client) => {
  for (const name of ["teachers", "classes", "subjects"]) {
    await client.db("school").createCollection(name);
    console.log(`Collection ${name} created`);
  }
});
```

### code snipet 3

**Melihat Beberapa Collection** — Menampilkan semua *collection* dalam *database* `school`.

```javascript
const run = require("./connection");

run(async (client) => {
  const list = await client.db("school").listCollections().toArray();
  list.forEach((c) => console.log(c.name));
});
```

### code snipet 4

**Membuat Hanya Jika Belum Ada** — Mencegah error atau pembuatan ganda.

```javascript
const run = require("./connection");

run(async (client) => {
  const db = client.db("store");
  const exists = await db.listCollections({ name: "orders" }).hasNext();
  if (!exists) await db.createCollection("orders");
  console.log(exists ? "Already exists" : "Newly created");
});
```

### code snipet 5

**Collection dengan Aturan Validasi** — Dokumen wajib memiliki `name` bertipe teks (`string`).

```javascript
const run = require("./connection");

run(async (client) => {
  await client.db("store").createCollection("suppliers", {
    validator: {
      $jsonSchema: {
        required: ["name"],
        properties: { name: { bsonType: "string" } },
      },
    },
  });
  console.log("Collection with validation created");
});
```

## Security and Privacy

* **Validasi Skema (`$jsonSchema`):** Menerapkan *validator* pada *collection* membantu mencegah masuknya data yang tidak valid atau tidak sesuai tipe (*data corruption*).
* **Pencegahan Duplikasi:** Mengecek keberadaan *collection* dengan `hasNext()` sebelum `createCollection()` mencegah kegagalan aplikasi akibat error *namespace already exists*.

## Technical Summary

* **Konsep Relasi:** *Collection* di MongoDB memiliki fungsi pengelompokan data yang setara dengan *table* pada *database* relasional (MySQL).
* **Schema Flexibility:** Bersifat *schema-less* secara bawaan, namun tetap mendukung validasi ketat melalui `$jsonSchema` jika dibutuhkan.

## Spesifications

* **Database Engine:** MongoDB (NoSQL)
* **Runtime:** Node.js
* **Driver:** `mongodb`
* **Tipe Validasi:** BSON `$jsonSchema`

## Compability

| Teknologi / Platform | Dukungan | Keterangan |
| :--- | :--- | :--- |
| **MongoDB Local** | Kompatibel Penuh | Mendukung `createCollection()`, `listCollections()`, dan `$jsonSchema`. |
| **MongoDB Atlas** | Kompatibel Penuh | Mendukung seluruh fitur pengelolaan *collection* dan validasi. |
| **Node.js (npm `mongodb`)** | Kompatibel Penuh | Menggunakan API asinkron berbasis Promise. |

## Reference

- MongoDB. (2026). *Schema Validation — MongoDB Manual*. https://www.mongodb.com/docs/manual/core/schema-validation/
- W3Schools. (2026). *Node.js MongoDB Create Collection*. https://www.w3schools.com/nodejs/nodejs_mongodb_createcollection.asp
