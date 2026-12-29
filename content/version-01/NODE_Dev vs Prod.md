---
tanggal: 26 Desember 2026
judul: NODE JS Development vs Production
kelompok: ""
jenis: 4
ketentuan: pemograman
pemilik: Raisha Robiatus Sholihah
keterangan: Penjelasan NODE JS Development vs Production beserta contoh kode
---

#### General ####
*Development* adalah tahap saat aplikasi masih dikembangkan dan diuji oleh pengembang, sedangkan *production* adalah tahap saat aplikasi berjalan untuk pengguna sungguhan. Analoginya seperti latihan di balik panggung (*development*) dibandingkan pertunjukan langsung di depan penonton (*production*).

Pemisahan perilaku antara *development* dan *production*—umumnya dikendalikan lewat `NODE_ENV`—membantu pengembang melakukan *debugging* secara mendetail saat membangun fitur, sekaligus menjaga performa, keamanan, dan privasi data saat aplikasi melayani pengguna nyata.

#### Attribute ####
- **Topik:** Node.js Development vs. Production
- **Format Dokumen:** Markdown (`.md`)
- **Bahasa:** Bahasa Indonesia
- **Pustaka / Alat Terkait:** `NODE_ENV`, `nodemon`, `cross-env`, `winston`, `helmet`, `express-rate-limit`, `cluster` / PM2

#### Example ####
Contoh pengaturan mode, pemilihan konfigurasi, *logging*, penanganan *error*, dan skrip npm.

##### code snipet 1 #####
```
// cek.js
const isProduction = process.env.NODE_ENV === 'production';
console.log(isProduction ? 'Mode production' : 'Mode development');
```

##### code snipet  #####
```
// database.js
const isProduction = process.env.NODE_ENV === 'production';
const database = isProduction ? 'kampus_prod' : 'kampus_dev';
console.log(`Database: ${database}`);
```

##### code snipet 3 #####
```
// log.js
const isProduction = process.env.NODE_ENV === 'production';
if (!isProduction) console.log('Debug: data sedang diproses');
console.log('Aplikasi berjalan');
```

##### code snipet 4 #####
```
// error.js
try {
  throw new Error('Database gagal terhubung');
} catch (error) {
  const isProduction = process.env.NODE_ENV === 'production';
  console.log(isProduction ? 'Terjadi kesalahan' : error.message);
}
```

##### code snipet 5 #####
```
{
Copy path
scripts: {
Copy path
dev: "cross-env NODE_ENV=development node cek.js"
Copy path
start: "cross-env NODE_ENV=production node cek.js"
Copy path
```

#### Security and Privacy ####
* Pada mode production, hindari mengirim stack trace atau detail error internal ke pengguna akhir agar struktur sistem dan informasi sensitif tidak bocor.
* Pisahkan basis data dan kredensial development dari production supaya data uji coba tidak mencemari data asli.
* Terapkan header keamanan HTTP (seperti helmet), pembatasan laju permintaan (rate limiting), dan pengalihan ke HTTPS pada lingkungan production.
* Atur tingkat logging agar informasi sensitif tidak tercatat berlebihan dan log terstruktur (misalnya format JSON) mudah diaudit.

#### Technical Summary ####
* Development memprioritaskan debugging (pesan error rinci, log lengkap, source map, auto-reload dengan nodemon, data tiruan).
* Production memprioritaskan kecepatan, stabilitas, dan keamanan (pesan error umum, log ringkas/terstruktur, kode terkompilasi/minified, data produksi).
* cross-env menyeragamkan pengaturan NODE_ENV lintas sistem operasi di dalam skrip package.json.
* Pemanfaatan multi-inti CPU dan ketahanan proses di production dapat dilakukan melalui modul cluster atau process manager seperti PM2.

#### Spesifications ####
* Variabel Mode: NODE_ENV (development / production)
* Skrip Lintas OS: cross-env (npm install --save-dev cross-env)
* Logging: winston (winston.format.colorize(), winston.format.json(), file & console transports)
* Keamanan & Proses: helmet, rate limiter, pengalihan HTTPS, cluster / PM2 (exec_mode: "cluster")

#### Compability ####
|Teknologi / Alat|Tingkat Kompatibilitas|Catatan Integrasi|
|----------------|----------------------|-----------------|
|cross-env|Lintas OS (Windows, macOS, Linux)|Menyamakan sintaks NODE_ENV=... di skrip npm|
_nodemon|Umumnya Development|Memulai ulang proses saat berkas berubah selama pengembangan|
|winston|Development & Production|Mendukung format warna untuk dev dan JSON/file untuk prod|
|helmet & Rate Limit|Production (HTTP Server/Framework)|Menambah header keamanan dan membatasi frekuensi request|
PM2 / cluster|Production|Menjalankan banyak worker sesuai jumlah inti CPU|

#### Reference ####
W3Schools. (t.t.). Node.js: Development vs production. Diakses 26 Desember 2026, dari https://www.w3schools.com/nodejs/nodejs_dev_vs_prod.asp
