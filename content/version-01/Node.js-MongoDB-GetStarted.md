---
date: 28-12-2026
title: "MongoDB Get Started"
group: "MongoDB"
sorts: 4
terms: "programing"
owner: Nabila Zahra
description: "Dokumentasi dasar cara memulai MongoDB dengan Node.js, mulai dari instalasi driver hingga koneksi lokal dan MongoDB Atlas."
---

## General

Node.js dapat digunakan untuk membuat aplikasi berbasis *database*. **MongoDB** adalah salah satu *database* NoSQL yang populer. Untuk mencobanya, MongoDB dapat diinstal di komputer lokal atau digunakan melalui **MongoDB Atlas**. Agar Node.js bisa berkomunikasi dengan MongoDB, pasang *driver* resminya (`mongodb`).

**Kode Koneksi (`connection.js`):** File ini dipakai bersama oleh contoh-contoh berikut agar kode koneksi tidak perlu ditulis berulang.

```javascript
const { MongoClient } = require("mongodb");
const url = "mongodb://127.0.0.1:27017";

async function run(task) {
  const client = new MongoClient(url);
  try {
    await client.connect();
    await task(client);
  } catch (err) {
    console.error("Failed:", err.message);
  } finally {
    await client.close();
  }
}

module.exports = run;
```

## Attribute

| Atribut | Deskripsi |
| :--- | :--- |
| **`MongoClient`** | Kelas utama dari *driver* resmi `mongodb` untuk terhubung ke server MongoDB. |
| **Connection URI (`url`)** | Alamat koneksi menuju server MongoDB lokal (`mongodb://127.0.0.1:27017`) atau cloud Atlas. |
| **`MONGODB_URI`** | Variabel lingkungan (*environment variable*) untuk menyimpan alamat koneksi Atlas dengan aman. |
| **`client.connect()`** | *Method* asinkron untuk membuka koneksi ke server MongoDB. |
| **`client.close()`** | *Method* untuk menutup koneksi setelah tugas selesai dijalankan (biasanya di blok `finally`). |

## Example

Berikut adalah contoh langkah-langkah memulai dan menguji koneksi MongoDB menggunakan Node.js.

### code snipet 1

**Memasang Driver** — Membuat proyek baru dan mengunduh paket `mongodb`.

```bash
npm init -y
npm install mongodb
```

### code snipet 2

**Membuat Modul** — Memastikan *driver* sudah terpasang dan dapat dipanggil.

```javascript
const { MongoClient } = require("mongodb");
console.log(typeof MongoClient); // function
```

### code snipet 3

**Menguji Koneksi via `connection.js`** — Jika server aktif, pesan berhasil akan tampil.

```javascript
const run = require("./connection");

run(async () => {
  console.log("Connected to MongoDB!");
});
```

### code snipet 4

**Mengetes Koneksi dengan Ping** — Server yang baik akan membalas `{ ok: 1 }`.

```javascript
const run = require("./connection");

run(async (client) => {
  const result = await client.db("admin").command({ ping: 1 });
  console.log(result);
});
```

### code snipet 5

**Terhubung ke MongoDB Atlas** — Alamat koneksi diambil dari variabel lingkungan `MONGODB_URI` agar kata sandi tidak tertulis di kode.

```javascript
const { MongoClient } = require("mongodb");

async function main() {
  const client = new MongoClient(process.env.MONGODB_URI);
  try {
    await client.connect();
    console.log("Connected to Atlas!");
  } finally {
    await client.close();
  }
}

main().catch(console.error);
```

## Security and Privacy

* **Gunakan Environment Variable:** Simpan URI koneksi MongoDB Atlas (yang memuat *username* dan *password*) di variabel lingkungan `MONGODB_URI`, bukan di-*hardcode* di dalam file kode.
* **Penutupan Koneksi:** Selalu panggil `await client.close()` di dalam blok `finally` agar koneksi tidak menggantung dan membebani server.

## Technical Summary

* **Arsitektur:** Menggunakan pola *async/await* dengan fungsi pembantu (`connection.js`) agar kode koneksi reusable.
* **Pemeriksaan Status:** Perintah `command({ ping: 1 })` pada *database* `admin` digunakan untuk memastikan server aktif dan merespons.

## Spesifications

* **Database Engine:** MongoDB (NoSQL / Document-Oriented)
* **Runtime:** Node.js
* **Driver:** `mongodb` (Node.js official driver via `npm`)
* **Protokol Default Lokal:** `mongodb://127.0.0.1:27017`

## Compability

| Teknologi / Platform | Dukungan | Keterangan |
| :--- | :--- | :--- |
| **MongoDB Local (Community Server)** | Kompatibel Penuh | Dapat dijalankan di Windows, macOS, dan Linux. |
| **MongoDB Atlas (Cloud)** | Kompatibel Penuh | Mendukung koneksi cloud menggunakan `MONGODB_URI`. |
| **Node.js (npm)** | Kompatibel Penuh | Terintegrasi melalui paket resmi `mongodb`. |
| **VS Code / Terminal** | Kompatibel Penuh | Dapat dijalankan langsung dengan perintah `node <file>.js`. |

## Reference

- MongoDB. (2026). *Node.js Driver Quick Start*. https://www.mongodb.com/docs/drivers/node/current/quick-start/
- W3Schools. (2026). *Node.js MongoDB Get Started*. https://www.w3schools.com/nodejs/nodejs_mongodb.asp
