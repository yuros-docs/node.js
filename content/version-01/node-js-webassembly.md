---
date: 2026-12-29T09:00:00+07:00
title: "Node.js WebAssembly"
group: "Node.js"
sorts: 94
terms: "programing"
owner: Dimas Adikara Syamsuddin
description: "Penjelasan dan contoh dari Node.js WebAssembly."
---

## General

**WebAssembly (Wasm)** adalah format instruksi biner tingkat rendah yang dirancang sebagai target kompilasi portabel bagi bahasa pemrograman tingkat tinggi seperti C, C++, dan Rust. Berbeda dengan JavaScript yang ditulis dan dibaca langsung oleh manusia, WebAssembly tidak dimaksudkan untuk ditulis secara manual, melainkan dihasilkan melalui proses kompilasi dari bahasa lain agar dapat dijalankan di browser maupun di **Node.js**.

Node.js mendukung WebAssembly secara bawaan melalui objek global `WebAssembly` (sejak Node.js versi 8 ke atas). Kehadiran WebAssembly memungkinkan pengembang Node.js untuk menggabungkan fleksibilitas JavaScript dengan kecepatan komputasi tingkat rendah—sangat ideal untuk tugas berat seperti pemrosesan gambar, kriptografi, kompresi data, atau perhitungan matematis intensif.

## Attribute

Beberapa karakteristik dan komponen utama dari *WebAssembly* di lingkungan Node.js meliputi:

* **Format Biner (*Binary Format*):** Ukuran berkas `.wasm` sangat ringkas sehingga proses pemuatan (*loading*) dan eksekusinya jauh lebih cepat dibandingkan teks JavaScript biasa.
* **Performa Mendekati Native (*Near-Native Performance*):** Kode dieksekusi dengan kecepatan yang hampir setara dengan kode mesin asli (*native machine code*).
* **Independen terhadap Platform (*Platform Independent*):** Berkas `.wasm` yang sama dapat berjalan secara konsisten di berbagai sistem operasi, browser web, maupun runtime Node.js.
* **Keamanan Terisolasi (*Sandboxed Safety*):** Berjalan di dalam lingkungan terisolasi (*sandbox*) dengan model keamanan yang ketat.
* **API Utama `WebAssembly`:** Node.js menyediakan antarmuka inti seperti `WebAssembly.instantiate()`, `WebAssembly.compile()`, `WebAssembly.Module`, `WebAssembly.Instance`, dan `WebAssembly.Memory` untuk memuat serta mengelola modul Wasm.

## Example

Berikut adalah lima contoh sederhana penggunaan WebAssembly di Node.js dengan skenario yang berbeda-beda.

### code snipet 1

**Memuat dan Menjalankan Berkas `.wasm` Sederhana di Node.js**

```javascript
const fs = require('fs');

async function jalankanWasm() {
  const wasmBuffer = fs.readFileSync('./tambah.wasm');
  const { instance } = await WebAssembly.instantiate(wasmBuffer);

  // Memanggil fungsi 'tambah' yang diekspor dari modul Wasm
  const hasil = instance.exports.tambah(10, 25);
  console.log('Hasil penjumlahan:', hasil);
}

jalankanWasm();
```

### code snipet 2

**Mengirim Fungsi JavaScript (*Import Object*) ke dalam Modul WebAssembly**

```javascript
const fs = require('fs');

async function jalankanDenganImport() {
  const wasmBuffer = fs.readFileSync('./log_angka.wasm');

  const importObject = {
    env: {
      cetakKeKonsol: (angka) => {
        console.log('Angka dari Wasm:', angka);
      }
    }
  };

  const { instance } = await WebAssembly.instantiate(wasmBuffer, importObject);
  instance.exports.mulaiProses();
}

jalankanDenganImport();
```

### code snipet 3

**Memvalidasi Buffer WebAssembly Sebelum Dikompilasi**

```javascript
const fs = require('fs');

const wasmBuffer = fs.readFileSync('./hitung.wasm');

if (WebAssembly.validate(wasmBuffer)) {
  console.log('Berkas WebAssembly valid dan siap dikompilasi.');
} else {
  console.log('Berkas WebAssembly tidak valid!');
}
```

### code snipet 4

**Berbagi Memori Linear antara Node.js dan WebAssembly (`WebAssembly.Memory`)**

```javascript
// Membuat memori linear sebesar 1 halaman (64 KiB)
const memory = new WebAssembly.Memory({ initial: 1 });
const arrayData = new Uint32Array(memory.buffer);

// Menulis angka ke memori bersama
arrayData[0] = 42;
arrayData[1] = 100;

console.log('Data di indeks 0:', arrayData[0]);
console.log('Data di indeks 1:', arrayData[1]);
```

### code snipet 5

**Menggunakan `WebAssembly.compile()` untuk Membuat Beberapa Instance dari Satu Modul**

