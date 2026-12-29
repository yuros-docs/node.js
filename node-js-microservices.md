---
date: 2026-12-29T09:00:00+07:00
title: "Node.js Microservices"
group: "Node.js"
sorts: 93
terms: "programing"
owner: Dimas Adikara Syamsuddin
description: "Penjelasan dan contoh dari Node.js Microservices."
---

## General

**Microservices** adalah gaya arsitektur perangkat lunak yang menyusun sebuah aplikasi besar menjadi kumpulan layanan-layanan kecil yang saling terpisah (*loosely coupled*). Berbeda dengan arsitektur **monolitik** yang menggabungkan seluruh fitur dalam satu basis kode (*codebase*) tunggal, arsitektur *microservices* memecah aplikasi berdasarkan fungsi bisnisnya masing-masing.

Setiap layanan (*service*) dalam arsitektur ini memiliki karakteristik mandiri: fokus pada satu kapabilitas bisnis tertentu, dapat di-*deploy* secara terpisah, dapat diskalakan (*scalable*) secara independen, bahkan dapat dibangun menggunakan bahasa pemrograman maupun jenis basis data yang berbeda-beda. Node.js sangat cocok untuk membangun *microservices* karena sifatnya yang ringan, cepat, serta mendukung pemrosesan *non-blocking I/O* yang ideal untuk komunikasi jaringan antar-layanan.

## Attribute

Beberapa komponen, konsep, dan karakteristik utama dalam penerapan *Node.js Microservices* meliputi:

* **Tanggung Jawab Tunggal (*Single Business Capability*):** Setiap layanan hanya menangani satu domain spesifik, misalnya layanan khusus pengguna (*User Service*), layanan produk (*Product Service*), atau layanan pembayaran (*Payment Service*).
* **Deployment & Skalabilitas Independen:** Pembaruan atau penambahan kapasitas server dapat dilakukan pada satu layanan tertentu tanpa harus mematikan atau membangun ulang keseluruhan aplikasi.
* **API Gateway:** Pintu gerbang tunggal yang menerima seluruh permintaan dari klien (*frontend*), lalu meneruskannya ke *microservice* yang sesuai.
* **Komunikasi Antar-Layanan:** Layanan dapat berkomunikasi secara **sinkron** (melalui HTTP/REST API atau gRPC) maupun **asinkron** (menggunakan *message broker* seperti RabbitMQ atau Kafka).
* **Basis Data Terpisah (*Database per Service*):** Setiap layanan umumnya mengelola penyimpanannya sendiri agar tidak saling bergantung secara langsung pada skema tabel layanan lain.
* **Ketahanan (*Resilience*):** Kegagalan pada satu layanan kecil tidak langsung melumpuhkan seluruh sistem aplikasi.

## Example

Berikut adalah lima contoh implementasi *Microservices* sederhana di Node.js dengan peran yang berbeda-beda.

### code snipet 1

**Layanan Pengguna (*User Service*) Sederhana dengan Express**

```javascript
const express = require('express');
const app = express();

const users = [
  { id: 1, nama: 'Budi' },
  { id: 2, nama: 'Siti' }
];

app.get('/users', (req, res) => {
  res.json(users);
});

app.listen(3001, () => {
  console.log('User Service berjalan di port 3001');
});
```

### code snipet 2

**Layanan Produk (*Product Service*) Sederhana dengan Express**

```javascript
const express = require('express');
const app = express();

const products = [
  { id: 101, nama: 'Buku Catatan', harga: 15000 },
  { id: 102, nama: 'Pulpen Gel', harga: 5000 }
];

app.get('/products', (req, res) => {
  res.json(products);
});

app.listen(3002, () => {
  console.log('Product Service berjalan di port 3002');
});
```

### code snipet 3

**API Gateway Sederhana untuk Meneruskan Permintaan**

```javascript
const express = require('express');
const app = express();

app.get('/api/users', async (req, res) => {
  const response = await fetch('http://localhost:3001/users');
  const data = await response.json();
  res.json(data);
});

app.get('/api/products', async (req, res) => {
  const response = await fetch('http://localhost:3002/products');
  const data = await response.json();
  res.json(data);
});

app.listen(3000, () => {
  console.log('API Gateway berjalan di port 3000');
});
```

### code snipet 4

**Endpoint *Health Check* untuk Memantau Kondisi Layanan**

```javascript
const express = require('express');
const app = express();

app.get('/health', (req, res) => {
  res.status(200).json({
    service: 'Order Service',
    status: 'OK',
    uptime: process.uptime()
  });
});

app.listen(3003, () => {
  console.log('Order Service berjalan di port 3003');
});
```

### code snipet 5

**Simulasi Komunikasi Asinkron Berbasis *Event* dengan `EventEmitter`**

