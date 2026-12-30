---
date: 2026-12-28T02:11:00+07:00
title: "Node.js Agent "
group: Node.js
sorts: 123
terms: "programing"
owner: Aulia Destyanazta Khairunnisa
description: "Agent (http, https) di Node.js"
---

# Agent

## General

Agent adalah pengatur koneksi untuk request yang dikirim program. Agent bisa memakai lagi koneksi yang sudah ada, jadi tidak perlu membuat koneksi baru terus.

- **http.Agent**: untuk request HTTP.
- **https.Agent**: untuk request HTTPS.

## Attribute

### Property

| Nama | Pengertian |
|---|---|
| `maxSockets` | Batas koneksi ke satu tujuan |
| `maxTotalSockets` | Batas koneksi ke semua tujuan |
| `maxFreeSockets` | Batas koneksi menganggur yang disimpan |
| `sockets` | Koneksi yang sedang dipakai |
| `freeSockets` | Koneksi menganggur yang siap dipakai lagi |
| `requests` | Request yang masih antre |

### Method

| Nama | Pengertian |
|---|---|
| `createConnection()` | Membuat koneksi |
| `keepSocketAlive()` | Menyimpan koneksi supaya tetap hidup |
| `reuseSocket()` | Memakai lagi koneksi yang disimpan |
| `getName()` | Memberi nama unik untuk kelompok koneksi |
| `destroy()` | Menutup koneksi milik agent |

## Example

### Code Snippet 1: http.globalAgent (agent bawaan)

```javascript
const http = require('http');
const https = require('https');

console.log(http.globalAgent.protocol);
console.log(https.globalAgent.protocol);
```

Hasil:

```text
http:
https:
```

**Penjelasan**

`globalAgent` adalah agent bawaan yang dipakai kalau kita tidak membuat sendiri. Versi `http` dan `https` terpisah.

### Code Snippet 2: Membuat http.Agent sendiri

```javascript
const http = require('http');

const agent = new http.Agent({ keepAlive: true, maxSockets: 5 });

console.log(agent.maxSockets);
agent.destroy();
```

Hasil:

```text
5
```

**Penjelasan**

`keepAlive: true` artinya koneksi disimpan untuk dipakai lagi. `maxSockets` membatasi jumlah koneksi ke satu tujuan.

### Code Snippet 3: Memakai agent saat mengirim request

```javascript
const http = require('http');

const server = http.createServer((req, res) => res.end('OK'));

server.listen(0, () => {
  const port = server.address().port;
  const agent = new http.Agent({ keepAlive: true });

  http.get({ port, agent }, (res) => {
    res.on('data', (d) => console.log(d.toString()));
    res.on('end', () => {
      agent.destroy();
      server.close();
    });
  });
});
```

Hasil:

```text
OK
```

**Penjelasan**

Request dikirim lewat agent buatan kita. Setelah selesai, `agent.destroy()` menutup koneksinya.

### Code Snippet 4: Request tanpa agent bersama (agent: false)

```javascript
const http = require('http');

const server = http.createServer((req, res) => res.end('OK'));

server.listen(0, () => {
  const port = server.address().port;
  http.get({ port, agent: false }, (res) => {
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

`agent: false` artinya request ini memakai koneksi sendiri, tidak berbagi dengan request lain.

### Code Snippet 5: Membuat https.Agent

```javascript
const https = require('https');

const agent = new https.Agent({ keepAlive: true, rejectUnauthorized: true });

console.log(agent.protocol);
console.log(agent.options.rejectUnauthorized);
agent.destroy();
```

Hasil:

```text
https:
true
```

**Penjelasan**

`https.Agent` sama seperti `http.Agent`, tapi bisa diberi pengaturan keamanan TLS. `rejectUnauthorized: true` artinya sertifikat yang tidak sah ditolak.

## Security and Privacy

- Biarkan `rejectUnauthorized` bernilai `true` supaya sertifikat palsu ditolak.
- Simpan file kunci dan sertifikat di tempat yang aman.

## Technical Summary

- `property` seperti `sockets` dan `requests` cukup dibaca, jangan diubah langsung.
- Panggil `destroy()` kalau agent sudah tidak dipakai.

## Specifications

| Item | Keterangan |
|---|---|
| Bahasa | JavaScript (Node.js) |
| Cara menjalankan | `node nama_file.js` |

## Compatibility

| Agent | Dipakai untuk | Pengaturan TLS |
|---|---|---|
| `http.Agent` | Request HTTP | Tidak ada |
| `https.Agent` | Request HTTPS | Ada |

## Reference

- W3Schools. (n.d.). *Node.js Agent reference*. https://www.w3schools.com/nodejs/ref_agent.asp

---
