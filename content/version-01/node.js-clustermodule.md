---
date: 2026-12-28 T09:00:00+07:00
title: "Node.js Child Process"
group: "Node.js"
sorts: 68
terms: "programming"
owner: Mutiara Firsty Medinna
description: "Penjelasan dan contoh Cluster Module pada Node.js"
---
Date
---

## General

### Cluster Module
- Node.js secara bawaan berjalan single-threaded. Cluster membuat beberapa proses worker agar aplikasi bisa memakai banyak inti CPU, dan worker dapat berbagi port server yang sama.
  
## Attribute
- `exec()` / `execFile()`: Menjalankan perintah dan menampung hasilnya
- `spawn()`:	Menjalankan proses dengan output bertahap
- `fork()`: Proses Node.js baru dengan jalur pesan
- `cluster.isPrimary`:	Mengecek proses utama
- `cluster.fork()`	Membuat worker
- `new Worker()`: Membuat worker thread
- `postMessage()`:	Mengirim pesan antar thread


## Example

### Cluster Module
#### Code Snipet 1: Membuat 1 worker
```
const cluster = require('cluster');

if (cluster.isPrimary) {
  cluster.fork();
} else {
  console.log('Saya worker');
  process.exit();
}
```
#### Code Snipet 2: Membuat beberapa worker
```
const cluster = require('cluster');

if (cluster.isPrimary) {
  for (let i = 0; i < 3; i++) cluster.fork();
} else {
  console.log(`Worker ${process.pid}`);
  process.exit();
}
```
#### Code Snipet 3: Mengetahui worker selesai
```
const cluster = require('cluster');

if (cluster.isPrimary) {
  cluster.fork();
  cluster.on('exit', (worker) => console.log(`Worker ${worker.id} selesai`));
} else {
  process.exit();
}
```
#### Code Snipet 4: Mengirim pesan dari worker
```
const cluster = require('cluster');

if (cluster.isPrimary) {
  const worker = cluster.fork();
  worker.on('message', (pesan) => {
    console.log(pesan);
    worker.kill();
  });
} else {
  process.send('Halo dari worker');  
}
```
#### Code Snipet 5: Server yang berbagi dengan port
```
const cluster = require('cluster');

const http = require('http');

if (cluster.isPrimary) {
  cluster.fork();
  cluster.fork();
} else {
  http.createServer((req, res) => res.end(`Worker ${process.pid}`)).listen(3000);
}
```

## Security and Privacy
- Jangan memasukkan input pengguna langsung ke exec() karena bisa terjadi command injection.

## Technical Summary
- Child Process dan Cluster memakai proses terpisah dengan memori masing-masing.

## Spesifications
- Bahasa: Node.js atau lebih baru


## Compability
Teknologi | Keterangan | 
| --- | --- | 
| Node.js | Didukung | 
| Browser | Tidak tersedia | 


## Reference
- W3Schools. (n.d.). Node.js cluster module. https://www.w3schools.com/nodejs/nodejs_cluster.asp




