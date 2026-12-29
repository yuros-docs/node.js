---
date: 2026-12-24T09:00:00+07:00
title: "Node.js API Aunthentication"
group: "Node.js"
sorts: 45
terms: "framework"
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

### 1. Session-Based Authentication

Contoh ini menunjukkan cara menggunakan session untuk menyimpan informasi pengguna setelah berhasil login. Session digunakan agar server bisa mengenali pengguna ketika mengakses halaman yang membutuhkan login.

**Source Code**

``` javascript
const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const app = express();

// Parse request bodies
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Configure sessions
app.use(session({
  secret: 'rahasia-aplikasi',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: process.env.NODE_ENV === 'production', maxAge: 24 * 60 * 60 * 1000 }
}));

// Sample user database
const users = [
   { id: 1, username: 'anggota1', password: 'password123' }
];

// Login route
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Find user
  const user = users.find(u => u.username === username &&
u.password === password);

  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // Store user information in session (excluding password)
  req.session.user = {
     id: user.id,
     username: user.username
  };

  res.json({ message: 'Login successful', user: req.session.user });
});

// Protected route
app.get('/profile', (req, res) => {
  // Check if user is logged in
  if (!req.session.user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  res.json({ message: 'Profile accessed', user: req.session.user });
});

// Logout route
app.post('/logout', (req, res) => {
  // Destroy session
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: 'Logout failed' });
    }
    res.json({ message: 'Logout successful' });
  });
});

// Start server
app.listen(8080, () => {
  console.log('Server running on port 8080');
});

```

**Output / Hasil:**

-   Jika username dan password benar, server memberikan pesan
    `Login successful`.
-   Pengguna yang sudah login dapat mengakses `/profile`.
-   Setelah logout, session dihapus sehingga pengguna tidak bisa lagi
    mengakses halaman yang dilindungi.

**Penjelasan:**

Pada contoh ini, informasi pengguna disimpan di dalam session setelah proses login berhasil. Ketika pengguna membuka halaman profil, server akan memeriksa apakah session masih tersedia. Jika session tidak ditemukan, akses akan ditolak. Pengguna dapat mengakhiri session melalui proses logout.

### 2. JWT (Token-Based Authentication)

Contoh ini menunjukkan cara membuat dan memeriksa JSON Web Token (JWT). Token diberikan setelah pengguna berhasil login dan digunakan kembali ketika ingin mengakses halaman yang dilindungi.

**Source Code**

``` javascript
const express = require('express');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.json());

const JWT_SECRET = 'rahasia-jwt-aplikasi';

// Sample user database
const users = [
   { id: 1, username: 'anggota1', password: 'password123', role: 'user' }
];

// Login route - generate token
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Find user
  const user = users.find(u => u.username === username &&
u.password === password);

  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // Create payload for JWT
  const payload = {
     id: user.id,
     username: user.username,
     role: user.role
  };

  // Sign token
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

  res.json({ message: 'Login successful', token });
});

// Middleware for JWT verification
const authenticateJWT = (req, res, next) => {
  // Get auth header - The Authorization header is commonly used to send authentication tokens
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: 'Authorization header missing' });
  }

  // Extract token from "Bearer <token>"
  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Token missing' });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);

    // Attach user to request
    req.user = decoded;

    next();
  } catch (error) {
    return res.status(403).json({ message: 'Invalid or expired token' });
  }
};

// Protected route
app.get('/profile', authenticateJWT, (req, res) => {
  res.json({ message: 'Profile accessed', user: req.user });
});

// Role-based route
app.get('/admin', authenticateJWT, (req, res) => {
  // Check if user has admin role
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access denied: admin role required' });
  }

  res.json({ message: 'Admin panel accessed' });
});

// Start server
app.listen(8080, () => {
  console.log('Server running on port 8080');
});
```

**Output / Hasil:**

-   Jika login berhasil, server memberikan JWT.
-   Token digunakan melalui header `Authorization: Bearer <token>`.
-   Jika token valid, pengguna dapat mengakses `/profile`.
-   Jika token tidak valid atau sudah kedaluwarsa, server menolak
    permintaan.

**Penjelasan:**

JWT digunakan untuk membawa informasi pengguna dalam bentuk token. Token dibuat menggunakan `jwt.sign()` dan diperiksa menggunakan `jwt.verify()`. Dengan begitu, server dapat memeriksa identitas pengguna tanpa harus menyimpan data session seperti pada metode Session-Based.

### 3. API Key Authentication (Menggunakan Header dan Query Parameter)

Contoh ini menunjukkan cara memeriksa API Key yang dikirim melalui header atau query parameter. API Key digunakan untuk mengenali aplikasi yang meminta akses ke API.

**Source Code**

