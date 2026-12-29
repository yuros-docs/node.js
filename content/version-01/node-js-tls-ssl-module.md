---
date: 2026-12-28T23:00:00+07:00
title: "Node.js: TLS/SSL Module"
group: "Node.js"
sorts: 95
terms: "programming"
owner: "Shalwa Hilma"
description: "Penggunaan module TLS/SSL pada Node.js untuk mengamankan komunikasi jaringan dan penerapan berbagai fitur dan praktik keamanan TLS."
---

## General

### Pengertian TLS/SSL

TLS (Transport Layer Security) adalah protokol untuk mengamankan komunikasi di jaringan. SSL (Secure Socket Layer) adalah pendahulunya. TLS memberikan tiga jaminan:

- **Privasi:** data dienkripsi sehingga tidak bisa disadap.
- **Integritas data:** perubahan isi pesan di tengah jalan akan ketahuan.
- **Autentikasi:** identitas pihak yang berkomunikasi bisa diperiksa.

TLS dipakai di HTTPS, email (SMTP, IMAP, POP3), pesan instan, VoIP, dan komunikasi API.
Untuk menggunakan fitur TLS di Node.js, module `tls` perlu dipanggil terlebih dahulu.

```js
const tls = require('tls');
```

### Membuat Sertifikat untuk Pengembangan

Server TLS membutuhkan private key dan sertifikat. Untuk belajar dan pengujian, sertifikat bisa dibuat sendiri dengan OpenSSL:

```bash
# 1. Sertifikat CA, yaitu pihak yang menandatangani sertifikat lain
openssl req -x509 -newkey rsa:2048 -nodes -days 365 \
  -keyout ca-key.pem -out ca-cert.pem -subj "/CN=CA Belajar"

# 2. Private key dan permintaan sertifikat untuk server
openssl req -newkey rsa:2048 -nodes \
  -keyout server-key.pem -out server.csr -subj "/CN=localhost"

# 3. CA menandatangani sertifikat server
echo "subjectAltName=DNS:localhost" > server.ext
openssl x509 -req -in server.csr -CA ca-cert.pem -CAkey ca-key.pem \
  -CAcreateserial -days 365 -extfile server.ext -out server-cert.pem
```

Sertifikat untuk client dibuat dengan cara yang sama, cukup ganti nama filenya menjadi `client`.
Semua contoh di bawah memakai file sertifikat ini. Server dan client ditulis dalam satu file supaya mudah dicoba.

### Server dan Client TLS

`tls.createServer()` membuat server, sedangkan `tls.connect()` menghubungkan client. Opsi `ca` di client berisi CA yang dipercaya, dan `client.authorized` menunjukkan apakah sertifikat server berhasil diverifikasi.

Kalau opsi `ca` tidak ditulis, client tidak mengenal CA buatan sendiri, sehingga koneksi ditolak.

### Opsi Server dan Client

#### Opsi Umum

| Opsi | Fungsi |
|---|---|
| `key` | Private key dalam format PEM |
| `cert` | Sertifikat dalam format PEM |
| `ca` | Sertifikat CA yang dipercaya |
| `ciphers` | Daftar metode enkripsi yang diizinkan |
| `minVersion` | Versi TLS paling rendah yang diterima |
| `maxVersion` | Versi TLS paling tinggi yang diterima |

#### Opsi Khusus Server

| Opsi | Fungsi |
|---|---|
| `requestCert` | Meminta sertifikat dari client |
| `rejectUnauthorized` | Menolak client yang sertifikatnya tidak valid |
| `SNICallback` | Memilih sertifikat sesuai domain yang diminta client |

#### Opsi Khusus Client

| Opsi | Fungsi |
|---|---|
| `servername` | Nama domain yang dituju, untuk SNI |
| `checkServerIdentity` | Fungsi untuk memeriksa nama server |
| `session` | Data sesi TLS sebelumnya |

Dengan `requestCert`, server juga memeriksa sertifikat client. Ini disebut mutual TLS.

### Server HTTPS

