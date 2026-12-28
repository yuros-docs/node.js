---
date: 2026-12-28 T09:00:00+07:00
title: "Node.js Child Process"
group: "Node.js"
sorts: 87
terms: "programming"
owner: Mutiara Firsty Medinna
description: "Penjelasan dan contoh Child Process pada Node.js"
---

## General
### Child Process Module
- Modul untuk menjalankan proses lain dari program Node.js, misalnya perintah sistem atau file JavaScript lain
  

## Attribute
- `exec()` / `execFile()`: Menjalankan perintah dan menampung hasilnya
- `spawn()`:	Menjalankan proses dengan output bertahap
- `fork()`: Proses Node.js baru dengan jalur pesan
- `cluster.isPrimary`:	Mengecek proses utama
- `cluster.fork()`	Membuat worker
- `new Worker()`: Membuat worker thread
- `postMessage()`:	Mengirim pesan antar thread


## Example

### Child Process Module 
#### Code Snipet 1: `exec()`: menjalankan perintah
```
const { exec } = require('child_process');

exec('node --version', (err, stdout) => {
  if (err) throw err;
  console.log(stdout);
});
```
#### Code Snipet 2: `execFile()` menjalankan program tanpa shell
```
const { execFile } = require('child_process');

execFile('node', ['--version'], (err, stdout) => {
  if (err) throw err;
  console.log(stdout);
});
```
#### Code Snipet 3: `spawn()` menerima output secara bertahap
```

```
#### Code Snipet 4: `close` untuk melihat kode keluar
```
const { spawn } = require('child_process');

const child = spawn('node', ['-e', 'process.exit(0)']);
child.on('close', (code) => console.log(`Selesai dengan kode ${code}`));
```
#### Code Snipet 5: `fork() proses Node.js baru yang bisa bertukar pesan`
```
const { fork } = require('child_process');

if (process.argv[2] === 'anak') {
  process.send('Halo dari anak');
  process.disconnect();
} else {
  const child = fork(__filename, ['anak']);
  child.on('message', (pesan) => console.log(pesan));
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
- W3Schools. (n.d.). Node.js child process module. https://www.w3schools.com/nodejs/nodejs_child_process.asp




