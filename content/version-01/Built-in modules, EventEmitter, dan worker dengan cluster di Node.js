---
date: 2026-12-24T09:00:00+07:00
title: "node.js"
group: "Node.js"
sorts: 1
terms: "programing"
owner: An Nissa Aulia Hidayat
description: "Built-in modules, EventEmitter, dan worker dengan cluster di Node.js"
---

General

Materi ini terdiri dari 3 halaman tentang fitur bawaan Node.js.

Attribute

Bahasa dokumen: Indonesia. Tingkat: pemula. Topik: Node.js Modules, Events & Cluster.

Example

Built-in Modules

Sumber: https://www.w3schools.com/nodejs/nodejs_modules.asp

Built-in module sudah tersedia di Node.js dan dipanggil dengan require tanpa instalasi.

Contoh 1 — os

const os = require('os');
console.log(os.platform());

Penjelasan: Membaca platform sistem.

Contoh 2 — path

const path = require('path');
console.log(path.extname('app.js'));

Penjelasan: Mengambil ekstensi file.

Contoh 3 — fs

const fs = require('fs');
fs.writeFileSync('a.txt', 'Halo');
console.log(fs.readFileSync('a.txt', 'utf8'));

Penjelasan: Menulis lalu membaca file.

Contoh 4 — url

const u = new URL('http://localhost:8080/?nama=alya');
console.log(u.searchParams.get('nama'));

Penjelasan: Membaca parameter URL.

Contoh 5 — util

const util = require('util');
console.log(util.format('Halo %s', 'Node'));

Penjelasan: Memformat teks.

EventEmitter (events)

Sumber: https://www.w3schools.com/nodejs/nodejs_events.asp

Module events dipakai untuk membuat, memancarkan, dan mendengarkan event.

Contoh 1 — on dan emit

const EventEmitter = require('events');
const e = new EventEmitter();
e.on('sapa', () => console.log('Halo'));
e.emit('sapa');

Penjelasan: on mendaftarkan listener, emit memicunya.

Contoh 2 — Mengirim data

const EventEmitter = require('events');
const e = new EventEmitter();
e.on('sapa', (n) => console.log('Halo ' + n));
e.emit('sapa', 'Alya');

Penjelasan: Data diteruskan ke listener.

Contoh 3 — once

const EventEmitter = require('events');
const e = new EventEmitter();
e.once('mulai', () => console.log('Sekali'));
e.emit('mulai');
e.emit('mulai');

Penjelasan: Listener hanya berjalan sekali.

Contoh 4 — off

const EventEmitter = require('events');
const e = new EventEmitter();
const f = () => console.log('Hai');
e.on('x', f);
e.off('x', f);
e.emit('x');

Penjelasan: off menghapus listener sehingga tidak ada keluaran.

Contoh 5 — Event error

const EventEmitter = require('events');
const e = new EventEmitter();
e.on('error', (err) => console.log(err.message));
e.emit('error', new Error('Gagal'));

Penjelasan: Menangani event error.

Worker (cluster)

Sumber: https://www.w3schools.com/nodejs/nodejs_cluster.asp

Module cluster membuat beberapa proses worker yang dapat berbagi port server.

Contoh 1 — Primary dan worker

const cluster = require('cluster');

if (cluster.isPrimary) {
  cluster.fork();
} else {
  console.log('Saya worker');
  process.exit();
}

Penjelasan: fork membuat proses worker.

Contoh 2 — ID worker

const cluster = require('cluster');

if (cluster.isPrimary) {
  cluster.fork();
  cluster.fork();
} else {
  console.log(cluster.worker.id);
  process.exit();
}

Penjelasan: Setiap worker memiliki ID.

Contoh 3 — Event exit

const cluster = require('cluster');

if (cluster.isPrimary) {
  cluster.fork();
  cluster.on('exit', () => console.log('Worker selesai'));
} else {
  process.exit();
}

Penjelasan: Primary mengetahui saat worker berhenti.

Contoh 4 — Kirim pesan

const cluster = require('cluster');

if (cluster.isPrimary) {
  const x = cluster.fork();
  x.on('message', (m) => console.log(m));
} else {
  process.send('Halo primary', () => process.exit());
}

Penjelasan: Worker mengirim pesan ke primary.

Contoh 5 — Server bersama

const cluster = require('cluster');

if (cluster.isPrimary) {
  cluster.fork();
  cluster.fork();
} else {
  require('http').createServer((req, res) => res.end('Halo'))
    .listen(8080);
}

Penjelasan: Dua worker melayani port yang sama.

Security and Privacy

Validasi input, batasi akses file, dan jangan membuat worker tanpa batas.

Technical Summary

Modul bawaan, pola event, dan multiproses.

Spesifications

Node.js LTS versi 16 atau lebih baru.

Compability

Berjalan di Windows, macOS, dan Linux.

Reference

• https://www.w3schools.com/nodejs/nodejs_modules.asp
• https://www.w3schools.com/nodejs/nodejs_events.asp
• https://www.w3schools.com/nodejs/nodejs_cluster.asp
