
|date: |2026-12-24T09:00:00+07:00|
|----------|---------|
|title: |"Node.js HOME, Node.js INTRO, dan Node.js GET STARTED"|
|group:| "Node.js Programming"|
|sorts: |1|
|terms: |"programing"|
|owner:| Ideta Aicida Nurhaliza|
|description:|Dokumentasi mengenai pengenalan Node.js, fungsi, keunggulan, pemrograman asinkron, modul bawaan, NPM, serta langkah awal instalasi dan menjalankan program Node.js disertai contoh kode|

### NODE.JS
Node.js menggunakan model yang didorong oleh peristiwa dan tidak memblokir.Ia dapat menangani banyak koneksi sekaligus tanpa menunggu satu selesai sebelum memulai yang lain.Hal ini membuatnya sangat cocok untuk aplikasi real-time dan situs web dengan trafik tinggi.

Berikut beberapa contoh apa yang bisa Anda bangun dengan Node.js:
- Server web dan situs web
- API REST
- Aplikasi real-time (seperti chat)
- Alat baris perintah
- Bekerja dengan file dan basis data
- IoT dan kontrol perangkat keras

Cara menjalankan kode Node Js
Simpan kode Anda dalam file, misalnya, lalu jalankan di terminal atau command prompt dengan:app.js

Node.Js Modul Bawaan 
Node.js dilengkapi dengan banyak modul bawaan untuk membantu Anda bekerja dengan file, server, jalur, sistem operasi, dan lainnya.Anda dapat menggunakannya dengan mengimpornya dengan .require()

NPM adalah manajer paket untuk Node.js.
Ini membantu Anda menginstal dan mengelola paket pihak ketiga (perpustakaan) untuk menambahkan lebih banyak fitur ke aplikasi Anda.

### 5 Contoh:
1. Menampilkan tulisan Hello World pada terminal

console.log("Hello World");

2. Menampilkan informasi nama menggunakan console.log

console.log("Nama saya Aicida");

3. Menghitung hasil penjumlahan dua angka

let angka1 = 10;

let angka2 = 5;

console.log(angka1 + angka2);

4. Menyimpan informasi jurusan dalam variabel

let jurusan = "Ilmu Perpustakaan";

console.log(jurusan);

5. Menampilkan beberapa informasi secara berurutan

console.log("Universitas Islam Negeri Jakarta");

console.log("Fakultas Adab dan Humaniora");

console.log("Kelas 3C");

## NODE.JS INTRO
Node.js adalah runtime JavaScript gratis dan open-source yang berjalan di Windows, Mac, Linux, dan lainnya.
Ini memungkinkan Anda menjalankan kode JavaScript di luar browser web, memungkinkan pengembangan sisi server dengan JavaScript.
Dibangun di atas mesin JavaScript V8 Chrome, Node.js dirancang untuk membangun aplikasi jaringan yang dapat diskalakan secara efisien.

### Kenapa Node.Js
Node.js unggul dalam menangani banyak koneksi secara bersamaan dengan overhead minimal, menjadikannya sempurna untuk:

- Aplikasi waktu nyata (chat, gaming, alat kolaborasi)
- API dan mikrolayanan
- Aplikasi streaming data
- Alat baris perintah
- Aplikasi web sisi server
Arsitektur non-blocking dan berbasis event membuatnya sangat efisien untuk beban kerja berat I/O.

### Pemrograman Asikron
Node.js menggunakan pemrograman asinkron (non-blocking).Ini berarti perangkat ini bisa terus bekerja sambil menunggu tugas seperti membaca file atau berbicara dengan database.Dengan kode asinkron, Node.js dapat menangani banyak hal sekaligus—membuatnya cepat dan efisien.

### Yang dilakukan Node.Js
- Server Web: Buat aplikasi jaringan yang cepat dan skalabel
- Operasi File: Membaca, menulis, dan mengelola file di server
- Interaksi Database: Bekerja dengan database seperti MongoDB, MySQL, dan lainnya
- API: Membangun layanan RESTful dan API GraphQL
- Waktu nyata: Tangani WebSocket untuk aplikasi langsung
- Alat CLI: Buat aplikasi baris perintah

### Apa itu Node.Js File
Node.js file berisi kode yang berjalan di server. Biasanya mereka memiliki ekstensi dan bisa dimulai dengan perintah tersebut..jsnode

- File Node.js menjalankan tugas ketika peristiwa tertentu terjadi (seperti permintaan web)
- Mereka harus dimulai di server agar ada efek
- Mereka menggunakan sintaks JavaScript

Node.Js versi & LTS:
Node.js merilis versi utama baru setiap enam bulan.Untuk stabilitas, gunakan versi LTS (Long Term Support) untuk proyek produksi.

### 5 Contoh:
1. Menampilkan pesan melalui lingkungan Node.js

console.log("Hello from Node.js!");

2. Menyimpan nama menggunakan variabel const

const nama = "Aicida";

console.log(nama);

3. Menghitung luas persegi dengan mengalikan sisi

let sisi = 5;

let luas = sisi * sisi;

console.log(luas);

4. Membuat dan memanggil fungsi untuk menampilkan pesan

function salam() {

  console.log("Selamat datang!");
  
}

salam();

5. Menentukan hasil berdasarkan nilai menggunakan if dan else

let nilai = 85;

if (nilai >= 75) {

  console.log("Lulus");
  
} else {

  console.log("Tidak Lulus");
  
}

## NODE.JS GET STARTED
Untuk memulai penggunaan Node.js, pengguna perlu mengunduh dan menginstal Node.js melalui website resminya, yaitu nodejs.org.

Pengguna disarankan memilih versi LTS (Long Term Support) karena versi tersebut mendapatkan dukungan dan pemeliharaan dalam jangka waktu tertentu.

Setelah instalasi selesai, pengguna dapat memeriksa keberhasilan instalasi melalui terminal dengan perintah node --version dan npm --version.

Jika perintah tidak dapat dijalankan, pengguna dapat mencoba membuka kembali terminal atau memastikan Node.js sudah ditambahkan ke dalam PATH sistem.

Setelah berhasil diinstal, pengguna dapat membuat file JavaScript dan menjalankannya menggunakan Node.js. Salah satu contoh awal adalah membuat server sederhana yang menampilkan tulisan Hello World melalui browser.

### 5 Contoh:
1. Memeriksa versi Node.js yang terinstal

node --version

2. Memeriksa versi Node Package Manager

npm --version

3. Menjalankan file app.js menggunakan Node.js

node app.js

4. Membuat server HTTP sederhana pada port 8080

const http = require('http');

const server = http.createServer((req, res) => {

  res.end('Hello World!');
  
});

server.listen(8080);

5. Membuat server yang menampilkan pesan ketika diakses melalui browser pada port 3000

const http = require('http');


http.createServer((req, res) => {

  res.writeHead(200, {
  
    'Content-Type': 'text/plain'
  });
  

  res.end('Selamat Datang di Website Saya');
  
}).listen(3000);
