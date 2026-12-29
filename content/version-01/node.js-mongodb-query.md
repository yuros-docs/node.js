---
date: 2026-12-24T09:00:00+07:00
title: "Node.js MongoDB Query"
group: Node js
sorts: 64
terms: "framework"
owner: ALIFIA BUNGA HUMAIRA
description: "Menyaring data dengan filter"
---

## General
Query adalah objek filter yang menentukan dokumen mana yang diambil.

## Attribute
- filter: objek syarat, misal `{prodi: "akuntansi"}
- `$gt`, `$gte`: lebih besar, lebih kecil sama dengan
- `$lt`, `$lte`: lebih kecil, lebih kecil sama dengan
- `$in`: salah saru dari daftar nilai
- `$or`: salah satu syarat terpenuhi
- reguler expression: mencocokan pola teks

## Example
Semua contoh memakai kode ini:
```
const { MongoClient } = require('mongodb');
const client = new MongoClient('mongodb://127.0.0.1:27017');

async function main() {
  try {
    await client.connect();
    const col = client.db('kampus').collection('mahasiswa');
    // contoh
  } finally {
    await client.close();
  }
}

main().catch(console.error);
```

### Sama dengan
```
console.log(await col.find({ prodi: 'akuntansi' }).toArray());
```

### Lebih dari sama dengan
```
console.log(await col.find({ ipk: {$gte: 3.5 } }).toArray());
```

### Salah satu nilai
```
console.log(await col.find({ angkatan: { $in: [2022, 2023] } }).toArray());
```

### Awalan huruf
```
console.log(await col.find({ nama: /^A/ }).toArray());
```

### Atau
```
console.log(await col.find({ $or: [{ prodi: 'manajeman' }, {ipk: {$gt: 3.5 } }] }).toArray());
```
## Security and Privacy

Pastikan input pengguna bertipe yang diharapkan (misalnya string) sebelum dipakai di filter, agar operator seperti $ne tidak bisa disisipkan (NoSQL injection).

## Technical Summary

Filter dikirim ke server dan dicocokkan dengan setiap dokumen kandidat. Index membantu mempercepat pencarian.

## Spesifications

Memakai MongoDB Node.js Driver resmi (paket mongodb, dipasang dengan npm install mongodb).

## Compability

| Teknologi | Keterangan |
|-----------|------------|
| Driver versi 4 ke bawah | mendukung callback (seperti w3school) |
| driver versi 6 | butuh node.jsc 16.20.1 (leih baru) |

## Reference

list of reference for documentation compilation, Use APA Style of citation
- ref 1: W3Schools. (n.d.). Node.js MongoDB query. https://www.w3schools.com/nodejs/nodejs_mongodb_query.asp
- ref 2: MongoDB. (n.d.). Upgrade driver versions. MongoDB Node.js Driver. https://www.mongodb.com/docs/drivers/node/current/upgrade/
