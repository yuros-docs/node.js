---
date: 28-12-2026
title: "MongoDB Insert"
group: "MongoDB"
sorts: 4
terms: "programing"
owner: Nabila Zahra
description: "Dokumentasi cara memasukkan satu atau banyak dokumen ke dalam collection MongoDB menggunakan Node.js."
---

## General

Data di MongoDB disebut **dokumen** (setara dengan *record*/baris di MySQL). Gunakan `insertOne()` untuk memasukkan satu dokumen dan `insertMany()` untuk memasukkan banyak dokumen sekaligus. Setiap dokumen memiliki `_id` unik. Jika tidak ditentukan secara manual, `_id` akan dibuat otomatis oleh MongoDB.

## Attribute

| Atribut | Deskripsi |
| :--- | :--- |
| **`insertOne(doc)`** | Memasukkan satu dokumen ke dalam *collection*; mengembalikan `insertedId`. |
| **`insertMany(docs, options)`** | Memasukkan banyak dokumen dalam bentuk *array*; mengembalikan `insertedCount` dan `insertedIds`. |
| **`_id`** | Pengenal unik wajib untuk setiap dokumen di dalam *collection*. |
| **`ordered: false`** | Opsi pada `insertMany()` agar dokumen lain tetap diproses meskipun salah satu dokumen gagal karena duplikat `_id`. |

## Example

Berikut adalah contoh kode untuk memasukkan dokumen ke dalam *collection* MongoDB.

### code snipet 1

**Memasukkan Satu Dokumen** — Hasilnya menampilkan `_id` yang dibuat otomatis.

```javascript
const run = require("./connection");

run(async (client) => {
  const result = await client.db("store").collection("customers")
    .insertOne({ name: "Salsa", city: "Depok" });
  console.log("ID:", result.insertedId);
});
```

### code snipet 2

**Memasukkan Banyak Dokumen** — Data dikirim dalam bentuk *array*.

```javascript
const run = require("./connection");

run(async (client) => {
  const result = await client.db("store").collection("customers").insertMany([
    { name: "Aicida", city: "Jakarta" },
    { name: "Ica", city: "Bekasi" },
    { name: "Aila", city: "Bogor" },
  ]);
  console.log("Inserted count:", result.insertedCount);
});
```

### code snipet 3

**Menentukan `_id` Sendiri** — `_id` tidak boleh sama. Menjalankan file ini dua kali akan memunculkan error duplikat.

```javascript
const run = require("./connection");

run(async (client) => {
  const result = await client.db("store").collection("products").insertMany([
    { _id: 101, name: "Notebook" },
    { _id: 102, name: "Eraser" },
  ]);
  console.log(result.insertedIds);
});
```

### code snipet 4

**Dokumen dengan Array dan Objek** — Satu dokumen boleh berisi data bertingkat (*nested*).

```javascript
const run = require("./connection");

run(async (client) => {
  await client.db("school").collection("students").insertOne({
    name: "Susan",
    hobbies: ["reading", "swimming"],
    address: { city: "Tangsel", postalCode: "17106" },
    registerAt: new Date(),
  });
  console.log("Student data saved");
});
```

### code snipet 5

**Tetap Lanjut Saat Ada Duplikat** — Dengan `ordered: false`, dokumen lain tetap dimasukkan walaupun satu gagal. Pesan error duplikat tetap muncul.

```javascript
const run = require("./connection");

run(async (client) => {
  await client.db("store").collection("categories").insertMany(
    [
      { _id: 1, name: "Stationery" },
      { _id: 1, name: "Duplicate" },
      { _id: 2, name: "Electronics" },
    ],
    { ordered: false }
  );
});
```

## Security and Privacy

* **Keunikan Primary Key (`_id`):** Indeks unik pada `_id` mencegah duplikasi identitas data; gunakan `try/catch` saat menangani error duplikat agar aplikasi tidak berhenti tiba-tiba.
* **Integritas Input:** Validasi struktur data sebelum memasukkannya dengan `insertOne()` atau `insertMany()` untuk menghindari *injection* atau data tidak lengkap.

## Technical Summary

* **Format Data:** Disimpan dalam format BSON yang mendukung tipe primitif, *array*, objek bersarang (*embedded document*), dan objek `Date`.
* **Perilaku Batch:** Secara bawaan `insertMany()` bersifat berurutan (`ordered: true`); opsi `ordered: false` memungkinkan *partial insert* saat terjadi konflik `_id`.

## Spesifications

* **Database Engine:** MongoDB (NoSQL)
* **Runtime:** Node.js
* **Driver:** `mongodb`
* **Format Dokumen:** JSON / BSON

## Compability

| Teknologi / Platform | Dukungan | Keterangan |
| :--- | :--- | :--- |
| **MongoDB Local** | Kompatibel Penuh | Mendukung `insertOne()`, `insertMany()`, dan *nested document*. |
| **MongoDB Atlas** | Kompatibel Penuh | Mendukung operasi penulisan tunggal maupun massal. |
| **Node.js (npm `mongodb`)** | Kompatibel Penuh | Mengembalikan metadata `insertedId`, `insertedCount`, dan `insertedIds`. |

## Reference

- W3Schools. (2026). *Node.js MongoDB Insert*. https://www.w3schools.com/nodejs/nodejs_mongodb_insert.asp
