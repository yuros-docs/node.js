---
date: 2026-12-25T16:58:00+07:00
title: "Node.js MongoDB Limit"
group: "MongoDB"
sorts: 1
terms: "programming"
owner: Meta Prihatini Nurdin (1251170092)
description: "Transliterasi dan 5 contoh penggunaan metode limit() pada MongoDB dengan Node.js"
---

## General

Metode **`limit()`** di MongoDB dipakai untuk membatasi jumlah dokumen yang dikembalikan dari hasil kueri `find()`. Fitur ini sangat berguna ketika *collection* berisi ribuan atau jutaan data, sementara kita hanya butuh menampilkan beberapa data pertama saja (misalnya 5 produk teratas atau 10 baris per halaman).

Dengan membatasi jumlah data yang diambil dari database, beban memori aplikasi berkurang dan waktu muat halaman jadi jauh lebih cepat.

## Attribute

Berikut metode yang paling sering dipakai bersamaan dengan `limit()`:

- **`limit(number)`** — menentukan jumlah maksimal dokumen yang ingin diambil dari hasil kueri.
- **`skip(number)`** — melewati sejumlah dokumen di awal sebelum mulai mengambil data (sering dipakai untuk *pagination*).
- **`sort({ field: 1 / -1 })`** — mengurutkan dokumen terlebih dahulu (`1` untuk *ascending*/naik, `-1` untuk *descending*/turun) sebelum dibatasi oleh `limit()`.

## Example

### code snipet 1

Mengambil maksimal 5 dokumen pertama dari *collection* `customers` (sesuai contoh dasar W3Schools):

```javascript
const { MongoClient } = require('mongodb');
const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function run() {
  try {
    await client.connect();
    const db = client.db('mydb');

    const result = await db.collection('customers')
      .find()
      .limit(5)
      .toArray();

    console.log(result);
  } finally {
    await client.close();
  }
}

run();
```

### code snipet 2

Menggabungkan `limit()` dengan filter kueri (misalnya mengambil 3 pelanggan yang tinggal di `"Depok"`):

```javascript
const result = await db.collection('customers')
  .find({ city: 'Depok' })
  .limit(3)
  .toArray();

console.log(result);
```

### code snipet 3

Mengurutkan data terlebih dahulu dengan **`sort()`** lalu membatasi hasilnya (misalnya mengambil 5 produk termahal):

```javascript
const topProducts = await db.collection('products')
  .find()
  .sort({ price: -1 })
  .limit(5)
  .toArray();

console.log(topProducts);
```

### code snipet 4

Membuat fitur ***pagination*** (halaman) dengan menggabungkan `skip()` dan `limit()`:

```javascript
const page = 2;
const perPage = 5;

const pagedData = await db.collection('customers')
  .find()
  .skip((page - 1) * perPage)
  .limit(perPage)
  .toArray();

console.log(pagedData);
```

### code snipet 5

Menggunakan tahap **`$limit`** di dalam *aggregation pipeline*:

```javascript
const result = await db.collection('orders').aggregate([
  { $match: { status: 'selesai' } },
  { $sort: { total: -1 } },
  { $limit: 5 }
]).toArray();

console.log(result);
```

## Security and Privacy

- **Cegah Beban Berlebih (*Denial of Service*):** Selalu pasang batas `limit()` maksimal di sisi server (misalnya tidak lebih dari 100 data per permintaan API) agar pengguna tidak bisa meminta seluruh isi database sekaligus.
- **Validasi Input Angka:** Pastikan nilai yang dikirim ke `limit()` (misalnya dari *query parameter* URL) sudah diubah ke tipe angka positif (`parseInt()`) dan tidak bernilai negatif.

## Technical Summary

- Metode **`limit(n)`** menerima satu parameter berupa bilangan bulat yang menunjukkan batas maksimum dokumen yang dikembalikan.
- Nilai **`limit(0)`** di MongoDB dianggap **tidak ada batas** (sama seperti tidak memakai `limit()`).
- Urutan pemanggilan `.sort()` dan `.limit()` di Node.js Driver tidak memengaruhi hasil akhir karena MongoDB otomatis menjalankan `sort` terlebih dahulu sebelum memotong hasilnya dengan `limit`.

## Spesifications

- Kategori: Database NoSQL — Query Modifiers.
- Driver: MongoDB Node.js Driver (`mongodb`).
- Metode utama: `collection.find().limit(n)` dan tahap agregasi `{ $limit: n }`.  ## Compability  \vert{} Fitur \vert{} MongoDB 3.x \vert{} MongoDB 4.x / 5.x / 6.x / 7.x \vert{} \vert{} :--- \vert{} :--- \vert{} :--- \vert{} \vert{} `find().limit(n)` \vert{} Ya \vert{} Ya \vert{} \vert{} `find().skip().limit()` \vert{} Ya \vert{} Ya \vert{} \vert{} Tahap agregasi `$limit` | Ya | Ya |

## Reference

- W3Schools. (2026). *Node.js MongoDB Limit*. Diambil 25 Desember 2026, dari https://www.w3schools.com/nodejs/nodejs_mongodb_limit.asp
