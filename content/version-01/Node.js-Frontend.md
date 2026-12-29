---
date: 2026-12-25 10:020:00 +0700
title: "Node.js with Frontend"
group: "Node.js"
sorts: 46
terms: "framework"
owner: Shanaya Maudy Ayunda
description: "Menghubungkan backend Node.js dengan framework frontend JavaScript."
---

## General

Node.js dapat digunakan sebagai backend, sedangkan framework atau library JavaScript digunakan untuk membuat tampilan frontend. Backend bertugas mengolah data dan menyediakan API, sementara frontend menampilkan data tersebut kepada pengguna. Keduanya dapat berkomunikasi melalui HTTP dengan format data seperti JSON.

Salah satu pola yang umum adalah API-first architecture. Pada pola ini, backend Node.js menyediakan REST API atau GraphQL API, lalu frontend mengambil data dari API tersebut. Node.js juga dapat digunakan dalam pendekatan server-side rendering (SSR), misalnya melalui Next.js, agar halaman awal dirender di server. Ada pula pendekatan micro-frontends, yaitu beberapa bagian frontend dikembangkan sebagai aplikasi terpisah tetapi ditampilkan sebagai satu pengalaman.

Frontend dapat dibuat dengan React, Angular, Vue, atau Svelte. React menggunakan komponen dan Virtual DOM; Angular menyediakan struktur framework lengkap dan HttpClient; Vue dikenal sebagai framework progresif; sedangkan Svelte mengompilasi komponen saat proses build. Pada proyek full-stack, penting untuk mengatur CORS, validasi input, struktur folder, versi API, keamanan, dan proses deployment.

## Attribute

- `Express`: framework Node.js untuk menyediakan endpoint API.
- `fetch()`: fungsi frontend untuk mengambil data dari API.
- `CORS`: aturan yang mengatur permintaan lintas origin.
- `JSON`: format pertukaran data backend dan frontend.
- `HttpClient`: layanan Angular untuk mengirim permintaan HTTP.
- `useEffect`: hook React yang dapat menjalankan proses pengambilan data.

## Example

### 1. Backend Express Menyediakan API

Backend mengirimkan daftar buku dalam bentuk JSON. Endpoint ini bisa dipanggil oleh berbagai frontend.

**Source Code**

```javascript
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

app.get('/api/buku', (req, res) => {
  res.json([
    { id: 1, judul: 'Dasar Ilmu Perpustakaan' },
    { id: 2, judul: 'Pengantar Ilmu Informasi' }
  ]);
});

app.listen(3000, () => console.log('API berjalan di port 3000'));
```

**Output / Hasil:**

```text
Jika `/api/buku` dibuka, server mengirim dua data buku dalam format JSON.
```

**Penjelasan:** Express membuat endpoint `/api/buku`. `res.json()` mengirim data JSON. Pada proyek nyata, batasi origin CORS sesuai alamat frontend.

### 2. Mengambil Data API dengan React

React mengambil data dari backend Node.js menggunakan `fetch()` dan `useEffect`.

**Source Code**

```jsx
import { useEffect, useState } from 'react';

function DaftarBuku() {
  const [buku, setBuku] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/api/buku')
      .then((res) => res.json())
      .then((data) => setBuku(data));
  }, []);

  return (
    <ul>
      {buku.map((item) => <li key={item.id}>{item.judul}</li>)}
    </ul>
  );
}

export default DaftarBuku;
```

**Output / Hasil:**

```text
React menampilkan daftar judul buku yang dikirim backend.
```

**Penjelasan:** `useEffect()` menjalankan permintaan ketika komponen pertama kali ditampilkan. `useState()` menyimpan hasil API, lalu `map()` menampilkan setiap buku.

### 3. Mengambil Data API dengan Vue

Vue menggunakan `fetch()` untuk meminta data dari backend.

**Source Code**

```html
<script setup>
import { ref, onMounted } from 'vue';

const buku = ref([]);

onMounted(async () => {
  const response = await fetch('http://localhost:3000/api/buku');
  buku.value = await response.json();
});
</script>

<template>
  <ul>
    <li v-for="item in buku" :key="item.id">
      {{ item.judul }}
    </li>
  </ul>
</template>
```

**Output / Hasil:**

```text
Daftar judul buku muncul pada halaman Vue setelah data diterima dari API.
```

**Penjelasan:** `onMounted()` menjalankan kode setelah komponen dipasang. `ref()` menyimpan data reaktif, sedangkan `v-for` mengulang data untuk ditampilkan.

### 4. Mengambil Data API dengan Angular

Angular dapat menggunakan HttpClient untuk berkomunikasi dengan API Node.js.

**Source Code**

```typescript
// buku.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class BukuService {
  constructor(private http: HttpClient) {}

  ambilBuku() {
    return this.http.get('http://localhost:3000/api/buku');
  }
}

// Di component:
// this.bukuService.ambilBuku().subscribe(data => {
//   this.buku = data;
// });
```

**Output / Hasil:**

```text
Service mengirim GET request ke `/api/buku` dan menerima data dari server.
```

**Penjelasan:** `HttpClient` adalah layanan Angular untuk melakukan permintaan HTTP. Pastikan HttpClient sudah disediakan pada konfigurasi aplikasi sesuai versi Angular.

### 5. Mengambil Data API dengan Svelte

Svelte dapat mengambil data dari backend ketika komponen dibuat.

**Source Code**

```html
<script>
  let buku = [];

  async function ambilBuku() {
    const response = await fetch('http://localhost:3000/api/buku');
    buku = await response.json();
  }

  ambilBuku();
</script>

<h2>Daftar Buku</h2>
<ul>
  {#each buku as item (item.id)}
    <li>{item.judul}</li>
  {/each}
</ul>
```

**Output / Hasil:**

```text
Svelte menampilkan judul buku dari data JSON yang dikirim backend.
```

**Penjelasan:** Fungsi `ambilBuku()` meminta data ke API. Variabel `buku` diperbarui setelah respons diterima, lalu blok `{#each}` menampilkan setiap data.

## Security and Privacy

Ketika frontend berkomunikasi dengan backend Node.js, data dikirim melalui API. Karena itu, data yang dikirim perlu diperhatikan agar tidak mudah diakses oleh pihak yang tidak berhak. Penggunaan HTTPS, pengaturan CORS, dan validasi data dapat membantu menjaga keamanan komunikasi antara frontend dan backend.

## Technical Summary

Node.js dapat digunakan sebagai backend yang menyediakan API untuk frontend. Framework seperti React, Vue, Angular, dan Svelte dapat mengambil data dari backend tersebut untuk ditampilkan kepada pengguna.

## Compability

Node.js dapat digunakan sebagai backend yang menyediakan API untuk frontend. Framework seperti React, Vue, Angular, dan Svelte dapat mengambil data dari backend tersebut untuk ditampilkan kepada pengguna.

## Reference

W3Schools Online Web Tutorials. (n.d.). W3Schools. Retrieved 27 December 2026, from https://www.w3schools.com/nodejs/nodejs_frontend.asp


