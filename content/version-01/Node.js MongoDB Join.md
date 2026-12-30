---
date: 2026-12-25T16:49:00+07:00
title: "Node.js MongoDB Join ($lookup)"
group: "MongoDB"
sorts: 1
terms: "programming"
owner: Meta Prihatini Nurdin (1251170092)
description: "Transliterasi dan 5 contoh penggunaan Join ($lookup) pada MongoDB dengan Node.js"
---

## General

Meskipun MongoDB bukan *relational database* seperti MySQL, MongoDB tetap bisa menggabungkan (*join*) data dari dua *collection* yang berbeda menggunakan operator agregasi **`$lookup`** di dalam fungsi `aggregate()`.

Cara kerjanya mirip dengan *Left Outer Join* pada SQL: semua dokumen dari *collection* utama tetap ditampilkan, lalu data yang cocok dari *collection* lain akan dimasukkan ke dalam sebuah *array* baru (ditentukan oleh properti `as`).

## Attribute

Berikut parameter utama yang wajib ada di dalam tahap **`$lookup`**:

- **`from`** — nama *collection* lain yang ingin digabungkan datanya.
- **`localField`** — nama kolom/field di *collection* utama (asal).
- **`foreignField`** — nama kolom/field di *collection* tujuan (`from`) yang nilainya dicocokkan dengan `localField`.
- **`as`** — nama *field* baru (berbentuk *array*) tempat menaruh hasil penggabungan dokumen.

## Example

### code snipet 1

Menggabungkan *collection* `orders` dengan `products` berdasarkan `product_id` (sesuai contoh dasar W3Schools):

```javascript
const { MongoClient } = require('mongodb');
const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function run() {
  try {
    await client.connect();
    const db = client.db('mydb');

    const result = await db.collection('orders').aggregate([
      {
        $lookup: {
          from: 'products',
          localField: 'product_id',
          foreignField: '_id',
          as: 'orderdetails'
        }
      }
    ]).toArray();

    console.log(JSON.stringify(result, null, 2));
  } finally {
    await client.close();
  }
}

run();
```

### code snipet 2

Meratakan hasil *array* `orderdetails` menggunakan **`$unwind`** agar struktur objek lebih rapi seperti baris tabel SQL:

```javascript
const result = await db.collection('orders').aggregate([
  {
    $lookup: {
      from: 'products',
      localField: 'product_id',
      foreignField: '_id',
      as: 'orderdetails'
    }
  },
  {
    $unwind: '$orderdetails'
  }
]).toArray();
```

### code snipet 3

Memfilter hasil *join* dengan **`$match`** sebelum atau sesudah `$lookup` (misalnya hanya menampilkan pesanan dengan `status: "selesai"`):

```javascript
const result = await db.collection('orders').aggregate([
  {
    $match: { status: 'selesai' }
  },
  {
    $lookup: {
      from: 'products',
      localField: 'product_id',
      foreignField: '_id',
      as: 'product_info'
    }
  }
]).toArray();
```

### code snipet 4

Memilih kolom tertentu saja menggunakan **`$project`** agar data yang dikembalikan lebih ringkas:

```javascript
const result = await db.collection('orders').aggregate([
  {
    $lookup: {
      from: 'products',
      localField: 'product_id',
      foreignField: '_id',
      as: 'orderdetails'
    }
  },
  {
    $project: {
      _id: 1,
      product_id: 1,
      'orderdetails.name': 1,
      'orderdetails.price': 1
    }
  }
]).toArray();
```

### code snipet 5

Melakukan *multiple join* (menggabungkan 3 *collection* sekaligus: `orders`, `products`, dan `customers`):

```javascript
const result = await db.collection('orders').aggregate([
  {
    $lookup: {
      from: 'products',
      localField: 'product_id',
      foreignField: '_id',
      as: 'product'
    }
  },
  {
    $lookup: {
      from: 'customers',
      localField: 'customer_id',
      foreignField: '_id',
      as: 'customer'
    }
  }
]).toArray();
```

## Security and Privacy

- **Lindungi Kredensial Koneksi:** Jangan menulis URL koneksi database beserta *username* dan *password* secara langsung di kode sumber; simpan di file `.env` dan baca lewat `process.env`.
- **Batasi Data dengan `$project`:** Saat menggabungkan *collection* (misalnya `customers` atau `users`), selalu gunakan `$project` agar data sensitif seperti *password hash* atau token tidak ikut terbawa ke respons API.

## Technical Summary

- Operator **`$lookup`** dijalankan di dalam *aggregation pipeline* melalui metode `.aggregate([...])`. - Hasil penggabungan selalu berbentuk ***array*** di bawah nama *field* yang ditentukan pada `as` (jika tidak ada dokumen yang cocok, *array*-nya akan kosong `[]`). - Jika `localField` dan `foreignField` memiliki tipe data berbeda (misalnya `String` vs `ObjectId`), pencocokan tidak akan menghasilkan data.  ## Spesifications  - Kategori: Database NoSQL — Aggregation & Join. - Driver: MongoDB Node.js Driver (`mongodb`). - Metode utama: `collection.aggregate([{ $lookup: { ... } }])`.

## Compability

| Fitur | MongoDB 3.2+ | MongoDB 4.x / 5.x / 6.x / 7.x |
| :--- | :--- | :--- |
| `$lookup` dasar (`from`, `localField`, `foreignField`, `as`) \vert{} Ya \vert{} Ya \vert{} \vert{} `$lookup` dengan *sub-pipeline* (`let` & `pipeline`) | Tidak | Ya (mulai v3.6+) |

## Reference

- W3Schools. (2026). *Node.js MongoDB Join*. Diambil 25 Desember 2026, dari [https://www.w3schools.com/nodejs/nodejs_mongodb_join.asp]