Untuk web server, module `https` lebih praktis. Module ini dibangun di atas TLS, jadi opsi sertifikatnya sama. Port standar HTTPS adalah 443. Contoh ini memakai 8444 supaya tidak membutuhkan hak akses administrator.

### TLS dengan Express

Aplikasi Express bisa dijalankan lewat HTTPS dengan memberikannya ke `https.createServer()`.

### Verifikasi Sertifikat

Sertifikat berisi informasi pemilik, penerbit, dan masa berlaku. Fungsi `checkServerIdentity` bisa dipakai untuk menambah pemeriksaan sendiri. Kembalikan `Error` untuk menolak, atau `undefined` kalau sertifikat diterima. Pemeriksaan bawaan tetap perlu dipanggil supaya nama domain ikut diperiksa.

### Session Resumption

Proses awal koneksi TLS disebut handshake dan cukup memakan waktu. Dengan session resumption, client menyimpan sesi lama lalu memakainya saat menyambung lagi, sehingga handshake lebih cepat.

### Server Name Indication (SNI)

SNI membuat satu server dengan satu alamat IP bisa melayani beberapa domain. Client menyebutkan domain yang dituju, lalu server memilih sertifikat yang sesuai.

### Pengelolaan Sertifikat Tingkat Lanjut

#### 1. Rantai Sertifikat dan Banyak CA

Sertifikat website umumnya tidak langsung ditandatangani CA utama, tetapi lewat CA perantara (intermediate). Rangkaian ini disebut rantai sertifikat. Opsi `ca` menerima array kalau CA yang dipercaya lebih dari satu.

#### 2. Pencabutan Sertifikat dengan CRL

Sertifikat bisa dicabut sebelum masa berlakunya habis, misalnya karena private key bocor. CRL (Certificate Revocation List) adalah daftar sertifikat yang sudah dicabut. Node.js memeriksanya lewat opsi `crl`.

#### 3. Sertifikat Otomatis dengan Let's Encrypt

Let's Encrypt menyediakan sertifikat gratis dengan masa berlaku pendek, sehingga harus diperbarui rutin. Alur otomatisnya:

1. Cek apakah sertifikat sudah ada dan masih berlaku.
2. Kalau hampir habis, minta sertifikat baru dengan alat seperti Certbot.
3. Simpan sertifikat baru dan pakai di server.
4. Ulangi pengecekan secara berkala, misalnya setiap hari.

Langkah pertama bisa ditulis seperti ini:

```js
const { X509Certificate } = require('crypto');
const fs = require('fs');

function perluDiperbarui(file, batasHari) {
  const cert = new X509Certificate(fs.readFileSync(file));
  const sisa = Math.floor((new Date(cert.validTo) - Date.now()) / 86400000);
  console.log(`${file}: sisa ${sisa} hari`);
  return sisa < batasHari;
}

console.log('Perlu diperbarui?', perluDiperbarui('server-cert.pem', 7));
```

Untuk aplikasi nyata, gunakan library ACME yang terawat dan ikuti batas permintaan dari Let's Encrypt.

### Praktik Keamanan

#### 1. Pakai Versi TLS yang Kuat

TLS 1.0 dan 1.1 sudah tidak aman. Tetapkan versi minimum dengan `minVersion`. Client yang versinya lebih rendah akan ditolak. Untuk website umum, `TLSv1.2` biasanya dipilih sebagai minimum supaya perangkat lama tetap bisa mengakses.

#### 2. Pakai Cipher Suite yang Kuat

Cipher suite adalah kombinasi algoritma yang dipakai untuk mengenkripsi koneksi. Utamakan yang modern.

#### 3. Pakai Perfect Forward Secrecy

Dengan Perfect Forward Secrecy (PFS), setiap koneksi memakai kunci sementara yang berbeda. Kalau private key server bocor di kemudian hari, rekaman komunikasi lama tetap tidak bisa dibuka. Cipher yang mendukung PFS memakai ECDHE, dan semua cipher di TLS 1.3 sudah mendukungnya.

#### 4. OCSP Stapling

