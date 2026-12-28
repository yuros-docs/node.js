---
date: 2026-12-27
title: "Node.js API Aunthentication"
group: "Node.js"
sorts: 1
terms: "programing"
owner: Shanaya Maudy Ayunda
description: "Memahami autentikasi dan keamanan API pada aplikasi Node.js."
---

## General

Autentikasi API adalah proses untuk memeriksa identitas pengguna atau aplikasi yang meminta akses ke API Node.js. Tujuannya supaya server dapat membedakan permintaan yang boleh masuk dan yang tidak boleh masuk. Dengan autentikasi, data dan fitur tertentu tidak langsung terbuka untuk semua orang.

Beberapa metode autentikasi yang umum digunakan adalah Session-based, JWT atau token-based, API keys, OAuth 2.0, Basic Authentication, dan MFA. Session-based menyimpan informasi sesi di server dan biasanya mengirim ID sesi melalui cookie. JWT menggunakan token yang dikirim klien pada header Authorization. API key memakai kunci khusus untuk mengenali aplikasi pemanggil. OAuth 2.0 digunakan untuk memberikan akses melalui penyedia identitas atau layanan pihak ketiga. Basic Authentication mengirim username dan password yang di-encode dengan Base64, sedangkan MFA menambahkan langkah verifikasi lain selain password.

Autentikasi perlu didukung praktik keamanan, misalnya memakai HTTPS, melakukan hashing password dengan bcrypt atau Argon2, membatasi percobaan login, memvalidasi input, dan menjaga token atau kunci rahasia agar tidak bocor. Base64 bukan enkripsi, sehingga Basic Authentication harus digunakan melalui HTTPS.

## Attribute

- `Authorization`: header untuk mengirim token autentikasi.
- `Bearer`: skema yang umum digunakan untuk mengirim JWT.
- `bcrypt`: library untuk hashing dan pemeriksaan password.
- `express-session`: middleware untuk mengelola sesi pada Express.
- `express-rate-limit`: middleware untuk membatasi jumlah permintaan.
- `process.env`: tempat membaca konfigurasi rahasia dari environment variable.

## Example

### 1. Membuat Middleware API Key

Server memeriksa API key sebelum memberikan akses ke endpoint.

**Source Code**

```javascript
const express = require('express');
const app = express();

const API_KEY = process.env.API_KEY || 'kunci-latihan';

function cekApiKey(req, res, next) {
  const key = req.header('x-api-key');
  if (key !== API_KEY) {
    return res.status(401).json({ pesan: 'API key tidak valid' });
  }
  next();
}

app.get('/api/data', cekApiKey, (req, res) => {
  res.json({ pesan: 'Akses diterima' });
});

app.listen(3000, () => console.log('Server berjalan'));
```

**Output / Hasil:**

```text
Jika header `x-api-key` sesuai, server mengirim `Akses diterima`. Jika tidak sesuai, server mengirim status 401.
```

**Penjelasan:** Middleware `cekApiKey` memeriksa header sebelum endpoint dijalankan. Untuk aplikasi sungguhan, simpan key di environment variable dan jangan menuliskannya langsung di kode.

### 2. Membuat dan Memeriksa JWT

Contoh ini menunjukkan pembuatan token setelah login dan pemeriksaan token pada endpoint.

**Source Code**

```javascript
const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();

app.use(express.json());
const SECRET = process.env.JWT_SECRET || 'secret-latihan';

app.post('/login', (req, res) => {
  const token = jwt.sign(
    { userId: 12, role: 'anggota' },
    SECRET,
    { expiresIn: '15m' }
  );
  res.json({ token });
});

function autentikasi(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.sendStatus(401);

  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.sendStatus(403);
  }
}

app.get('/profil', autentikasi, (req, res) => {
  res.json({ pengguna: req.user });
});

app.listen(3000);
```

**Output / Hasil:**

```text
POST `/login` mengembalikan token. Token dikirim sebagai `Authorization: Bearer <token>` untuk membuka GET `/profil`.
```

**Penjelasan:** `jwt.sign()` membuat token yang memiliki masa berlaku. Middleware memeriksa token dengan `jwt.verify()`. Gunakan secret yang kuat dan simpan di environment variable.

