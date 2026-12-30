---
date: 2026-12-28T20:38:00+07:00
title: "ES6+ Features"
group: "Node.js"
sorts: 36
terms: "runtimes"
owner: Alisa Andini Berliana Fitri
description: "Modern JavaScript features (ES6 and later) supported by Node.js"
---

## General

**1. Apa itu ES6+?**

- ES6 (ECMAScript 2015) dan versi setelahnya menghadirkan fitur JavaScript modern.
- Membuat kode lebih ringkas, mudah dibaca, dan mudah dipelihara.
- Didukung oleh versi modern Node.js.

**2. `let` dan `const`**

- `let`: Variabel yang nilainya dapat diubah.
- `const`: Variabel yang tidak dapat di-*reassign*.
- Keduanya memiliki *block scope*.

```javascript
let score = 10;
score = 20;

const MAX_USERS = 100;
```

**3. Arrow Functions**

- Sintaks fungsi yang lebih singkat.
- Bisa menggunakan *implicit return* untuk ekspresi satu baris.
- `this` mengikuti konteks di sekitarnya.

```javascript
const double = num => num * 2;
const sayHello = () => 'Hello!';
```

**Tidak digunakan untuk:**

- Method objek yang membutuhkan `this` milik objek.
- Fungsi konstruktor.
- Event handler yang membutuhkan `this` dari elemen.

**4. Template Literals**

- Menggunakan backticks (`` ` ``).
- Interpolasi variabel menggunakan `${expression}`.
- Mendukung string multi-baris.

```javascript
const name = 'Alice';
console.log(`Hello, ${name}!`);
```

**5. Destructuring**

Mengambil nilai dari array atau properti objek ke dalam variabel.

**Object Destructuring**

```javascript
const user = { name: 'Alice', age: 30 };
const { name, age } = user;
```

**Array Destructuring**

```javascript
const colors = ['red', 'green', 'blue'];
const [first, second, third] = colors;
```

**6. Spread dan Rest Operators**

Keduanya menggunakan tanda `...`.

- **Spread**: Memperluas elemen array, objek, atau string.
- **Rest**: Menggabungkan beberapa elemen menjadi satu array atau objek.

```javascript
// Spread
const numbers = [1, 2, 3];
const combined = [...numbers, 4, 5];

// Rest
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}
```

**7. Default Parameters**

Memberikan nilai default pada parameter fungsi jika argumen tidak diberikan atau bernilai `undefined`.

```javascript
function greet(name = 'Guest') {
  return `Hello, ${name}!`;
}
```

**8. Classes**

Sintaks untuk membuat objek dan menerapkan pewarisan (*inheritance*).

- `constructor`: Membuat dan menginisialisasi objek.
- `extends`: Menerapkan pewarisan dari class lain.
- `static`: Method milik class.
- `get` dan `set`: Mengatur akses properti.
- `#`: Menandai private field.

```javascript
class Person {
  constructor(name) {
    this.name = name;
  }

  greet() {
    return `Hello, I'm ${this.name}!`;
  }
}

const person = new Person('Alice');
```

**9. Promises dan Async/Await**

**Promises**

Menangani operasi asinkron.

Status Promise:

- `Pending`: Proses belum selesai.
- `Fulfilled`: Proses berhasil.
- `Rejected`: Proses gagal.

Method:

- `.then()`: Menangani hasil berhasil.
- `.catch()`: Menangani error.
- `.finally()`: Dijalankan setelah proses selesai.

**Async/Await**

- `async`: Menandai fungsi asinkron.
- `await`: Menunggu Promise selesai.
- `try/catch`: Menangani error.

```javascript
async function getUserData() {
  try {
    const user = await fetchUser(1);
    console.log(user);
  } catch (error) {
    console.error(error);
  }
}
```

**10. ES Modules**

Sistem untuk membagi dan menggunakan kode dari file lain.

- `export`: Mengekspor fungsi, variabel, atau class.
- `import`: Mengimpor kode dari file lain.
- Mendukung *default export*, *named export*, dan alias.

```javascript
// math.js
export function add(a, b) {
  return a + b;
}

// app.js
import { add } from './math.js';
```

Penggunaan di Node.js:

- Menggunakan ekstensi `.mjs`.
- Menambahkan `"type": "module"` pada `package.json`.

**11. Enhanced Object Literals**

Menyederhanakan penulisan properti dan method objek.

```javascript
const name = 'Alice';
const age = 30;

const person = { name, age };
```

**12. Optional Chaining (**`?.`**)**

Mengakses properti objek bersarang tanpa error ketika nilai di dalam rantai bernilai `null` atau `undefined`.

```javascript
const city = user?.address?.city;
```

**13. Nullish Coalescing (**`??`**)**

Memberikan nilai default jika nilai sebelumnya `null` atau `undefined`.

```javascript
const tax = null;
const result = tax ?? 0.1;
```

**14. Modern Asynchronous Patterns**

- **Sequential Execution**: Operasi dijalankan satu per satu dan menunggu operasi sebelumnya selesai.
- **Parallel Execution**: Beberapa operasi independen dijalankan secara bersamaan.

```javascript
// Sequential
const data1 = await fetchData(1);
const data2 = await fetchData(2);

// Parallel
const results = await Promise.all([
  fetchData(1),
  fetchData(2),
  fetchData(3)
]);
```

**Penggunaan:**

- Sekuensial: Jika operasi bergantung pada hasil sebelumnya.
- Paralel: Jika operasi tidak saling bergantung.

## Attribute
---

## Example

### code snipet 1

`let` dan `const`

```javascript
let skor = 70;
skor = 90; // let boleh diubah
const NAMA = 'Andi'; // const tidak boleh diubah
console.log(NAMA, skor); // Andi 90
```

### code snipet 2

*Arrow function*

```javascript
const kali = (a, b) => a * b;
console.log(kali(4, 5)); // 20
```

### code snipet 3

*Template literal* dan parameter *default*

```javascript
const sapa = (nama = 'Tamu') => `Halo, ${nama}!`;
console.log(sapa()); // Halo, Tamu!
console.log(sapa('Budi')); // Halo, Budi!
```

### code snipet 4

*Destructuring* dan *spread*

```javascript
const siswa = { nama: 'Sari', umur: 16 };
const { nama, umur } = siswa;
console.log(nama, umur); // Sari 16

const angka = [1, 2];
console.log([...angka, 3]); // [ 1, 2, 3 ]
```

### code snipet 5

`async`/`await`

```javascript
const ambilData = () => Promise.resolve('Data diterima');

async function tampilkan() {
  const hasil = await ambilData();
  console.log(hasil); // Data diterima
}

tampilkan();
```

## Security and Privacy
---

## Technical Summary
---

## Spesifications
---

## Compability

| Fitur | Kompatibilitas | Keterangan |
| --- | --- | --- |
| Fitur ES6+ | Node.js 10+ | Didukung dengan baik oleh versi modern |
| ES2020 ke atas | Versi Node.js yang lebih baru | Dukungan bergantung pada fitur dan versi |
| `async` / `await` | Node.js 7.6+ | Diperkenalkan pada ES2017 |
| *Private field* | Node.js 12+ | Bagian dari standar ES2022 |
| ES Modules | Ekstensi `.mjs` atau `"type": "module"` | Versi lama memerlukan `--experimental-modules` |
| CommonJS | Semua versi Node.js | Dapat berdampingan dengan ES Modules dalam satu proyek |
  
## Reference
W3Schools.Com . (2020). W3schools.Com. https://www.w3schools.com/nodejs/nodejs_es6.asp