OCSP adalah cara mengecek status satu sertifikat tanpa mengunduh seluruh daftar CRL. Pada OCSP stapling, server yang menyertakan bukti statusnya, sehingga client tidak perlu bertanya sendiri ke CA. Di Node.js, client memintanya dengan `requestOCSP: true`, lalu server menjawab lewat event `OCSPRequest`.

#### 5. ALPN

ALPN (Application-Layer Protocol Negotiation) membuat client dan server menyepakati protokol saat handshake, misalnya HTTP/2 (`h2`) atau HTTP/1.1. ALPN dan SNI bisa dipakai bersamaan, sehingga satu server melayani banyak domain dan banyak protokol.

#### 6. HTTP Strict Transport Security (HSTS)

HSTS adalah header yang memberi tahu browser supaya selalu memakai HTTPS untuk domain tersebut. Di Express, header ini dipasang lewat middleware. Angka `31536000` adalah jumlah detik dalam satu tahun.

## Attribute

 Atribut yang digunakan dalam module TLS/SSL Node.js beserta kegunaannya.

| Atribut | Keterangan |
|---|---|
| `key` | Private key dalam format PEM yang digunakan server. |
| `cert` | Sertifikat dalam format PEM. |
| `ca` | Sertifikat CA yang dipercaya untuk memverifikasi sertifikat pihak lain. Dapat berupa lebih dari satu sertifikat. |
| `ciphers` | Daftar cipher suite atau metode enkripsi yang diizinkan. |
| `minVersion` | Versi TLS paling rendah yang diterima. |
| `maxVersion` | Versi TLS paling tinggi yang diterima. |
| `crl` | Daftar sertifikat yang telah dicabut (Certificate Revocation List). |
| `sessionTimeout` | Lama sesi TLS berlaku, dalam detik. |
| `requestCert` | Meminta client mengirimkan sertifikat untuk autentikasi. |
| `rejectUnauthorized` | Menolak client yang sertifikatnya tidak valid. |
| `SNICallback` | Memilih konteks sertifikat berdasarkan domain yang diminta client. |
| `ALPNProtocols` | Daftar protokol aplikasi yang didukung server. |
| `servername` | Nama domain tujuan yang digunakan untuk Server Name Indication (SNI). |
| `checkServerIdentity` | Fungsi tambahan untuk memeriksa identitas/nama server pada sertifikat. |
| `session` | Data sesi TLS sebelumnya yang dapat digunakan kembali. |
| `requestOCSP` | Meminta informasi OCSP dari server. |
| `ALPNProtocols` | Daftar protokol aplikasi yang didukung client. |

### Fungsi dan Event Penting

| Fungsi/Event | Kegunaan |
|---|---|
| `tls.createServer()` | Membuat server TLS. |
| `tls.connect()` | Membuat koneksi client TLS ke server. |
| `tls.createSecureContext()` | Membuat konteks keamanan dari konfigurasi sertifikat dan private key. |
| `tls.checkServerIdentity()` | Melakukan pemeriksaan identitas server berdasarkan nama host dan sertifikat. |
| `socket.getPeerCertificate()` | Mengambil sertifikat milik pihak yang terhubung. |
| `client.getProtocol()` | Mendapatkan versi protokol TLS yang digunakan. |
| `client.isSessionReused()` | Memeriksa apakah sesi TLS sebelumnya digunakan kembali. |
| `tlsClientError` | Event server untuk menangani kesalahan TLS dari client. |
| `OCSPRequest` | Event server ketika client meminta informasi OCSP. |
| `OCSPResponse` | Event client ketika respons OCSP diterima. |
| `session` | Event client ketika data sesi TLS tersedia. |

## Example

### Code Snippet 1: Membuat Koneksi Server dan Client TLS

Contoh ini memperlihatkan server TLS menerima pesan dari client. Client menggunakan sertifikat CA melalui opsi `ca` untuk memverifikasi sertifikat server.

