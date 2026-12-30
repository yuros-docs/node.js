---
date: 2026-12-28T20:38:00+07:00
title: "TypeScript"
group: "Node.js"
sorts: 38
terms: "runtimes"
owner: Alisa Andini Berliana Fitri
description: "Using TypeScript with Node.js"
---

## General
**1. Apa itu TypeScript?**

- TypeScript adalah *superset* dari JavaScript yang menambahkan fitur **static typing** opsional.
- Membantu mendeteksi error lebih awal.
- Membuat kode lebih aman dan mudah dipelihara.

**2. Using TypeScript with Node.js**

Instal TypeScript dan definisi tipe Node.js:

```bash
npm install -g typescript
npm install --save-dev @types/node
```

Kode ditulis dalam file `.ts`, kemudian dikompilasi menjadi JavaScript.

**3. Setting Up a TypeScript Project**

Langkah membuat proyek:

```bash
npm init -y
npm install --save-dev typescript @types/node
npx tsc --init
```

- `npm init -y`: Membuat `package.json`.
- `npm install`: Menginstal TypeScript dan definisi tipe Node.js.
- `npx tsc --init`: Membuat file konfigurasi `tsconfig.json`.

**4. TypeScript Basics**

**Basic Types**

- `boolean`: Nilai benar atau salah.
- `number`: Angka.
- `string`: Teks.
- `number[]`: Array berisi angka.
- `Array<string>`: Array berisi string.
- `tuple`: Array dengan tipe dan urutan tertentu.
- `enum`: Kumpulan nilai konstan.

```typescript
let isDone: boolean = false;
let count: number = 10;
let name: string = 'TypeScript';

let numbers: number[] = [1, 2, 3];
let user: [string, number] = ['Alice', 25];
```

**5. Interfaces and Types**

**Interface**

Menentukan struktur atau bentuk objek.

```typescript
interface User {
  id: number;
  name: string;
  email?: string;
}
```

**Type Alias**

Memberikan nama untuk suatu tipe data.

```typescript
type Point = {
  x: number;
  y: number;
};
```

\- Tanda `?` menunjukkan properti opsional.

**6. TypeScript with Node.js**

**Membuat Server HTTP Sederhana**

Menggunakan modul `http` untuk membuat server.

```typescript
import http from 'http';

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello, TypeScript!');
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
```

**Menggunakan TypeScript dengan Express**

Instal paket:

```bash
npm install express
npm install --save-dev @types/express
```

Express dapat digunakan untuk membuat aplikasi dan mengelola *route* seperti `GET` dan `POST`.

**7. TypeScript Configuration**

File konfigurasi: `tsconfig.json`

- `target`: Menentukan versi ECMAScript.
- `module`: Menentukan sistem modul.
- `strict`: Mengaktifkan pemeriksaan tipe yang ketat.
- `outDir`: Menentukan direktori hasil kompilasi.
- `rootDir`: Menentukan direktori akar file masukan.

**8. Mengapa Menggunakan TypeScript dengan Node.js?**

**Manfaat TypeScript:**

- **Keamanan Tipe:** Mendeteksi kesalahan saat kompilasi.
- **Dukungan IDE:** Mendukung *autocomplete* dan navigasi kode.
- **Kode yang Mendokumentasikan Diri:** Tipe menjadi dokumentasi kode.
- **Refactoring:** Mempermudah perubahan kode.
- **Penerapan Bertahap:** Tipe dapat ditambahkan secara bertahap ke JavaScript.

**Kapan Menggunakan TypeScript:**

- Proyek dengan basis kode besar.
- API yang membutuhkan keamanan tipe.
- Proyek jangka panjang.
- Struktur data yang kompleks.
  
## Attribute
---

## Example

### code snipet 1

Tipe dasar

```typescript
let nama: string = 'Andi';
let umur: number = 16;
let aktif: boolean = true;
console.log(nama, umur, aktif); // Andi 16 true
```

### code snipet 2

*Array* bertipe

```typescript
let nilai: number[] = [80, 90];
nilai.push(100);
console.log(nilai); // [ 80, 90, 100 ]
```

### code snipet 3

*Function* dengan tipe

```typescript
function tambah(a: number, b: number): number {
  return a + b;
}

console.log(tambah(3, 4)); // 7
```

### code snipet 4

*Interface* (tanda `?` berarti properti boleh tidak diisi)

```typescript
interface Siswa {
  id: number;
  nama: string;
  email?: string;
}

const siswa: Siswa = { id: 1, nama: 'Sari' };
console.log(siswa.nama); // Sari
```

### code snipet 5

Server HTTP sederhana. Setelah dijalankan, buka `http://localhost:3000`. Untuk pemeriksaan tipe, instal `@types/node`.

```typescript
import http from 'http';

const server = http.createServer((req, res) => {
  res.end('Halo, TypeScript!');
});

server.listen(3000, () => {
  console.log('Server berjalan di port 3000');
});
```

## Security and Privacy
---

## Technical Summary

Perintah untuk menyiapkan proyek:

```bash
npm init -y
npm install --save-dev typescript @types/node
npx tsc --init
```

## Spesifications
---

## Compability

| Komponen | Kompatibilitas | Kegunaan |
| --- | --- | --- |
| JavaScript | TypeScript adalah *superset* JavaScript | Dapat diterapkan secara bertahap |
| Node.js | Kode `.ts` dikompilasi menjadi JavaScript | Menjalankan hasil kompilasi |
| Express | Didukung melalui paket tipe `@types/express` | Membuat aplikasi web dengan pengecekan tipe |

## Reference
W3Schools. (n.d.). Node.Js TypeScript. W3Schools. Retrieved December 29, 2026, from https://www.w3schools.com/nodejs/nodejs_typescript.asp
