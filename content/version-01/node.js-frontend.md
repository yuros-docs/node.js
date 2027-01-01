---
date: 2026-12-25T09:00:00+07:00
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

app.listen(8080, () => {
  console.log('Server running on port 8080');
});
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
import { useState, useEffect } from 'react';

function App() {
  const [buku, setBuku] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8080/api/buku')
      .then(res => res.json())
      .then(data => {
        setBuku(data);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      {loading ? 'Loading...' : (
        <ul>{buku.map(item => <li key={item.id}>{item.judul}</li>)}</ul>
      )}
    </div>
  );
}

export default App;
```

**Output / Hasil:**

```text
React menampilkan daftar judul buku yang dikirim backend.
```

**Penjelasan:** `useEffect()` mengambil data saat komponen pertama kali tampil. State `loading` menampilkan status sebelum data diterima.

### 3. Mengambil Data API dengan Vue

Vue menggunakan `fetch()` untuk meminta data dari backend.

**Source Code**

```html
<template>
  <div>
    <h2>Daftar Buku</h2>
    <div v-if="loading">Loading...</div>
    <ul v-else>
      <li v-for="item in buku" :key="item.id">{{ item.judul }}</li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return { buku: [], loading: true };
  },
  created() {
    fetch('http://localhost:8080/api/buku')
      .then(response => response.json())
      .then(data => {
        this.buku = data;
        this.loading = false;
      });
  }
};
</script>
```

**Output / Hasil:**

```text
Daftar judul buku muncul pada halaman Vue setelah data diterima dari API.
```

**Penjelasan:** `data()` menyimpan state, `created()` mengambil data, dan `v-for` menampilkannya.

### 4. Mengambil Data API dengan Angular

Angular dapat menggunakan HttpClient untuk berkomunikasi dengan API Node.js.

**Source Code**

```typescript
// buku.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface Buku {
  id: number;
  judul: string;
}

@Injectable({
  providedIn: 'root'
})
export class BukuService {
  private apiUrl = 'http://localhost:8080/api/buku';

  constructor(private http: HttpClient) { }

  getBuku(): Observable<Buku[]> {
    return this.http.get<Buku[]>(this.apiUrl);
  }
}
```

**Output / Hasil:**

```text
Service mengirim GET request ke `/api/buku` dan menerima data dari server.
```

**Penjelasan:** Service mengembalikan `Observable<Buku[]>` yang dapat di-*subscribe* oleh komponen. `HttpClient` perlu disediakan pada konfigurasi aplikasi.

### 5. Mengambil Data API dengan Svelte

Svelte dapat mengambil data dari backend ketika komponen dibuat.

**Source Code**

```html
<script>
  import { onMount } from 'svelte';
  let buku = [];
  let loading = true;

  onMount(async () => {
    const response = await fetch('http://localhost:8080/api/buku');
    buku = await response.json();
    loading = false;
  });
</script>

<h2>Daftar Buku</h2>
{#if loading}
  <p>Loading...</p>
{:else}
  <ul>
    {#each buku as item (item.id)}
      <li>{item.judul}</li>
    {/each}
  </ul>
{/if}
```

**Output / Hasil:**

```text
Svelte menampilkan judul buku dari data JSON yang dikirim backend.
```

**Penjelasan:** `onMount()` mengambil data setelah komponen dipasang, lalu blok `{#each}` menampilkannya.

## Security and Privacy

| Aspek | Risiko | Langkah Pencegahan |
| --- | --- | --- |
| CORS terbuka | `cors()` tanpa opsi mengizinkan semua origin | Batasi: `cors({ origin: process.env.FRONTEND_URL })` |
| Data dalam perjalanan | Data dapat disadap | Gunakan HTTPS |
| Masukan pengguna | Serangan injeksi atau XSS | Validasi masukan di server |
| Rahasia aplikasi | Kunci di frontend dapat dibaca pengguna | Simpan di server melalui *environment variable* |
| Permintaan berlebihan | Server kewalahan | Terapkan *rate limiting* dan `helmet` |

## Technical Summary

Node.js dapat digunakan sebagai backend yang menyediakan API untuk frontend. Framework seperti React, Vue, Angular, dan Svelte dapat mengambil data dari backend tersebut untuk ditampilkan kepada pengguna.

## Spesifications

| Spesifikasi | Keterangan |
| --- | --- |
| Backend | Node.js dan Express, port 8080 |
| Endpoint | `GET /api/buku` |
| Format data | JSON |
| Paket backend | `express`, `cors` |
| Frontend | React, Vue (Options API), Angular, Svelte |

## Compability

| Teknologi | Dukungan | Keterangan |
| --- | --- | --- |
| React | Didukung | `useState`, `useEffect` |
| Vue | Didukung | Options API |
| Angular | Didukung | `HttpClient` |
| Svelte 4 / 5 | Didukung | Sintaks gaya Svelte 4 (mode *legacy* pada Svelte 5) |

## Reference

W3Schools Online Web Tutorials. (n.d.). W3Schools. Retrieved 27 December 2026, from https://www.w3schools.com/nodejs/nodejs_frontend.asp