```js
const tls = require('tls');
const fs = require('fs');

const server = tls.createServer({
  key: fs.readFileSync('server-key.pem'),
  cert: fs.readFileSync('server-cert.pem'),
}, (socket) => {
  socket.setEncoding('utf8');
  socket.on('data', (pesan) => {
    console.log('Server menerima:', pesan);
    socket.end(`Pesan "${pesan}" sudah diterima`);
  });
});

server.listen(8441, () => {
  const client = tls.connect(8441, 'localhost', {
    ca: fs.readFileSync('ca-cert.pem'),
  }, () => {
    console.log('Sertifikat dipercaya:', client.authorized);
    console.log('Protokol:', client.getProtocol());
    client.write('Halo server');
  });

  client.setEncoding('utf8');
  client.on('data', (balasan) => console.log('Client menerima:', balasan));
  client.on('error', (err) => console.log('Error:', err.message));
  client.on('close', () => server.close());
});
```

**Output:**

```text
Sertifikat dipercaya: true
Protokol: TLSv1.3
Server menerima: Halo server
Client menerima: Pesan "Halo server" sudah diterima
```

**Penjelasan:**

1. Module `tls` dan `fs` dipanggil untuk membuat koneksi TLS serta membaca file sertifikat.
2. `tls.createServer()` membuat server dengan private key dan sertifikat server.
3. Server menerima data dari client melalui event `data`.
4. `tls.connect()` membuat koneksi client ke server pada port `8441`.
5. Opsi `ca` membuat client mempercayai CA yang menandatangani sertifikat server.
6. Properti `client.authorized` menunjukkan hasil verifikasi sertifikat.
7. Client mengirim pesan `Halo server`, kemudian server mengirimkan balasan.

### Code Snippet 2: Autentikasi Dua Arah (Mutual TLS)

Contoh ini menunjukkan autentikasi dua arah. Client memeriksa sertifikat server, sementara server juga meminta dan memeriksa sertifikat client melalui `requestCert` dan `rejectUnauthorized`.

```js
const tls = require('tls');
const fs = require('fs');

const ca = fs.readFileSync('ca-cert.pem');

const server = tls.createServer({
  key: fs.readFileSync('server-key.pem'),
  cert: fs.readFileSync('server-cert.pem'),
  ca,
  requestCert: true,
  rejectUnauthorized: true,
}, (socket) => {
  const nama = socket.getPeerCertificate().subject.CN;
  socket.end(`Selamat datang, ${nama}`);
});

server.listen(8443, () => {
  const client = tls.connect(8443, 'localhost', {
    ca,
    key: fs.readFileSync('client-key.pem'),
    cert: fs.readFileSync('client-cert.pem'),
  });
  client.on('data', (pesan) => console.log(pesan.toString()));
  client.on('close', () => server.close());
});
```

**Output:**

```text
Selamat datang, Client Belajar
```

**Penjelasan:**

1. Sertifikat CA dibaca dan disimpan dalam variabel `ca`.
2. Server dibuat menggunakan sertifikat dan private key miliknya.
3. `requestCert: true` meminta client mengirimkan sertifikat.
4. `rejectUnauthorized: true` membuat server menolak client yang sertifikatnya tidak valid.
5. Client mengirimkan sertifikat dan private key miliknya ketika terhubung.
6. Server mengambil nama client dari `socket.getPeerCertificate()`.
7. Server mengirimkan pesan sambutan berdasarkan nama pada sertifikat client.

### Code Snippet 3: Membuat Server HTTPS

Contoh ini menggunakan module `https` untuk membuat web server yang komunikasinya diamankan dengan TLS. Client melakukan permintaan HTTPS ke server.

```js
const https = require('https');
const fs = require('fs');

const server = https.createServer({
  key: fs.readFileSync('server-key.pem'),
  cert: fs.readFileSync('server-cert.pem'),
}, (req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end('<h1>Halaman aman</h1>');
});

server.listen(8444, () => {
  https.get('https://localhost:8444', {
    ca: fs.readFileSync('ca-cert.pem'),
    agent: false
  }, (res) => {
    console.log('Status:', res.statusCode);
    res.on('data', (isi) => console.log('Isi:', isi.toString()));
    res.on('end', () => server.close());
  });
});
```

