---
date: 2026-12-24T09:00:00+07:00
title: "Node.js INTRO"
group: "Node.js Programming"
sorts: 2
terms: "programming"
owner: "Ideta Aicida Nurhaliza"
description: "Dokumentasi mengenai runtime Node.js berbasis V8, pemrograman asinkron, siklus rilis LTS, kegunaan utama, serta contoh sintaks dasar."
---

## General
Node.js adalah *runtime* JavaScript gratis dan *open-source* yang berjalan di Windows, macOS, Linux, dan platform lain. Dibangun di atas mesin V8 Chrome, Node.js memungkinkan eksekusi JavaScript di luar *browser* untuk pengembangan sisi server, API/mikrolayanan, *streaming* data, WebSocket, operasi file, interaksi basis data (seperti MongoDB dan MySQL), serta alat CLI.

### Pemrograman Asinkron & Versi LTS
Pemrograman asinkron (*non-blocking*) memungkinkan Node.js tetap melayani permintaan lain selagi menunggu proses I/O selesai. Node.js merilis versi utama baru setiap enam bulan, dan versi **LTS** (*Long Term Support*) direkomendasikan untuk stabilitas produksi.

## Attribute
- **Mesin JavaScript:** V8 (Chrome)
- **Lisensi:** Gratis dan *open-source*
- **Siklus Rilis:** Versi utama tiap 6 bulan; LTS untuk produksi
- **Deklarasi Contoh:** `const`, `let`, fungsi, percabangan `if`/`else`

## Example

### code snippet 1
Menampilkan pesan melalui lingkungan Node.js.
```
console.log("Hello from Node.js!");
```

### code snippet 2
Menyimpan nama menggunakan variabel const.

```const nama = "Aicida";

console.log(nama);
```

### code snippet 3
Menghitung luas persegi dengan mengalikan sisi.

```
let sisi = 5;
let luas = sisi * sisi;

console.log(luas);
```

### code snippet 4
Membuat dan memanggil fungsi untuk menampilkan pesan.

```
function salam() {
  console.log("Selamat datang!");
}

salam();

```

### code snippet 5
Menentukan hasil berdasarkan nilai menggunakan if dan else.

```
let nilai = 85;

if (nilai >= 75) {
  console.log("Lulus");
} else {
  console.log("Tidak Lulus");
}
```

## Security and Privacy
- Gunakan rilis LTS yang masih mendapat dukungan keamanan agar patch kerentanan pada runtime dan V8 tetap tersedia.
- Tangani error pada operasi asinkron secara eksplisit untuk mencegah unhandled rejection atau kebocoran stack trace sensitif ke klien.

## Technical Summary
Berkas .js dijalankan oleh proses Node.js di sisi server menggunakan sintaks ECMAScript modern yang didukung mesin V8, dengan penjadwalan tugas event-driven untuk beban kerja I/O tinggi.

## Specifications
|Aspek|Spesifikasi|
|----------|--------|
|Engine|Chrome V8|
|Rilis Produksi|LTS (Long Term Support)|
|Frekuensi Rilis Mayor|Tiap 6 bulan|
|Jenis Beban Kerja OptimalI|/O-bound, real-time, API|

## Compatibility
|Lingkungan / Integrasi|Status|Catatan|
|---------|---------|--------|
|Server Web & API REST/GraphQL|Didukung penuh|Cocok untuk layanan konkuren tinggi|
|MongoDB & MySQL|Didukung penuh|Melalui pustaka klien resmi/komunitas|
|WebSocket / Real-Time|Didukung penuh|Mendukung komunikasi dua arah|

## Reference
- OpenJS Foundation. (n.d.). Node.js releases. Node.js Documentation. https://nodejs.org/en/about/previous-releases
- W3Schools. (2024). Node.js Introduction. Refsnes Data. https://www.w3schools.com/nodejs/nodejs_intro.asp