```javascript
const fs = require('fs');

async function buatDuaInstance() {
  const wasmBuffer = fs.readFileSync('./kalkulator.wasm');
  const modul = await WebAssembly.compile(wasmBuffer);

  const instance1 = await WebAssembly.instantiate(modul);
  const instance2 = await WebAssembly.instantiate(modul);

  console.log('Instance 1:', instance1.exports.kali(3, 4));
  console.log('Instance 2:', instance2.exports.kali(5, 6));
}

buatDuaInstance();
```

## Security and Privacy

WebAssembly dirancang dengan fokus keamanan yang sangat ketat, terutama saat dijalankan di dalam Node.js:

* **Eksekusi Terisolasi (*Sandboxed Execution*):** Modul WebAssembly berjalan di dalam memori linear yang terpisah dari memori utama sistem operasi dan JavaScript. Modul Wasm tidak dapat mengakses sistem berkas (*file system*), jaringan, atau variabel lingkungan secara langsung kecuali izin tersebut diberikan secara eksplisit oleh host (Node.js) melalui *import object* atau antarmuka WASI.
* **Perlindungan Tipe dan Memori:** Validasi ketat saat kompilasi mencegah kesalahan akses memori di luar batas (*buffer overflow* ke luar *sandbox*) yang sering terjadi pada kode native C/C++ biasa.
* **Prinsip Hak Akses Minimal:** Pengembang sebaiknya hanya meneruskan fungsi-fungsi JavaScript yang benar-benar dibutuhkan ke dalam `importObject` agar permukaan serangan (*attack surface*) tetap minimal.

## Technical Summary

Secara teknis, Node.js memanfaatkan mesin JavaScript **V8** yang memiliki kompilator WebAssembly bawaan (*Liftoff* untuk kompilasi cepat dan *TurboFan* untuk optimasi tinggi):

1. **Alur Eksekusi:** Berkas biner `.wasm` dibaca sebagai `Buffer` atau `Uint8Array`, kemudian divalidasi, dikompilasi menjadi `WebAssembly.Module`, dan diinstansiasi menjadi `WebAssembly.Instance` yang mengekspos fungsi-fungsi (`exports`).
2. **Interoperabilitas:** Pertukaran data dasar antara JavaScript dan Wasm menggunakan tipe angka (*integer* dan *floating-point*), sedangkan data kompleks seperti string atau array dipertukarkan melalui *Linear Memory* (`ArrayBuffer` / `TypedArray`).
3. **WASI (*WebAssembly System Interface*):** Node.js juga menyediakan modul eksperimental/bawaan `node:wasi` agar modul WebAssembly dapat berinteraksi dengan sistem operasi (seperti membaca berkas) secara aman dan terstandarisasi.

## Spesifications

* **Kategori Teknologi:** Format Instruksi Biner Portabel & Runtime Komputasi Kinerja Tinggi.
* **Standar:** Spesifikasi resmi **W3C WebAssembly Core Specification**.
* **Ekstensi Berkas:** `.wasm` (format biner) dan `.wat` (*WebAssembly Text Format* untuk representasi teks yang dapat dibaca manusia).
* **Tipe Data Bawaan:** `i32`, `i64`, `f32`, `f64` (serta tipe referensi dan SIMD pada ekstensi modern).
* **Dukungan Node.js:** Didukung secara bawaan sejak **Node.js v8.0.0** tanpa memerlukan pustaka eksternal.

## Compability

Tabel berikut merangkum kompatibilitas bahasa pemrograman sumber dan dukungan lingkungan eksekusi untuk WebAssembly bersama Node.js:

| Bahasa / Lingkungan | Alat Kompilasi ke Wasm | Dukungan di Node.js | Keterangan |
| :--- | :--- | :--- | :--- |
| **Rust** | `wasm-pack`, `rustc` | Penuh | Sangat populer karena manajemen memori aman tanpa *garbage collector*. |
| **C / C++** | Emscripten (`emcc`), Clang | Penuh | Ideal untuk memporting pustaka C/C++ lama agar berjalan di Node.js. |
| **AssemblyScript** | `asc` (TypeScript-like) | Penuh | Memudahkan pengembang JavaScript/TypeScript menulis kode Wasm. |
| **Go** | `GOOS=js GOARCH=wasm` / TinyGo | Penuh | Mendukung kompilasi ke Wasm; TinyGo menghasilkan ukuran berkas lebih kecil. |
| **Node.js Runtime** | Mesin V8 bawaan | Penuh (v8.0+) | Mendukung `WebAssembly` global API serta modul `node:wasi`. |

## Reference

- W3Schools. (2026). *Node.js WebAssembly*. W3Schools Online Web Tutorials. https://www.w3schools.com/nodejs/nodejs_webassembly.asp