``` javascript
const express = require('express');
const app = express();

// Sample API keys database
const apiKeys = [
   { key: 'api-key-1', owner: 'aplikasi-mobile', permissions: ['read'] },
   { key: 'api-key-2', owner: 'aplikasi-web', permissions: ['read', 'write'] }
];

// Middleware for API key authentication
const authenticateApiKey = (req, res, next) => {
  // Get API key from header or query parameter
  const apiKey = req.headers['x-api-key'] || req.query.api_key;

  if (!apiKey) {
    return res.status(401).json({ message: 'API key missing' });
  }

  // Find API key in database
  const keyData = apiKeys.find(k => k.key === apiKey);

  if (!keyData) {
    return res.status(403).json({ message: 'Invalid API key' });
  }

  // Attach key data to request
  req.apiKeyData = keyData;

  next();
};

// Protected route with API key
app.get('/data', authenticateApiKey, (req, res) => {
  res.json({
    message: 'Data accessed',
    client: req.apiKeyData.owner,
    data: { example: 'Data aplikasi' }
  });
});

// Route requiring specific permission
app.post('/data', authenticateApiKey, (req, res) => {
  // Check if client has write permission
  if (!req.apiKeyData.permissions.includes('write')) {
    return res.status(403).json({ message: 'Insufficient permissions' });
  }

  res.json({ message: 'Data created successfully' });
});

// Start server
app.listen(8080, () => {
  console.log('Server running on port 8080');
});
```

**Output / Hasil:**

-   Jika API Key sesuai, pengguna dapat mengakses data.
-   Jika API Key tidak ditemukan, server memberikan pesan
    `Invalid API key`.
-   Pengguna yang memiliki izin `write` dapat melakukan permintaan untuk
    membuat data.

**Penjelasan:**

Pada contoh ini, API Key diperiksa melalui header `x-api-key` atau query parameter `api_key`. Setelah API Key ditemukan, server akan memeriksa izin yang dimiliki oleh aplikasi tersebut. Jadi, tidak semua aplikasi otomatis mendapatkan akses yang sama.

### 4. API Key Authentication (Menggunakan Middleware dan Map)

Contoh ini menunjukkan penggunaan API Key dengan `Map` sebagai tempat penyimpanan sementara. Setiap API Key memiliki nama aplikasi dan izin tertentu.

**Source Code**

``` javascript
const express = require('express');
const app = express();

// In-memory storage for API keys (use a database in production)
const apiKeys = new Map([
  ['abc123', { name: 'Aplikasi Mobile', permissions: ['read:data'] }],
  ['def456', { name: 'Aplikasi Web', permissions: ['read:data', 'write:data'] }]
]);

// API key authentication middleware
const authenticateApiKey = (req, res, next) => {
  const apiKey = req.headers['x-api-key'] || req.query.apiKey;

  if (!apiKey) {
    return res.status(401).json({
      error: 'API key is required',
      docs: 'https://your-api-docs.com/authentication'
    });
  }

  const keyData = apiKeys.get(apiKey);
  if (!keyData) {
    return res.status(403).json({ error: 'Invalid API key' });
  }

  // Attach key data to request for use in route handlers
  req.apiKey = keyData;
  next();
};

// Protected route using API key
app.get('/api/data', authenticateApiKey, (req, res) => {
  res.json({
    message: 'Access granted',
    client: req.apiKey.name,
    timestamp: new Date().toISOString()
  });
});

// Route to generate a new API key (protected by admin auth in real apps)
app.post('/api/keys', (req, res) => {
  const { name, permissions } = req.body;
  const apiKey = generateApiKey(); // Implement your key generation logic
  apiKeys.set(apiKey, { name, permissions });
  res.status(201).json({ apiKey });
});

// Helper function to generate API keys
function generateApiKey() {
  return [...Array(32)]
    .map(() => Math.floor(Math.random() * 16).toString(16))
    .join('');
}

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Export for testing
module.exports = { app, apiKeys };
```

**Output / Hasil:**

-   Jika API Key valid, server memberikan pesan `Access granted` dan
    nama aplikasi.
-   Jika API Key tidak dikirim, server memberikan pesan
    `API key is required`.
-   Jika API Key tidak sesuai, server memberikan pesan
    `Invalid API key`.
-   Server juga menyediakan route untuk membuat API Key baru.

**Penjelasan:**

Pada contoh ini, API Key disimpan menggunakan `Map`. Setiap key memiliki informasi nama aplikasi dan izin akses. Middleware akan memeriksa key sebelum memberikan akses ke endpoint. Contoh ini menggunakan penyimpanan sementara di dalam aplikasi.

### 5. OAuth 2.0 Authentication

Contoh ini menunjukkan penggunaan OAuth 2.0 dengan Google sebagai penyedia autentikasi. Pengguna akan diarahkan ke halaman Google untuk login dan memberikan izin akses kepada aplikasi.

**Source Code**

