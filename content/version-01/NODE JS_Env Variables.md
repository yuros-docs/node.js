---
tanggal: 26 Desember 2026
judul: NODE JS Environment Variables
kelompok: ""
jenis: 4
ketentuan: pemograman
pemilik: Raisha Robiatus Sholihah
keterangan: Penjelasan NODE JS Environment Variables beserta contoh kode
---

#### General ####

Environment variables (variabel lingkungan) adalah nilai berbentuk `nama=nilai` yang disimpan di luar kode program dan dibaca oleh aplikasi Node.js saat berjalan melalui objek `process.env`. Ibaratnya, kode program adalah mesin, sedangkan environment variables adalah tombol pengaturannya konfigurasi dapat diubah tanpa membongkar kode.

Manfaat utamanya meliputi pemisahan konfigurasi dari kode sumber, menjaga data sensitif (seperti *password* dan *API key*) agar tidak ikut terunggah ke GitHub, serta memungkinkan satu basis kode berjalan dengan pengaturan berbeda di tahap *development*, *testing*, dan *production*.

#### Attribute ####
- **Topik:** Node.js Environment Variables
- **Format Dokumen:** Markdown (`.md`)
- **Bahasa:** Bahasa Indonesia
- **Runtime / Pustaka Terkait:** Node.js (`process.env`), `dotenv`

#### Example ####
Contoh penerapan variabel lingkungan pada aplikasi Node.js.

##### code snipet 1 #####
```
// sapa.js
const nama = process.env.NAMA || 'Mahasiswa';
console.log(`Halo, ${nama}!`);
```

##### code snipet 2 ##### 
```
// mode.js
if (process.env.NODE_ENV === 'production') {
  console.log('Mode production');
} else {
  console.log('Mode development');
}
```

##### code snipet 3 #####
```
// server.js
const http = require('http');
const PORT = process.env.PORT || 3000;

http.createServer((req, res) => {
  res.end('Server berjalan');
}).listen(PORT, () => console.log(`Port: ${PORT}`));
```

##### code snipet 4 #####
```
# .env
APP_NAME=Aplikasi Kampus
// app.js
require('dotenv').config();
console.log(process.env.APP_NAME);
```

##### code snipet 5 #####
```
// cek.js
if (!process.env.API_KEY) {
  console.log('API_KEY belum diatur!');
  process.exit(1);
}
console.log('API_KEY tersedia');
```


#### Security and Privacy ####
* Jangan menyimpan kredensial, token, password, atau API key secara hardcode di dalam kode sumber yang dikomit ke repositori Git.
* Tambahkan file .env ke dalam .gitignore agar rahasia lokal tidak terekspos, dan sediakan .env.example berisi daftar nama kunci tanpa nilai rahasia.
* Validasi keberadaan variabel wajib saat aplikasi startup (seperti API_KEY) agar aplikasi gagal secara aman (fail-fast) alih-alih berjalan dengan konfigurasi tidak lengkap.
* Pada lingkungan production, kelola variabel sensitif melalui secrets manager atau fitur konfigurasi penyedia hosting (bukan menyalin file .env mentah secara sembarangan).

#### Technical Summary ####
* Node.js mengekspos variabel lingkungan melalui process.env bertipe objek string.
* Nilai bawaan (fallback) dapat ditetapkan menggunakan operator || atau destructuring dengan nilai default (const { PORT = 3000, HOST = 'localhost' } = process.env).
* Variabel sementara dapat diatur langsung di terminal sebelum menjalankan skrip (PORT=3000 node app.js pada Linux/macOS, set PORT=3000 && node app.js pada Windows CMD, atau $env:PORT=3000; node app.js pada PowerShell).
* Paket dotenv memuat pasangan kunci-nilai dari file .env ke process.env saat require('dotenv').config() dipanggil di awal entry point.

#### Spesifications ####
* Akses Variabel: process.env.<NAMA_VARIABEL>
* Pustaka Pengembangan Lokal: dotenv (npm install dotenv)
* Variabel Umum: NODE_ENV, PORT, PATH, HOME
* Konfigurasi Hosting Umum: Heroku (heroku config:set), Docker (docker run -e), Linux systemd (Environment="..." di blok [Service])

#### Compability ####

|Teknologi / Lingkungan|Tingkat Kompatibilitas|Catatan Integrasi|
|----------------------|----------------------|-----------------|
|Node.js (process.env)|Bawaan (Native)|Tersedia langsung tanpa instalasi paket tambahan|
|dotenv|Tinggi|Umum digunakan pada lingkungan development berbasis file .env|
|Linux / macOS Shell|Tinggi|Mendukung sintaks KEY=val perintah dan export KEY=val|
|Windows CMD & PowerShell|Tinggi|Menggunakan set / && di CMD atau $env:KEY / ; di PowerShell|
|Docker & systemd|Tinggi|Variabel diinjeksi lewat flag -e, env file, atau unit service|

#### Reference ####
W3Schools. (t.t.). Node.js environment variables. Diakses 26 Desember 2026, dari https://www.w3schools.com/nodejs/nodejs_environment.asp
