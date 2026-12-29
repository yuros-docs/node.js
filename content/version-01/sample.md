# 4. Materi Node.js


## 4.1. NODE.JS HOME

**Sumber:** [https://www.w3schools.com/nodejs/](https://www.w3schools.com/nodejs/)

Node.js menggunakan model event-driven dan non-blocking sehingga dapat menangani banyak koneksi. Node.js dapat membuat web server, REST API, aplikasi real-time, CLI tools, aplikasi database, dan program IoT.


### Contoh 1 — Menjalankan file

```node.js
node app.js
```

> Penjelasan: Memulai program JavaScript dari terminal.


### Contoh 2 — Pesan CLI

```node.js
console.log('Hello Node.js');
```

> Penjelasan: console.log menampilkan pesan pada terminal.


### Contoh 3 — Memakai module os

```node.js
const os = require('os');
console.log(os.platform());
```

> Penjelasan: require memuat built-in module OS.


### Contoh 4 — Memasang package

```node.js
npm install express
```

> Penjelasan: npm memasang package Express ke project.


### Contoh 5 — Membuat project npm

```node.js
npm init -y
```

> Penjelasan: Membuat package.json dengan konfigurasi default.


## 4.2. NODE.JS INTRO

**Sumber:** [https://www.w3schools.com/nodejs/nodejs_intro.asp](https://www.w3schools.com/nodejs/nodejs_intro.asp)

Node.js adalah runtime JavaScript open-source berbasis engine V8 yang berjalan di luar browser. Arsitektur asynchronous dan event-driven membuatnya efisien untuk aplikasi I/O-heavy, API, server, dan real-time.


### Contoh 1 — Hello Node.js

```node.js
console.log('Hello from Node.js!');
```

> Penjelasan: Menjalankan JavaScript di sisi server.


### Contoh 2 — Membaca file asynchronous

```node.js
const fs = require('fs');
fs.readFile('data.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});
```

> Penjelasan: fs.readFile tidak memblokir proses saat menunggu file.


### Contoh 3 — Web server

```node.js
const http = require('http');
http.createServer((req,res) => {
  res.end('Hello World');
}).listen(8080);
```

> Penjelasan: Membuat server HTTP pada port 8080.


### Contoh 4 — Module path

```node.js
const path = require('path');
console.log(path.basename('/tmp/app.js'));
```

> Penjelasan: Module path membantu mengolah lokasi file.


### Contoh 5 — Informasi platform

```node.js
const os = require('os');
console.log(os.platform(), os.cpus().length);
```

> Penjelasan: Module os membaca informasi sistem.


## 4.3. NODE.JS GET STARTED

**Sumber:** [https://www.w3schools.com/nodejs/nodejs_get_started.asp](https://www.w3schools.com/nodejs/nodejs_get_started.asp)

Untuk memulai Node.js, unduh versi LTS dari nodejs.org, instal, lalu verifikasi node dan npm. Program pertama dapat dibuat dalam myfirst.js dan diakses melalui localhost:8080.

```powershell
winget install OpenJS.NodeJS.LTS
node --version
npm --version
```

Pasang Node.js versi LTS melalui installer resmi atau winget. Setelah instalasi selesai, buka PowerShell baru dan pastikan node serta npm sudah masuk ke PATH.


### Instalasi Windows — Node.js LTS


### Contoh 1 — Cek instalasi

```node.js
node --version
npm --version
```

> Penjelasan: Menampilkan versi Node.js dan npm.


### Contoh 2 — Membuat file server

```node.js
const http = require('http');
http.createServer((req,res) => {
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end('Hello World!');
}).listen(8080);
```

> Penjelasan: Server membalas request dengan Hello World.


### Contoh 3 — Menjalankan server

```node.js
node myfirst.js
```

> Penjelasan: Menjalankan file server dari command line.


### Contoh 4 — Menguji lewat browser

```node.js
http://localhost:8080
```

> Penjelasan: URL lokal menampilkan response server.


### Contoh 5 — Membuat package project

```node.js
mkdir node-belajar
cd node-belajar
npm init -y
```

> Penjelasan: Membuat folder dan package.json untuk project.