``` javascript
const express = require('express');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const session = require('express-session');
const app = express();

// Configure sessions for OAuth 2.0
app.use(session({
  secret: 'rahasia-aplikasi',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: process.env.NODE_ENV === 'production' }
}));

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// Configure Google OAuth 2.0 strategy
passport.use(new GoogleStrategy({
    clientID: 'YOUR_GOOGLE_CLIENT_ID',
    clientSecret: 'YOUR_GOOGLE_CLIENT_SECRET',
    callbackURL: 'http://localhost:8080/auth/google/callback'
  },
  (accessToken, refreshToken, profile, done) => {
    // In a real app, you'd find or create a user in your database
    const user = {
      id: profile.id,
      displayName: profile.displayName,
      email: profile.emails[0].value,
      provider: 'google'
    };

    return done(null, user);
  }
));

// Serialize user for session
passport.serializeUser((user, done) => {
  done(null, user);
});

// Deserialize user from session
passport.deserializeUser((user, done) => {
  done(null, user);
});

// Routes for Google OAuth
app.get('/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

app.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => {
    // Successful authentication
    res.redirect('/profile');
  }
);

// Middleware to check authentication
const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.redirect('/login');
};

// Protected route
app.get('/profile', isAuthenticated, (req, res) => {
  res.json({ user: req.user });
});

// Logout route
app.get('/logout', (req, res) => {
  req.logout();
  res.redirect('/');
});

// Start server
app.listen(8080, () => {
  console.log('Server running on port 8080');
});
```

**Output / Hasil:**

-   Pengguna membuka `/auth/google` dan diarahkan ke halaman login
    Google.
-   Setelah berhasil login dan memberikan izin, Google mengarahkan
    pengguna kembali ke aplikasi.
-   Pengguna yang berhasil melakukan autentikasi dapat mengakses
    `/profile`.
-   Jika pengguna logout, sesi autentikasi akan diakhiri.

**Penjelasan:**

OAuth 2.0 memungkinkan aplikasi memperoleh akses ke informasi pengguna melalui layanan lain, misalnya Google. Pada contoh ini, Passport.js digunakan untuk mengatur proses autentikasi. Pengguna tidak perlu membuat akun baru di aplikasi karena proses login dibantu oleh akun
Google.

## Security and Privacy

Autentikasi API berhubungan langsung dengan keamanan karena digunakan untuk membatasi siapa saja yang boleh mengakses suatu layanan. Jika session, token, password, atau API Key diketahui orang lain, akun dan data yang dilindungi bisa disalahgunakan. Karena itu, informasi tersebut perlu dijaga dan tidak dibagikan sembarangan. Penggunaan HTTPS juga penting agar data yang dikirim antara pengguna dan server tidak mudah dibaca oleh pihak lain. Pada metode JWT, token sebaiknya memiliki masa berlaku dan secret key harus disimpan dengan aman. Pada metode Session-Based, pengaturan cookie dan session perlu diperhatikan. Untuk API Key dan OAuth 2.0, kunci rahasia serta izin akses juga harus dikelola dengan baik..

## Technical Summary

Node.js dapat menggunakan beberapa metode autentikasi API, yaitu Session-Based Authentication, JWT, API Key Authentication, dan OAuth 2.0. Session-Based menyimpan informasi sesi di server, JWT menggunakan token untuk membawa informasi pengguna, API Key mengenali aplikasi yang meminta akses, sedangkan OAuth 2.0 melibatkan penyedia layanan lain untuk memberikan akses. Setiap metode memiliki cara kerja dan kebutuhan yang berbeda.

## Spesifications

- Paradigma: Pemrograman berorientasi objek (*Object-Oriented Programming* / OOP) berbasis *class* (mendukung *single inheritance* melalui `extends` serta *multiple inheritance* untuk tipe melalui `interface`).
- Bahasa Pemrograman: Java (dikompilasi menjadi *bytecode* dan dijalankan di atas JVM / *Java Virtual Machine*).
- Pengelolaan Memori: Alokasi objek dilakukan di *heap* menggunakan kata kunci `new` dengan pembersihan otomatis oleh *Garbage Collector*.
- Pilar Utama yang Didukung: *Encapsulation*, *Inheritance*, *Polymorphism*, *Abstraction*, dan *Composition*.
- Access Modifier: `private`, `default` (package-private), `protected`, dan `public` untuk mengatur visibilitas atribut maupun *method*.
- Tipe Data Dasar OOP: *Class*, *Object*, *Abstract Class*, dan *Interface*.
- Lingkungan Eksekusi: Memerlukan JDK (*Java Development Kit*) untuk kompilasi (`javac`) dan JRE/JVM untuk menjalankan program (`java`).

## Compability

Metode autentikasi API pada Node.js bisa dipakai bersama framework Express.js. Beberapa library yang mendukung penerapannya antara lain `express-session` untuk session, `jsonwebtoken` untuk JWT, serta `passport` dan strategi tambahannya untuk OAuth 2.0. Sistem autentikasi ini juga bisa dihubungkan dengan frontend seperti React, Vue, atau Angular melalui permintaan ke endpoint API.

## Reference

W3Schools Online Web Tutorials. (n.d.). W3Schools. Retrieved 27 December 2026, from https://www.w3schools.com/nodejs/nodejs_api_auth.asp


