---
date: 2026-12-24T09:00:00+07:00
title: "Node.js MongoDB Delete"
group: Node. js
sorts: 66
terms: "runtime"
owner: ALIFIA BUNGA HUMAIRA
description: "Menghapus dokumen dari collection"
---

## General
Delete dipakai untuk menghapus satu atau banyak dokumen.

## Attribute
-`deleteOne()`: menghapus dokumen pertama yang cocok
- `deleteMany()`: menghapus semua dokumen yang cocok
- filter: syarat dokumen yang di hapus
- `deletedCount`: jumlah dokumen terhapus

## Example

Semua contoh memakai kode dasar ini
```
const { MongoClient } = require('mongodb');
const client = new MongoClient('mongodb://127.0..0.1:27017');

async function main()
   try {
     await client.connect();
     const col = client.db('kampus').collection('mahasiswa');
     // contoh
   } finnaly {
     await clienat.close()
   }
}

main().catch(console.error);
```
### Hapus satu
menghapus satu mahasiswa berdasarkan NIM
```
await col.deleteOne({ nim: '1324' });
```

### Hapus banyak
menghapus semua yang berstatus lulus
```
await col.deleteMany({ status: 'Lulus' });

### Pakai operator
menghapus angkatan sebelum 2015
```
await col.deleteMany({ .angkatan: { $lt: 2018 } });

### Awalan huruf
menghapus nama berawalan X
```
await col.deleteMany({ status: 'keluar' });
console.log(hasil.deletedCount);
```

### Hitung yang terhapus
menampilkan jumlah dokumen yang terhapus
```
const hasil = await col.deleteMany({ status: 'keluar' });
console.log(hasil.deletedCount);
```

## Security and Privacy

Filter kosong {} pada deleteMany() menghapus semua dokumen. Cek dulu dengan find(), batasi hak akses akun, dan siapkan backup. Pastikan input pengguna bertipe yang diharapkan (misalnya string) sebelum dipakai di filter, agar operator seperti $ne tidak bisa disisipkan (NoSQL injection).

## Technical Summary
Operasi delete mengembalikan objek hasil berisi `acknowledged` dan `deletedCount`.

## Spesifications

Memakai MongoDB Node.js Driver resmi (paket `mongodb`, dipasang dengan `npm install mongodb)`.

## Compability

| Teknologi | Keterangan |
|-----------|------------|
| drive versi 4 kebawah | mendukung callback (seperti w3school) |
| drive versi 6 | memerlukan node,js 16.20.1 (lebih baru) |

## Reference

- ref 1: W3Schools. (n.d.). Node.js MongoDB delete. https://www.w3schools.com/nodejs/nodejs_mongodb_delete.asp
- ref 2: MongoDB. (n.d.). Upgrade driver versions. MongoDB Node.js Driver. https://www.mongodb.com/docs/drivers/node/current/upgrade/


