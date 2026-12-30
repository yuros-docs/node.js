---
date: 2026-12-24T09:00:00+07:00
title: "Node.js MongoDB Sort"
group: Node. js
sorts: 65
terms: "programing"
owner: Alifia Bunga Humaira
description: "Mengurutkan hasil data"
---

## General
Sort dipakai untuk mengurutkan hasil pencarian

## Attribute
- `sort()`: menerima objek urutan
- `1`: menaik (ascending)
- `-1`: menurun (descending)
- Beberapa field: diurutkan sesuai urutan penulisan

## Example
Semua contoh memakai kode dasar ini.
```
const { MongoClient } = require('mongodb');
const client =new MongoClient('mongodb://127.0.0.1:27017')

async function main() {
  try {
     await client.connect();
     const col = client.db('kampus')collection('mahasiswwa');
     // contoh
  } finnaly {
    await clieant.close();
  }
}

main().catch(console.error);
```

### Nama A ke Z
urutan abjad
```
console.log(await col.find().sort({ nama: 1 }).toArray());
```

### Nama Z ke A
urutan abjad terbalik
```
console.log(await col.find().sort({ nama: -1 }).toArray());
```

### IPK Tertinggi
IPK tertinggi di atas
```
console.log(await col.find().sort({ ipk: -1 }).toArray());

### Dua field
urutan prodi, lalu IPK tertinggi
```
console.log(await col.find().sort({ prodi: 1, ipk: -1 }).toArray());
```
### Lima teratas
Lima IPK tertinggi
```
console.log(await col.find().sort({ ipk: -1 }).limit(3).toArray());
```

## Security and Privacy

Daftar peringkat bisa membuka data pribadi, jadi tampilkan hanya field yang perlu. Jangan menerima nama field sort langsung dari pengguna tanpa daftar yang diizinkan.

## Technical Summary
Pengurutan dilakukan di server. Index pada field yang diurutkan membuat proses lebih efisien.


## Spesifications

Memakai MongoDB Node.js Driver resmi (paket mongodb, dipasang dengan npm install mongodb).

## Compability

| Teknologi | Keterangan |
|-----------|------------|
| driver versi 4 ke bawah | mendukung callback (seperti w3school) |
| driver versi 6 | butuh node.js 1620.1 (lebih baru) |

## Reference

list of reference for documentation compilation, Use APA Style of citation
- ref 1: W3Schools. (n.d.). Node.js MongoDB sort. https://www.w3schools.com/nodejs/nodejs_mongodb_sort.asp
- ref 2: MongoDB. (n.d.). Upgrade driver versions. MongoDB Node.js Driver. https://www.mongodb.com/docs/drivers/node/current/upgrade/
