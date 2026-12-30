---
date: 2026-12-27T17:01:00+07:00
title: "Node.js MongoDB Update"
group: "MongoDB"
sorts: 1
terms: "programming"
owner: Meta Prihatini Nurdin (1251170092)
description: "Transliterasi dan 5 contoh penggunaan metode updateOne() dan updateMany() pada MongoDB dengan Node.js"
---

## General

Di MongoDB, kita dapat mengubah (*update*) isi dokumen yang sudah ada di dalam sebuah *collection* menggunakan metode **`updateOne()`** (untuk satu dokumen pertama yang cocok) atau **`updateMany()`** (untuk semua dokumen yang cocok dengan kriteria filter).

Operasi pembaruan ini hampir selalu menggunakan operator **`$set`** agar hanya *field* tertentu saja yang nilainya berubah, sementara *field* lain di dalam dokumen tersebut tetap utuh dan tidak ikut terhapus.

## Attribute

Berikut parameter dan operator yang paling sering dipakai saat melakukan *update* di MongoDB:

- **`filter` (Parameter 1)** — objek kueri untuk menentukan dokumen mana yang akan diubah (contoh: `{ address: 'Valley 345' }`).
- **`update` (Parameter 2)** — objek berisi operator pembaruan dan nilai barunya.
- **`$set`** — mengubah nilai suatu *field*, atau menambahkan *field* baru jika belum ada.
- **`$unset`** — menghapus *field* tertentu dari dokumen.
- **`$inc`** — menambah atau mengurangi nilai *field* bertipe angka.
- **`upsert: true`** — opsi tambahan agar MongoDB membuat dokumen baru secara otomatis jika dokumen yang dicari belum ada.

## Example

### code snipet 1

Memperbarui satu dokumen pertama yang cocok menggunakan **`updateOne()`** dan `$set` (sesuai contoh dasar W3Schools):

```javascript
const { MongoClient } = require('mongodb');
const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function run() {
  try {
    await client.connect();
    const db = client.db('mydb');

    const myquery = { address: 'Valley 345' };
    const newvalues = { $set: { name: 'Mickey', address: 'Canyon 123' } };

    const result = await db.collection('customers').updateOne(myquery, newvalues);
    console.log(`${result.modifiedCount} dokumen berhasil diperbarui.`);
  } finally {
    await client.close();
  }
}

run();
```

### code snipet 2

Memperbarui **semua** dokumen yang memenuhi kriteria filter menggunakan **`updateMany()`**:

```javascript
const myquery = { address: /^S/ };
const newvalues = { $set: { name: 'Minnie' } };

const result = await db.collection('customers').updateMany(myquery, newvalues);
console.log(`${result.modifiedCount} dokumen diperbarui.`);
```

### code snipet 3

Menambah nilai angka (misalnya stok atau poin) tanpa harus membaca nilai sebelumnya memakai **`$inc`**:

```javascript
const result = await db.collection('products').updateOne(
  { sku: 'PRD-001' },
  { $inc: { stock: 10, price: -5000 } }
);

console.log(`${result.modifiedCount} produk diperbarui.`);
```

### code snipet 4

Menggunakan opsi **`upsert: true`** agar dokumen otomatis dibuat jika belum ditemukan:

```javascript
const result = await db.collection('users').updateOne(
  { email: 'meta@example.com' },
  { $set: { name: 'Meta', status: 'active' } },
  { upsert: true }
);

console.log('Matched:', result.matchedCount, 'Upserted ID:', result.upsertedId);
```

### code snipet 5

Menghapus satu *field* dari dokumen tanpa menghapus dokumennya memakai **`$unset`**: 
```
javascript const result = await db.collection('customers').updateOne( { name: 'Mickey' }, { $unset: { temporary_note: '' } } );  console.log(`${result.modifiedCount} dokumen berhasil diubah.`);

```


## Security and Privacy

- **Hindari Mass Assignment:** Jangan langsung memasukkan seluruh `req.body` dari pengguna ke dalam `$set`. Pilih secara eksplisit *field* mana saja yang boleh diubah agar pengguna tidak bisa memodifikasi *field* sensitif seperti `role` atau `isAdmin`. - **Pastikan Filter Spesifik:** Selalu periksa objek `filter` pada `updateMany()`. Filter kosong `{}` akan mengubah **seluruh** dokumen di dalam *collection* tersebut.  ## Technical Summary  - Pada MongoDB Node.js Driver versi modern, `updateOne()` dan `updateMany()` mengembalikan objek hasil berisi **`matchedCount`** (jumlah dokumen yang cocok), **`modifiedCount`** (jumlah dokumen yang benar-benar berubah), dan **`upsertedId`**. - Menggunakan `$set` jauh lebih aman dibanding mengganti dokumen secara keseluruhan karena *field* lain yang tidak disebutkan tetap dipertahankan.
- Jika nilai baru yang diberikan pada `$set` sama persis dengan nilai sebelumnya, maka `matchedCount` bernilai `1`, tetapi `modifiedCount` bernilai `0`.  ## Spesifications  - Kategori: Database NoSQL — CRUD Operations (Update). - Driver: MongoDB Node.js Driver (`mongodb`). - Metode utama: `collection.updateOne(filter, update, options)` dan `collection.updateMany(filter, update, options)`.  ## Compability  \vert{} Fitur \vert{} MongoDB 3.2+ \vert{} MongoDB 4.x / 5.x / 6.x / 7.x \vert{} \vert{} :--- \vert{} :--- \vert{} :--- \vert{} \vert{} `updateOne()` & `updateMany()` \vert{} Ya \vert{} Ya \vert{} \vert{} Operator `$set`, `$unset`, `$inc` | Ya | Ya |
| Opsi `{ upsert: true }` | Ya | Ya |

## Reference

- W3Schools. (2026). *Node.js MongoDB Update*. Diambil 27 Desember 2026, dari https://www.w3schools.com/nodejs/nodejs_mongodb_update.asp