```javascript
const EventEmitter = require('events');
const eventBus = new EventEmitter();

// Layanan Notifikasi mendengarkan event
eventBus.on('pesananDibuat', (data) => {
  console.log(`Mengirim email konfirmasi untuk pesanan #${data.id} milik ${data.pembeli}`);
});

// Layanan Pesanan memicu event
function buatPesanan(id, pembeli) {
  console.log(`Pesanan #${id} berhasil disimpan.`);
  eventBus.emit('pesananDibuat', { id, pembeli });
}

buatPesanan(501, 'Dimas');
```

## Security and Privacy

Karena aplikasi *microservices* terdiri dari banyak layanan yang saling berkomunikasi melalui jaringan, aspek keamanan dan privasi memerlukan perhatian khusus:

* **Autentikasi Terpusat di API Gateway:** Gunakan standar seperti **JWT (JSON Web Tokens)** atau **OAuth 2.0** di lapisan API Gateway untuk memverifikasi identitas pengguna sebelum permintaan diteruskan ke layanan internal.
* **Enkripsi Komunikasi Internal (TLS/mTLS):** Pastikan lalu lintas data antar-layanan dienkripsi agar data sensitif tidak dapat disadap di dalam jaringan internal.
* **Isolasi Data dan Hak Akses Minimal:** Setiap layanan hanya boleh mengakses basis data miliknya sendiri dan menggunakan kredensial dengan hak akses seminimal mungkin (*Principle of Least Privilege*).
* **Pembatasan Laju (*Rate Limiting*):** Terapkan *rate limiting* pada API Gateway untuk melindungi layanan dari serangan *Denial of Service* (DoS) atau lonjakan permintaan yang tidak wajar.

## Technical Summary

Secara teknis, peralihan dari arsitektur monolitik ke *microservices* mengubah pemanggilan fungsi di dalam memori menjadi komunikasi lintas jaringan:

1. **Event-Driven & Non-Blocking:** Arsitektur *event loop* pada Node.js memungkinkan setiap *microservice* menangani ribuan permintaan jaringan secara bersamaan dengan konsumsi memori yang relatif kecil.
2. **Kontainerisasi & Orkestrasi:** Di lingkungan produksi, setiap *microservice* umumnya dibungkus ke dalam kontainer menggunakan **Docker** dan dikelola secara otomatis (skalabilitas, pemulihan otomatis, dan *load balancing*) menggunakan **Kubernetes**.
3. **Observabilitas:** Karena satu permintaan pengguna dapat melintasi beberapa layanan, pencatatan terpusat (*centralized logging*) dan pelacakan terdistribusi (*distributed tracing*) sangat diperlukan untuk proses *debugging*.

## Spesifications

* **Kategori Teknologi:** Arsitektur Perangkat Lunak Terdistribusi (*Distributed Systems*) & Backend Node.js.
* **Runtime Utama:** Node.js (mendukung `fetch` bawaan sejak Node.js v18+).
* **Protokol Komunikasi:** HTTP/HTTPS (REST API), gRPC, WebSockets, AMQP (RabbitMQ), dan Kafka.
* **Format Pertukaran Data:** JSON (paling umum pada Node.js) atau Protocol Buffers (untuk gRPC).
* **Framework Pendukung:** Express.js, Fastify, NestJS, dan Moleculer.

## Compability

Tabel berikut merangkum perbandingan antara arsitektur **Monolitik** dan **Microservices** serta kompatibilitas teknologi pendukungnya:

| Aspek | Arsitektur Monolitik | Arsitektur Microservices | Catatan pada Node.js |
| :--- | :--- | :--- | :--- |
| **Struktur Kode** | Satu basis kode tunggal (*unified codebase*) | Banyak layanan kecil yang terpisah | Cocok dipadukan dengan *monorepo* atau repositori terpisah. |
| **Deployment** | Seluruh aplikasi di-*deploy* bersamaan | Setiap layanan di-*deploy* secara mandiri | Sangat efisien bila dibungkus dengan kontainer **Docker**. |
| **Skalabilitas** | Harus menskalakan keseluruhan aplikasi | Dapat menskalakan layanan tertentu saja | Dapat dikelola otomatis menggunakan **Kubernetes**. |
| **Teknologi & Basis Data** | Umumnya seragam dalam satu proyek | Fleksibel (bisa beda bahasa dan DBMS) | Layanan Node.js dapat terhubung ke MongoDB, PostgreSQL, atau Redis secara terpisah. |
| **Ketahanan (*Resilience*)** | Satu *bug* fatal dapat menjatuhkan seluruh sistem | Kegagalan terisolasi pada satu layanan saja | Didukung pola *health check* dan *circuit breaker*. |

## Reference

- W3Schools. (2026). *Node.js Microservices*. W3Schools Online Web Tutorials. https://www.w3schools.com/nodejs/nodejs_microservices.asp