### 3. Melakukan Hash Password dengan bcrypt

Password tidak disimpan sebagai teks biasa. Contoh ini menunjukkan proses hash dan pengecekan password.

**Source Code**

```javascript
const bcrypt = require('bcrypt');

async function latihanPassword() {
  const password = 'contohPassword123';
  const hash = await bcrypt.hash(password, 10);

  console.log('Hash berhasil dibuat');
  const cocok = await bcrypt.compare('contohPassword123', hash);
  console.log('Password cocok:', cocok);
}

latihanPassword();
```

**Output / Hasil:**

```text
Hash berhasil dibuat
Password cocok: true
```

**Penjelasan:** `bcrypt.hash()` mengubah password menjadi hash. Saat login, `bcrypt.compare()` membandingkan password yang dimasukkan dengan hash yang tersimpan.

### 4. Membuat Session Login

Contoh sederhana session-based authentication menggunakan Express Session.

**Source Code**

```javascript
const express = require('express');
const session = require('express-session');
const app = express();

app.use(session({
  secret: process.env.SESSION_SECRET || 'rahasia-latihan',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, secure: false }
}));

app.post('/login', (req, res) => {
  req.session.user = 'anggota';
  res.send('Login berhasil');
});

app.get('/akun', (req, res) => {
  if (!req.session.user) return res.sendStatus(401);
  res.send('Halo, ' + req.session.user);
});

app.post('/logout', (req, res) => {
  req.session.destroy(() => res.send('Logout berhasil'));
});

app.listen(3000);
```

**Output / Hasil:**

```text
Setelah POST `/login`, GET `/akun` menampilkan `Halo, anggota`. Setelah POST `/logout`, akses `/akun` ditolak.
```

**Penjelasan:** Server menyimpan data sesi dan browser menyimpan cookie ID sesi. Contoh ini untuk latihan lokal; pada produksi gunakan HTTPS, cookie secure, secret kuat, dan session store yang sesuai.

### 5. Membatasi Percobaan Permintaan

Rate limiting membantu mengurangi permintaan berulang yang terlalu banyak ke endpoint.

**Source Code**

```javascript
const express = require('express');
const rateLimit = require('express-rate-limit');
const app = express();

const batasPermintaan = rateLimit({
  windowMs: 60 * 1000,
  limit: 5,
  message: { pesan: 'Terlalu banyak permintaan, coba lagi nanti' }
});

app.use('/api/', batasPermintaan);

app.get('/api/informasi', (req, res) => {
  res.json({ pesan: 'Informasi API' });
});

app.listen(3000);
```

**Output / Hasil:**

```text
Lima permintaan dalam satu menit diizinkan sesuai pengaturan contoh. Permintaan berikutnya dalam rentang tersebut menerima pesan pembatasan.
```

**Penjelasan:** `windowMs` menentukan rentang waktu, sedangkan `limit` menentukan jumlah permintaan maksimum. Sesuaikan batas dengan kebutuhan aplikasi.

## Security and Privacy

Autentikasi API berhubungan langsung dengan keamanan karena digunakan untuk membatasi siapa saja yang boleh mengakses suatu layanan. Jika token, password, atau API key diketahui orang lain, akun dan data yang dilindungi bisa disalahgunakan. Karena itu, informasi tersebut perlu disimpan dengan aman. Password juga sebaiknya disimpan dalam bentuk hash, bukan teks biasa.

## Technical Summary

Autentikasi pada Node.js dapat dilakukan dengan beberapa cara, seperti API Key, JWT, Session, dan password hashing. Setiap metode memiliki cara kerja yang berbeda, tetapi tujuannya sama, yaitu memastikan permintaan yang masuk berasal dari pengguna atau aplikasi yang memiliki izin.

## Compability

Autentikasi API pada Node.js dapat digunakan bersama framework seperti Express.js. Sistem ini juga dapat dihubungkan dengan frontend seperti React, Vue, Angular, dan Svelte. JWT maupun Session dapat digunakan untuk mengatur akses antara frontend dan backend.

## Reference

W3Schools Online Web Tutorials. (n.d.). W3Schools. Retrieved 27 December 2026, from https://www.w3schools.com/ 


