---
date: 2026-12-24T09:00:00+07:00
title: Node.js Net Module
group: nodejs
sorts: 4
terms: programing
owner: Selly Chandra Kirana
description: Dokumentasi modul net di Node.js untuk membuat server dan client berbasis TCP maupun IPC.
---

## General

Modul `net` (atau `node:net`) adalah modul bawaan Node.js yang menyediakan API jaringan asinkron berbasis stream. Modul ini dipakai untuk membuat server dan client dengan protokol TCP maupun komunikasi antarproses lokal (IPC) tanpa perlu memasang library tambahan. Karena berjalan langsung di atas socket, modul ini cocok untuk layanan jaringan tingkat rendah seperti server chat, echo server, atau transfer data antar layanan internal.

Cara mengimpornya:

```js
// CommonJS
const net = require('node:net');

// ES Module
import net from 'node:net';
```

## Attribute

Beberapa komponen utama di dalam modul `net`:

- **Fungsi utama**:
  - `net.createServer([options][, connectionListener])` — membuat server TCP atau IPC baru.
  - `net.createConnection()` / `net.connect()` — membuat `net.Socket` baru sekaligus membuka koneksi ke server.
  - `net.isIP(input)` — mengecek apakah string adalah alamat IP (mengembalikan `4`, `6`, atau `0`).
  - `net.isIPv4(input)` / `net.isIPv6(input)` — memvalidasi format IPv4 atau IPv6.
- **Kelas utama**:
  - `net.Server` — merepresentasikan server TCP/IPC (`listen()`, `close()`, `address()`, `getConnections()`).
  - `net.Socket` — abstraksi koneksi TCP atau IPC endpoint (`connect()`, `write()`, `end()`, `destroy()`, `setTimeout()`, `setKeepAlive()`, `setNoDelay()`).
  - `net.BlockList` — mengatur daftar blokir alamat IP, rentang IP, atau subnet.
  - `net.SocketAddress` — merepresentasikan alamat jaringan (IPv4/IPv6 dan port).
- **Event penting**:
  - Pada server: `listening`, `connection`, `close`, `error`.
  - Pada socket: `connect`, `data`, `end`, `close`, `error`, `timeout`, `drain`, `lookup`.

## Example

### code snipet 1

Membuat TCP server sederhana yang menerima pesan lalu membalasnya kembali (echo server):

```js
const net = require('node:net');

const server = net.createServer((socket) => {
  console.log('Client terhubung');

  socket.on('data', (data) => {
    console.log('Diterima:', data.toString());
    socket.write('Echo: ' + data);
  });

  socket.on('end', () => {
    console.log('Client terputus');
  });
});

server.listen(3000, '127.0.0.1', () => {
  console.log('Server berjalan di port 3000');
});
```

### code snipet 2

Membuat TCP client yang terhubung ke server port 3000 dan mengirim pesan:

```js
const net = require('node:net');

const client = net.createConnection({ port: 3000, host: '127.0.0.1' }, () => {
  console.log('Terhubung ke server');
  client.write('Halo dari client!');
});

client.on('data', (data) => {
  console.log('Balasan server:', data.toString());
  client.end();
});

client.on('end', () => {
  console.log('Koneksi selesai');
});
```

### code snipet 3

Mengatur perilaku socket (keep-alive, menonaktifkan algoritma Nagle, dan batas waktu idle):

```js
const net = require('node:net');

const socket = new net.Socket();
socket.setKeepAlive(true, 5000);
socket.setNoDelay(true);
socket.setTimeout(30000);

socket.on('timeout', () => {
  console.log('Koneksi timeout karena tidak ada aktivitas');
  socket.end();
});
```

### code snipet 4

Memblokir alamat IP atau rentang tertentu menggunakan `net.BlockList`:

```js
const { BlockList } = require('node:net');

const blockList = new BlockList();
blockList.addAddress('123.123.123.123');
blockList.addRange('10.0.0.1', '10.0.0.10');
blockList.addSubnet('8592:757c:efae:4e45::', 64, 'ipv6');

console.log(blockList.check('123.123.123.123')); // true
console.log(blockList.check('10.0.0.3'));        // true
console.log(blockList.check('222.111.111.222')); // false
```

### code snipet 5

Menangani error pada server (misalnya port sudah terpakai) dan mematikan server dengan aman:

```js
const net = require('node:net');

const server = net.createServer((socket) => {
  socket.end('Koneksi ditutup\n');
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error('Port sedang digunakan, coba lagi...');
  } else {
    throw err;
  }
});

server.listen(3000, () => {
  console.log('Server aktif di', server.address());
});

process.on('SIGINT', () => {
  server.close(() => {
    console.log('Server berhenti dengan rapi');
  });
});
```

## Security and Privacy

- Data yang dikirim lewat `net` tidak terenkripsi secara bawaan. Jika membawa data sensitif, gunakan modul `tls` atau lapisi koneksi dengan enkripsi.
- Selalu validasi dan batasi ukuran input dari event `data` agar server tidak rentan terhadap crash atau penggunaan memori berlebih.
- Manfaatkan `net.BlockList` untuk membatasi akses dari IP atau subnet yang tidak diizinkan.
- Pastikan event `error` selalu ditangani supaya kegagalan koneksi tidak menghentikan seluruh proses Node.js.

## Technical Summary

Modul `net` bekerja secara asinkron dan berbasis event (`EventEmitter`). Untuk koneksi jaringan, protokol yang digunakan adalah TCP dengan port numerik. Untuk komunikasi lokal (IPC), Node.js memakai Unix domain socket di sistem Unix/Linux/macOS dan named pipes di Windows. Pada Unix domain socket yang dibuat lewat `net.createServer()`, file socket akan otomatis dihapus saat `server.close()` dipanggil.

## Spesifications

- **Nama modul**: `node:net` (juga dapat dipanggil sebagai `net`)
- **Sumber inti**: `lib/net.js` pada runtime Node.js
- **Protokol**: TCP (IPv4/IPv6) dan IPC (Unix domain sockets / Windows named pipes)
- **Model pemrograman**: Asinkron, non-blocking, berbasis stream dan event
- **Ketergantungan**: Modul bawaan (core module), tidak memerlukan `npm install`

## Compability

| Lingkungan / Fitur | Status | Keterangan |
| :--- | :--- | :--- |
| Node.js (Windows, Linux, macOS) | Didukung penuh | Modul inti bawaan runtime Node.js |
| Web Browser | Tidak didukung | Hanya berjalan di sisi server/runtime Node.js |
| IPC di Linux / macOS | Didukung | Menggunakan Unix domain socket (path filesystem) |
| IPC di Windows | Didukung | Menggunakan named pipes |
| IPv4 dan IPv6 | Didukung | Tersedia lewat `Socket`, `BlockList`, dan fungsi `isIP()` |

## Reference

- Node.js. (n.d.). *Net | Node.js API Documentation*.  https://nodejs.org/api/net.html
- W3Schools. (n.d.). *Node.js Net Module*.  https://www.w3schools.com/nodejs/nodejs_net.asp