**Output:**

```text
Status: 200
Isi: <h1>Halaman aman</h1>
```

**Penjelasan:**

1. Module `https` digunakan untuk membuat server dan melakukan permintaan HTTPS.
2. Server menggunakan `server-key.pem` dan `server-cert.pem`.
3. Ketika ada permintaan, server mengirim status HTTP `200` dan konten HTML.
4. `https.get()` mengirim permintaan ke alamat `https://localhost:8444`.
5. Opsi `ca` digunakan client untuk mempercayai CA yang menandatangani sertifikat server.
6. Client menampilkan status respons dan isi halaman.
7. Server ditutup setelah respons selesai diterima.

### Code Snippet 4: Verifikasi Sertifikat

Contoh ini memperlihatkan pemeriksaan informasi sertifikat server. Fungsi `periksa()` menampilkan pemilik, penerbit, dan sisa masa berlaku sertifikat. Pemeriksaan nama host bawaan tetap dijalankan melalui `tls.checkServerIdentity()`.

```js
const tls = require('tls');
const fs = require('fs');

const server = tls.createServer({
  key: fs.readFileSync('server-key.pem'),
  cert: fs.readFileSync('server-cert.pem'),
}, (socket) => socket.end());

function periksa(host, cert) {
  console.log('Pemilik :', cert.subject.CN);
  console.log('Penerbit:', cert.issuer.CN);

  const sisaHari = Math.floor((new Date(cert.valid_to) - Date.now()) / 86400000);
  console.log('Sisa masa berlaku:', sisaHari, 'hari');
  if (sisaHari < 7) return new Error('Sertifikat hampir kedaluwarsa');

  return tls.checkServerIdentity(host, cert); // pemeriksaan bawaan
}

server.listen(8445, () => {
  const client = tls.connect(8445, 'localhost', {
    ca: fs.readFileSync('ca-cert.pem'),
    checkServerIdentity: periksa,
  }, () => console.log('Koneksi diterima:', client.authorized));
  client.resume();
  client.on('close', () => server.close());
});
```

**Output:**

```text
Pemilik : localhost
Penerbit: CA Belajar
Sisa masa berlaku: 364 hari
Koneksi diterima: true
```

**Penjelasan:**

1. Server dibuat menggunakan private key dan sertifikat server.
2. Fungsi `periksa(host, cert)` digunakan sebagai pemeriksaan identitas tambahan.
3. Informasi pemilik sertifikat diambil dari `cert.subject.CN`.
4. Informasi penerbit sertifikat diambil dari `cert.issuer.CN`.
5. Sisa masa berlaku dihitung dari tanggal `valid_to`.
6. Jika sisa masa berlaku kurang dari tujuh hari, fungsi mengembalikan `Error`.
7. Jika belum melewati batas tersebut, `tls.checkServerIdentity()` tetap dipanggil untuk memeriksa nama host.
8. Client menampilkan status koneksi melalui `client.authorized`.

### Code Snippet 5: Session Resumption

Contoh ini memperlihatkan penggunaan kembali sesi TLS. Pada koneksi pertama, client memperoleh data sesi. Data tersebut kemudian digunakan pada koneksi kedua agar proses handshake tidak perlu dimulai sepenuhnya dari awal.

```js
const tls = require('tls');
const fs = require('fs');

const server = tls.createServer({
  key: fs.readFileSync('server-key.pem'),
  cert: fs.readFileSync('server-cert.pem'),
  sessionTimeout: 300, // sesi berlaku 300 detik
}, (socket) => socket.end('ok'));

let sesi;

function sambung(label, lanjut) {
  const client = tls.connect(8446, 'localhost', {
    ca: fs.readFileSync('ca-cert.pem'),
    session: sesi,
  }, () => console.log(`${label}: sesi lama dipakai? ${client.isSessionReused()}`));

  client.on('session', (s) => { sesi = s; });
  client.resume();
  client.on('close', lanjut);
}

server.listen(8446, () => {
  sambung('Koneksi 1', () => {
    sambung('Koneksi 2', () => server.close());
  });
});
```

