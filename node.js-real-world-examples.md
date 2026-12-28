| | |
| --- | --- |
| **date** | 2026-12-24T09:00:00+07:00 |
| **title** | Node.js Real-World Examples |
| **group** | Node.js |
| **sorts** | 4 |
| **terms** | programing |
| **owner** | Selly Chandra Kirana |
| **description** | Transliterasi dan contoh penerapan nyata Node.js dalam pengembangan aplikasi web, REST API, server real-time, dan pengelolaan file. |

## General

Node.js adalah runtime JavaScript lintas platform yang berjalan di atas V8 engine milik Google Chrome. Di dunia nyata, Node.js banyak dipakai untuk membangun aplikasi yang membutuhkan banyak operasi I/O (input/output), REST API berbasis JSON, *streaming* data, *microservices*, hingga aplikasi *real-time* seperti *live chat* dan kolaborasi dokumen. Karena sifatnya yang *non-blocking* dan *asynchronous*, satu server Node.js bisa menangani banyak permintaan secara bersamaan dengan efisien.

## Attribute

Dokumentasi ini mencakup beberapa komponen utama yang sering digunakan pada penerapan nyata Node.js:
- **HTTP & Express** – Membuat server web dan *routing* untuk REST API.
- **File System (`fs`)** – Membaca, menulis, dan melakukan *streaming* file di sisi server.
- **Event & Asynchronous Pattern** – Menangani proses secara tidak langsung (*callback*, `async/await`) agar aplikasi tidak macet.
- **JSON Handling** – Mengirim dan menerima data terstruktur antar klien dan server.

## Example

### code snipet 1
**REST API Sederhana (Daftar Tugas / Todo API dengan Express)**
```javascript
const express = require('express');
const app = express();
app.use(express.json());

let todos = [
  { id: 1, title: 'Belajar Node.js', done: false },
  { id: 2, title: 'Upload tugas ke GitHub', done: true }
];

app.get('/api/todos', (req, res) => {
  res.json(todos);
});

app.post('/api/todos', (req, res) => {
  const newTodo = {
    id: todos.length + 1,
    title: req.body.title,
    done: false
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

app.listen(3000, () => console.log('Server berjalan di port 3000'));
```

### code snipet 2
**Server HTTP Bawaan Tanpa Framework**
```javascript
const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Halo, ini server Node.js sederhana!');
  } else if (req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Halaman Tentang Kami');
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Halaman tidak ditemukan');
  }
});

server.listen(8080, () => console.log('Akses di http://localhost:8080'));
```

### code snipet 3
**Streaming File Besar (Efisiensi Memori)**
```javascript
const fs = require('fs');

const readStream = fs.createReadStream('input.txt', 'utf8');
const writeStream = fs.createWriteStream('output.txt');

readStream.pipe(writeStream);

writeStream.on('finish', () => {
  console.log('File selesai disalin menggunakan stream.');
});
```

### code snipet 4
**Mengambil Data dari API Eksternal (`fetch` Async/Await)**
```javascript
async function getUserData() {
  try {
    const response = await fetch('[https://jsonplaceholder.typicode.com/users/1](https://jsonplaceholder.typicode.com/users/1)');
    const data = await response.json();
    console.log(`Nama: ${data.name}, Email: ${data.email}`);
  } catch (error) {
    console.error('Gagal mengambil data:', error.message);
  }
}

getUserData();
```

### code snipet 5
**Pencatatan Log Aktivitas ke File (Simple Logger)**
```javascript
const fs = require('fs');

function writeLog(message) {
  const time = new Date().toISOString();
  const logEntry = `[${time}]${message}\n`;

  fs.appendFile('app.log', logEntry, (err) => {
    if (err) console.error('Gagal menulis log:', err);
  });
}

writeLog('Server berhasil dijalankan');
writeLog('User baru mengakses endpoint /api/todos');
```

## Security and Privacy

Saat menjalankan aplikasi Node.js di lingkungan nyata, ada beberapa hal keamanan yang wajib diperhatikan:
- **Validasi Input:** Selalu periksa dan bersihkan data dari pengguna (`req.body`, `req.query`) untuk mencegah *injection* atau *crash*.
- **Environment Variables:** Simpan API key, password database, dan token di file `.env`, bukan langsung di kode sumber yang di-push ke GitHub.
- **Dependency Updates:** Gunakan `npm audit` secara rutin untuk mengecek celah keamanan pada paket pihak ketiga.
- **HTTPS & Header Keamanan:** Gunakan HTTPS saat produksi serta *middleware* seperti `helmet` untuk mengamankan header HTTP.

## Technical Summary

Node.js menggunakan model *event-driven* dan *non-blocking I/O* sehingga cocok untuk aplikasi yang banyak menunggu proses jaringan, database, atau sistem file tanpa memblokir eksekusi proses lainnya. Karena berbasis JavaScript, pengembang bisa memakai bahasa yang sama di sisi *frontend* maupun *backend* (*full-stack*). Contoh nyata di industri mencakup penggunaan Node.js oleh perusahaan seperti PayPal, Netflix, Uber, dan LinkedIn untuk melayani jutaan permintaan secara cepat.

## Spesifications

- **Bahasa:** JavaScript (ES6+)
- **Runtime:** Node.js (berbasis Google Chrome V8 engine)
- **Arsitektur:** *Single-threaded event loop*, *non-blocking asynchronous I/O*
- **Package Manager:** npm (Node Package Manager)
- **Format Data Utama:** JSON, *plain text*, HTML, *binary streams*

## Compability

| Teknologi / Platform | Status Kompatibilitas | Keterangan |
| --- | --- | --- |
| Windows, Linux, macOS | Didukung | Berjalan lintas platform tanpa perubahan kode besar |
| Framework Backend (Express, Restify) | Didukung | Populer untuk REST API dan *microservices* |
| Database (MySQL, MongoDB, dll.) | Didukung | Tersedia driver resmi maupun library via npm |
| WebSockets / Socket.io | Didukung | Digunakan untuk fitur *real-time* seperti chat |

## Reference

- W3Schools. (n.d.). *Node.js Real-World Examples*.  https://www.w3schools.com/nodejs/nodejs_real_world_examples.asp
