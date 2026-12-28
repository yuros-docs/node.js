---
date: 2026-12-28T02:11:00+07:00
title: "Node.js Request"
group: Node.js
sorts: 124
terms: "programing"
owner: Aulia Destyanazta Khairunnisa
description: "Request (http) di Node.js"
---

# Request

## General

Request adalah permintaan yang dikirim ke server. Di modul `http`, request yang kita kirim berupa objek `http.ClientRequest`, dibuat lewat `http.request()` atau `http.get()`. Request yang diterima server berupa `http.IncomingMessage`.

## Attribute

### Property

| Nama | Pengertian |
|---|---|
| `method` | Jenis request, misalnya GET atau POST |
| `path` | Alamat halaman yang diminta |
| `host` | Nama server tujuan |
| `socket` | Koneksi yang dipakai |

### Method

| Nama | Pengertian |
|---|---|
| `write()` | Mengirim isi data |
| `end()` | Menyelesaikan pengiriman request |
| `setHeader()` | Menambah header |
| `getHeader()` | Membaca header |
| `removeHeader()` | Menghapus header |
| `setTimeout()` | Membatasi waktu tunggu |
| `destroy()` | Membatalkan request |

### Event

| Nama | Pengertian |
|---|---|
| `response` | Jawaban dari server sudah datang |
| `timeout` | Waktu tunggu habis |
| `error` | Terjadi kesalahan |
| `close` | Request selesai ditutup |

## Example

### Code Snippet 1: Mengirim request dengan http.request()

```javascript
const http = require('http');

const server = http.createServer((req, res) => res.end('Halo'));

server.listen(0, () => {
  const port = server.address().port;
  const request = http.request({ port, method: 'GET' }, (res) => {
    res.on('data', (d) => console.log(d.toString()));
    res.on('end', () => server.close());
  });
  request.end();
});
```

Hasil:

```text
Halo
```

**Penjelasan**

`http.request()` menyiapkan permintaan. Permintaan baru benar-benar selesai dikirim setelah `end()` dipanggil.

### Code Snippet 2: Cara singkat dengan http.get()

```javascript
const http = require('http');

const server = http.createServer((req, res) => res.end('Halo'));

server.listen(0, () => {
  const port = server.address().port;
  http.get({ port }, (res) => {
    console.log(res.statusCode);
    res.resume();
    res.on('end', () => server.close());
  });
});
```

Hasil:

```text
200
```

**Penjelasan**

`http.get()` khusus untuk `GET` dan otomatis memanggil `end()`. Kode `200` artinya berhasil.

### Code Snippet 3: Mengirim data dengan POST

```javascript
const http = require('http');

const server = http.createServer((req, res) => {
  let data = '';
  req.on('data', (d) => (data += d));
  req.on('end', () => res.end('Diterima: ' + data));
});

server.listen(0, () => {
  const port = server.address().port;
  const request = http.request({ port, method: 'POST' }, (res) => {
    res.on('data', (d) => console.log(d.toString()));
    res.on('end', () => server.close());
  });
  request.write('nama=Andi');
  request.end();
});
```

Hasil:

```text
Diterima: nama=Andi
```

**Penjelasan**

`write()` mengirim isi data, lalu `end()` menutup permintaan. Server membaca datanya sedikit demi sedikit.

### Code Snippet 4: Mengatur dan membaca header

```javascript
const http = require('http');

const server = http.createServer((req, res) => res.end(req.method + ' ' + req.headers['x-nama']));

server.listen(0, () => {
  const port = server.address().port;
  const request = http.request({ port, path: '/' }, (res) => {
    res.on('data', (d) => console.log(d.toString()));
    res.on('end', () => server.close());
  });
  request.setHeader('X-Nama', 'Andi');
  request.end();
});
```

Hasil:

```text
GET Andi
```

**Penjelasan**

`setHeader()` menambahkan informasi ke permintaan. Di server, nama header dibaca dengan huruf kecil.

### Code Snippet 5: Membatasi waktu tunggu

```javascript
const http = require('http');

const server = http.createServer(() => {});

server.listen(0, () => {
  const port = server.address().port;
  const request = http.get({ port });
  request.setTimeout(1000, () => {
    console.log('Waktu habis');
    request.destroy();
    server.close();
  });
  request.on('error', () => {});
});
```

Hasil:

```text
Waktu habis
```

**Penjelasan**

Server di contoh ini sengaja tidak menjawab. Setelah 1 detik, request dibatalkan dengan `destroy()`.

## Security and Privacy

- Jangan kirim password atau data pribadi lewat `http`, pakai `https`.
- Periksa data yang diterima server sebelum dipakai.
- Beri batas waktu supaya program tidak menunggu terus.

## Technical Summary

- Request dengan `http.request()` harus ditutup dengan `end()`.
- `listen(0)` di contoh artinya port dipilih otomatis.

## Specifications

| Item | Keterangan |
|---|---|
| Bahasa | JavaScript (Node.js) |
| Cara menjalankan | `node nama_file.js` |

## Compatibility

| Cara | Method HTTP | Perlu `end()` |
|---|---|---|
| `http.request()` | Semua | Ya |
| `http.get()` | GET | Tidak |

## Reference

- W3Schools. (n.d.). *Node.js Request reference*. https://www.w3schools.com/nodejs/ref_request.asp