**Output:**

```text
Koneksi 1: sesi lama dipakai? false
Koneksi 2: sesi lama dipakai? true
```

**Penjelasan:**

1. Server TLS dibuat dengan `sessionTimeout: 300`, sehingga sesi berlaku selama 300 detik.
2. Variabel `sesi` disiapkan untuk menyimpan data sesi TLS.
3. Fungsi `sambung()` membuat koneksi client dan memberikan sesi yang tersimpan melalui opsi `session`.
4. Event `session` menyimpan data sesi yang diterima dari server.
5. `client.isSessionReused()` memeriksa apakah koneksi menggunakan kembali sesi sebelumnya.
6. Koneksi pertama belum menggunakan sesi lama sehingga hasilnya `false`.
7. Koneksi kedua menggunakan sesi yang disimpan dari koneksi pertama sehingga hasilnya `true`.

## Security and Privacy

TLS/SSL memiliki dampak langsung terhadap keamanan dan privasi komunikasi jaringan. Berdasarkan pembahasan, dampak dan hal yang perlu diperhatikan adalah sebagai berikut.
  
  1. Kerahasiaan Data

     TLS mengenkripsi data yang dikirim melalui jaringan. Dengan demikian, pihak yang menyadap lalu lintas jaringan tidak dapat langsung membaca isi komunikasi.

  2. Integritas Data

     TLS membantu mendeteksi perubahan isi pesan selama proses pengiriman. Hal ini menjaga agar data yang diterima tidak diam-diam dimodifikasi di tengah komunikasi.

  3. Autentikasi Identitas

     Sertifikat digunakan untuk memeriksa identitas pihak yang berkomunikasi. Client dapat memeriksa sertifikat server, sedangkan mutual TLS memungkinkan server memeriksa sertifikat client juga.

  4. Validasi Sertifikat

     Client perlu mempercayai CA yang benar. Jika sertifikat tidak dapat diverifikasi, koneksi dapat ditolak. Pemeriksaan nama domain juga perlu dipertahankan dengan pemeriksaan bawaan `tls.checkServerIdentity()` ketika menambahkan pemeriksaan sertifikat sendiri.

  5. Perlindungan Private Key

     Private key merupakan bagian penting dari identitas kriptografis server atau client. File private key seperti `*-key.pem` tidak boleh diunggah ke GitHub atau dibagikan secara terbuka.

  6. Penggunaan Versi TLS yang Aman

     TLS 1.0 dan TLS 1.1 sudah tidak aman. Versi minimum perlu ditetapkan menggunakan `minVersion`. Untuk website umum, TLS 1.2 biasanya dipilih sebagai minimum agar perangkat lama tetap dapat mengakses. TLS 1.3 juga dapat digunakan jika kompatibilitas lingkungan memungkinkan.

  7. Cipher Suite dan Perfect Forward Secrecy

     Cipher suite modern perlu diutamakan untuk melindungi komunikasi. Perfect Forward Secrecy (PFS) menggunakan kunci sementara yang berbeda pada setiap koneksi, sehingga kebocoran private key server di kemudian hari tidak otomatis membuka rekaman komunikasi lama.

  8. Pencabutan dan Pembaruan Sertifikat

     Sertifikat yang private key-nya bocor dapat dicabut sebelum masa berlakunya habis. CRL dapat digunakan untuk memeriksa sertifikat yang telah dicabut. Sertifikat yang mendekati kedaluwarsa juga perlu diperbarui secara berkala, misalnya dengan bantuan Let's Encrypt dan alat seperti Certbot.

  9. OCSP Stapling dan HSTS

      OCSP stapling membantu client memperoleh bukti status sertifikat dari server. HSTS memberi tahu browser agar selalu menggunakan HTTPS untuk domain yang menerapkan kebijakan tersebut.

## Technical Summary

