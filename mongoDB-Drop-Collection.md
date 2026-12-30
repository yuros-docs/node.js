---
date: 2026-12-27T17:06:00+07:00
title: "Node.js MongoDB Drop Collection"
group: "MongoDB"
sorts: 1
terms: "programming"
owner: Meta Prihatini Nurdin (1251170092)
description: "Transliterasi dan 5 contoh penggunaan metode drop() dan dropCollection() pada MongoDB dengan Node.js"
---

## General

Di MongoDB, kita dapat menghapus sebuah *collection* (beserta seluruh dokumen dan indeks di dalamnya) menggunakan metode **`drop()`** atau **`dropCollection()`**.

Berbeda dengan `deleteMany({})` yang hanya mengosongkan isi dokumen namun membiarkan struktur *collection* dan indeksnya tetap ada, `drop()` benar-benar menghapus *collection* tersebut secara permanen dari database.

## Attribute

Berikut metode dan konsep utama untuk menghapus *collection* di MongoDB:

- **`collection.drop()`** — dipanggil langsung pada objek *collection* yang ingin dihapus; mengembalikan `true` jika berhasil dihapus.
- **`db.dropCollection(name)`** — dipanggil pada objek database (`db`) dengan menyebutkan nama *collection* sebagai parameter string.
- **`db.listCollections()`** — berguna untuk mengecek terlebih dahulu apakah *collection* benar-benar ada sebelum mencoba menghapusnya agar tidak memicu *error* `NamespaceNotFound`.

## Example

### code snipet 1

Menghapus *collection* `customers` menggunakan metode **`drop()`** (sesuai contoh dasar W3Schools versi modern `async/await`):

```javascript
const { MongoClient } = require('mongodb');
const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function run() {
  try {
    await client.connect();
    const db = client.db('mydb');

    const dropped = await db.collection('customers').drop();
    if (dropped) {
      console.log('Collection berhasil dihapus.');
    }
  } finally {
    await client.close();
  }
}

run();
```

### code snipet 2

Menghapus *collection* langsung dari objek database menggunakan **`db.dropCollection()`**:

```javascript
async function dropByName(db, collectionName) {
  const result = await db.dropCollection(collectionName);
  console.log(`Status hapus ${collectionName}:`, result);
}

dropByName(db, 'customers');
```

### code snipet 3

Mengecek keberadaan *collection* terlebih dahulu sebelum menghapusnya untuk menghindari *error* `NamespaceNotFound`:

```javascript
const collections = await db.listCollections({ name: 'customers' }).toArray();

if (collections.length > 0) {
  await db.collection('customers').drop();
  console.log('Collection customers dihapus.');
} else {
  console.log('Collection customers tidak ditemukan.');
}
```

### code snipet 4

Menangani *error* saat menghapus *collection* yang mungkin belum ada memakai `try...catch`:

```javascript
try {
  await db.collection('temp_logs').drop();
  console.log('Collection temp_logs berhasil dihapus.');
} catch (err) {
  if (err.codeName === 'NamespaceNotFound') {
    console.log('Collection tidak ada, tidak perlu dihapus.');
  } else {
    throw err;
  }
}
```

### code snipet 5

Menghapus beberapa *collection* sementara sekaligus dengan perulangan:

```javascript
const tempCollections = ['cache_old', 'temp_sessions', 'logs_2025'];

for (const name of tempCollections) {
  try {
    await db.dropCollection(name);
    console.log(`Terhapus: ${name}`);
  } catch (err) {
    if (err.codeName !== 'NamespaceNotFound') {
      throw err;
    }
  }
}
```

## Security and Privacy

- **Operasi Permanen (*Irreversible*):** Menghapus *collection* akan menghilangkan seluruh data dan indeks di dalamnya secara permanen. Pastikan sudah ada *backup* sebelum menjalankan `drop()` di lingkungan produksi.
- **Batasi Hak Akses Database:** Berikan izin `dropCollection` hanya kepada akun/pengguna database admin atau skrip migrasi khusus, bukan ke akun aplikasi umum yang melayani permintaan harian pengguna.

## Technical Summary

- Metode `drop()` dan `dropCollection()` mengembalikan nilai boolean **`true`** apabila *collection* berhasil dihapus.
- Jika *collection* yang akan dihapus tidak ada di database, MongoDB akan melemparkan *error* dengan `codeName: 'NamespaceNotFound'`.
- Menghapus *collection* juga secara otomatis menghapus semua indeks (*index*) yang terpasang pada *collection* tersebut.

## Spesifications

- Kategori: Database NoSQL — Collection Management.
- Driver: MongoDB Node.js Driver (`mongodb`).
- Metode utama: `collection.drop()` dan `db.dropCollection(name)`.

## Compability

| Fitur | MongoDB 3.x | MongoDB 4.x / 5.x / 6.x / 7.x |
| :--- | :--- | :--- |
| `collection.drop()` | Ya | Ya |
| `db.dropCollection(name)` | Ya | Ya |
| `db.listCollections()` | Ya | Ya |

## Reference

- W3Schools. (2026). *Node.js MongoDB Drop*. Diambil 27 Desember 2026, dari [https://www.w3schools.com/nodejs/nodejs_mongodb_drop.asp]
