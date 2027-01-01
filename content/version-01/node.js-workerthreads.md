---
date: 2026-12-28T09:00:00+07:00
title: "Node.js Worker Threads"
group: "Node.js"
sorts: 89
terms: "framework"
owner: Mutiara Firsty Medinna
description: "Penjelasan dan contoh Worker Threads pada Node.js"
---

## General

## Example
### Worker Threads
#### Code Snipet 1: Membuat worker thread
```
const { Worker, isMainThread } = require('worker_threads');

if (isMainThread) {
  new Worker(__filename);
} else {
  console.log('Halo dari thread');
}
```
#### Code Snipet 2: Mengirim pesan dari thread utama
```
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');

if (isMainThread) {
  new Worker(__filename).on('message', (pesan) => console.log(pesan));
} else {
  parentPort.postMessage('Selesai');
}
```
#### Code Snipet 3: Mengirim data dengan workerData
```
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');

if (isMainThread) {
  new Worker(__filename, { workerData: 'Budi' });
} else {
  console.log(`Halo ${workerData}`);
}
```
#### Code Snipet 4: Perhitungan di worker
```
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');

if (isMainThread) {
  new Worker(__filename, { workerData: 100 })
    .on('message', (hasil) => console.log(hasil)); // 5050
} else {
  let total = 0;
  for (let i = 1; i <= workerData; i++) total += i;
  parentPort.postMessage(total);
}
```
#### Code Snipet 5: Komunikasi dua arah
```
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');

if (isMainThread) {
  const worker = new Worker(__filename);
  worker.on('message', (pesan) => console.log(pesan));
  worker.postMessage('Ping');
} else {
  parentPort.once('message', (pesan) => parentPort.postMessage(`${pesan} - Pong`));
}
```

## Security and Privacy
- Jangan memasukkan input pengguna langsung ke exec() karena bisa terjadi command injection.

## Technical Summary
- Worker Threads berjalan dalam satu proses dan bisa berbagi memori.

## Spesifications
- Bahasa: Node.js atau lebih baru


## Compability
Teknologi | Keterangan | 
| --- | --- | 
| Node.js | Didukung | 
| Browser | Tidak tersedia | 


## Reference
- W3Schools. (n.d.). Node.js worker threads module. https://www.w3schools.com/nodejs/nodejs_worker_threads.asp


