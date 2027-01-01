---
date: 2026-12-28T09:00:00+07:00
title: "Node.js MongoDB Find"
group: Node js
sorts: 63
terms: "framework"
owner: ALIFIA BUNGA HUMAIRA
description: "mengambil data dari collection"
---

## General
Find dipakai untuk mengambil dokumen dari collection, baik satu maupun banyak.

## Attribute
`findOne()`: mengambil satu dokumen pertama yang cocok
`find()`: mengembalikan cursor berisi dokumen yang cocok
`toArray()`: mengubah cursor menjadi array
'projection`: memilih field yang ditampilkan (1 tampil. 0 sembunyi)
`limit()`: membatasi jumlah dokumen
## Example
Semua contoh memakai kode dasar ini.
```
const { MongoClient } = require('mongodb');
const client = new MongoClient('mongodb://127.0.0.1:27017');

async function main() {
  try {
    await client.connect();
    const col = client.db('kampus').collection('mahasiswa');
    // contoh
  } finnaly {
    await client.close();
  }
}

main().catch(console.error);
```
###   Ambil satu data
Menampilkan satu dokumen
```
console.log(await col.findOne());
```

###  Ambil semua data
Menampilkan seluruh dokumen
```
console.log(await col.find().toArray());
```

###  Pilih field
Hanya `nama` yang ditampilkan
```
console.log(await col.find({}, { projection: { _id: 0, nama: 1 } }).toArray());
```

###  Batasi Hasil
Maksimal tiga dokumen
```
console.log(await col.find().limit(3).toArray());
```

###  Baca satu per satu
Cursor dibaca bertahap, hemat memori
```
for await (const m of col.find()) {
  console,log(m.nama);
}
```

## Security and Privacy

Gunakan `projection` agar data pribadi tidak iku terkirim. Pastikan input penggunaan bertipe yang diharapkan (misal string) sebelum dipakai di filter, agar operator seperti `$ne` tidak bisa disisipkan

## Technical Summary
`find()` mengembalikan cursor, sedangkan `findOne()` mengembalikan dokumen atau `null`

## Spesifications

Menggunakan MongoDB Node.js Driver resmi (paket `mongodb`, dipasang dengan `npm install mongodb`

## Compability

| Teknologi | Keterangan |
|-----------|------------|
| Driver versi 4 ke bawah | mendukung callback (seperti w3school) |
| Driver versi 6 | butuh Node.js 16.20.1 (lebih baru) |

## Reference

list of reference for documentation compilation, Use APA Style of citation
- ref 1: W3Schools. (n.d.). *Node.js MongoDB find*. https://www.w3schools.com/nodejs/nodejs_mongodb_find.asp
- ref 2: MongoDB. (n.d.). *Upgrade driver version*. MongoDB Node.js Driver. https://www.mongodb.com/docs/drivers/node/current/upgrade/