- Module `tls` pada Node.js digunakan untuk membuat komunikasi jaringan yang terenkripsi.
- `tls.createServer()` digunakan untuk membuat server TLS, sedangkan `tls.connect()` digunakan oleh client untuk terhubung.
- Sertifikat dan private key menjadi bagian utama konfigurasi TLS.
- Opsi `ca` menentukan CA yang dipercaya untuk memverifikasi sertifikat.
- Mutual TLS memungkinkan server dan client saling memverifikasi sertifikat.
- Module `https` menggunakan TLS untuk mengamankan komunikasi web. Aplikasi Express dapat dijalankan melalui `https.createServer()`.
- Pemeriksaan sertifikat dapat ditambah menggunakan `checkServerIdentity`, tetapi pemeriksaan nama host bawaan tetap perlu dijalankan.
- Session resumption dapat menggunakan kembali sesi TLS sebelumnya untuk mempercepat koneksi.
- SNI memungkinkan satu server melayani beberapa domain dengan sertifikat yang sesuai.
- Pengelolaan sertifikat dapat mencakup rantai sertifikat, CRL, dan pembaruan otomatis.
- Praktik keamanan meliputi penggunaan versi TLS yang kuat, cipher suite modern, PFS, OCSP stapling, ALPN, dan HSTS.

## Spesifications

Spesifikasi teknis yang disebutkan dalam materi:

| Spesifikasi | Keterangan |
|---|---|
| Protokol | TLS (Transport Layer Security) |
| Pendahulu protokol | SSL (Secure Socket Layer) |
| Contoh versi protokol | TLS 1.2 dan TLS 1.3 |
| Format private key dan sertifikat | PEM |
| Pembuatan sertifikat pengembangan | OpenSSL |
| Contoh algoritma/kunci sertifikat | RSA 2048-bit |
| Masa berlaku sertifikat pada contoh | 365 hari |
| Port HTTPS standar | 443 |
| Port contoh server | 8441, 8443, 8444, 8445, 8446, dan port contoh lain sesuai kode |
| Protokol aplikasi ALPN | HTTP/2 (`h2`) dan HTTP/1.1 |
| Mekanisme pengelolaan sertifikat | CA, intermediate CA, CRL, OCSP, dan Let's Encrypt |

## Compability

Kompatibilitas berikut dirangkum dari teknologi dan protokol yang disebutkan dalam materi.

| Teknologi/Protokol | Hubungan dengan TLS/SSL | Keterangan |
|---|---|---|
| Node.js `tls` | Module utama | Menyediakan fungsi untuk membuat server TLS dan koneksi client TLS. |
| Node.js `https` | Integrasi langsung | Module HTTPS dibangun di atas TLS dan menggunakan opsi sertifikat yang sama. |
| Express | Integrasi melalui HTTPS | Aplikasi Express dapat dijalankan menggunakan `https.createServer()` dengan konfigurasi sertifikat TLS. |
| OpenSSL | Pembuatan sertifikat | Digunakan untuk membuat CA, private key, permintaan sertifikat, dan sertifikat server untuk pengembangan. |
| Node.js `crypto` | Pengelolaan sertifikat | `X509Certificate` digunakan pada contoh untuk membaca informasi dan masa berlaku sertifikat. |
| HTTP/2 | Negosiasi protokol | ALPN dapat menegosiasikan protokol HTTP/2 dengan identifier `h2`. |
| HTTP/1.1 | Negosiasi protokol | ALPN dapat memilih HTTP/1.1 dengan identifier `http/1.1`. |
| Let's Encrypt | Penyedia sertifikat | Menyediakan sertifikat yang dapat diperbarui secara berkala, misalnya menggunakan Certbot. |
| SMTP, IMAP, POP3 | Penggunaan TLS | TLS dapat digunakan untuk mengamankan komunikasi email. |
| Pesan instan, VoIP, dan API | Penggunaan TLS | TLS dapat digunakan untuk mengamankan komunikasi pada layanan tersebut. |

## Reference

W3Schools. (n.d.). *Node.js TLS/SSL Module*. https://www.w3schools.com/nodejs/nodejs_tls.asp
