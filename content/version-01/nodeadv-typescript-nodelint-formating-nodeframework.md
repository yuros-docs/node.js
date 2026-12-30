---
date: 2026-12-26T11:00:00+07:00
title: "Node Adv. TypeScript, Node Lint & Formatting, Node Frameworks"
group: "NODE.JS"
sorts: 39, 40, 41
terms: "framework"
owner: puja rahma andini
description: "Dokumentasi fitur dan pola TypeScript tingkat lanjut untuk aplikasi Node.js, mencakup sistem tipe, generik, dekorator, utility types, dan EventEmitter yang aman tipe"
---

## General
Node Adv. TypeScript: membahas fitur dan pola TypeScript tingkat lanjut yang secara khusus berguna untuk aplikasi Node.js. beberapa fitur utamanya diantaranya Union and Intersection Types, Type Guards, Advanced Generics, Mapped and Conditional Types, Type Inference and Type Guards. berikut pola TypeScript Tingkat Lanjut untuk Node.js. Advanced Decorators, Advanced Utility Types, Type-Safe Event Emitters.

Node Lint & Formatting: pemeriksaan dan pemformatan Node.js
ESLint adalah alat linting JavaScript/TypeScript paling populer yang membantu mengidentifikasi dan melaporkan pola yang ditemukan dalam kode, ESLint juga menawarkan fitur-fitur canggih untuk menjaga kualitas kode.
Prettier: pemformat kode yang memiliki aturan baku yang menerapkan gaya konsisten dengan menganalisis kode Anda dan mencetaknya kembali dengan aturannya sendiri.

Node Frameworks:Framework Node.js menyediakan struktur, organisasi, dan utilitas umum untuk membangun aplikasi web, API. jenis-jenis Framework Node.js:
Full-Stack: mencakup front-end, back-end, dan ORM (contoh: Meteor, Sails.js, AdonisJS).
Minimalis/Mikro: ringan dan fleksibel untuk API sederhana (contoh: Express.js, Koa.js, Fastify).
REST API: fokus pada API siap produksi dengan validasi/arsitektur kuat (contoh: NestJS, LoopBack, Restify).
Real-Time: dioptimalkan untuk WebSocket dan *event* langsung (contoh: Socket.io, FeathersJS).

## Attribute
Dokumentasi ini berada pada tingkat menengah hingga lanjut dengan fokus pada praktik pengembangan backend modern di ekosistem Node.js. Cakupan materinya menyatukan penerapan sistem tipe TypeScript, otomatisasi standar kualitas kode, serta pemetaan arsitektur *framework* populer melalui 5 contoh kode dan konfigurasi representatif.
## Example

### contoh 1 TypeScript jenis Union and Intersection Types
```// Union type
function formatId(id: string | number) {
  return `ID: ${id}`;
}
// Intersection type
type User = { name: string } & { id: number };
```
###  contoh 2 Type Guards
```type Fish = { swim: () => void };
type Bird = { fly: () => void };

function isFish(pet: Fish | Bird): pet is Fish {
  return 'swim' in pet;
}
```
###  Contoh 3: Node Lint & Formatting ESLint
```Lint all JavaScript/TypeScript files
npx eslint .
Fix auto-fixable issues
npx eslint --fix .
Lint specific file
npx eslint src/index.js
```
###  Contoh 4: Node Lint & Formatting prettierrc
```{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100,
  "bracketSpacing": true,
  "arrowParens": "avoid"
}
```
###  Contoh 5: Node Frameworks Express.js
```const express = require('express');
const app = express();
const port = 8080;
app.get('/', (req, res) => {
  res.send('Hello World from Express.js!');
});
app.listen(port, () => {
  console.log(`Express server running at http://localhost:${port}`);
});
```

## Security and Privacy
Pada lingkungan produksi, tetap lakukan validasi data saat runtime (karena tipe TypeScript hilang setelah kompilasi), kunci versi dependensi plugin ESLint serta pre-commit hook untuk mencegah risiko supply-chain attack, dan tambahkan middleware keamanan pada framework minimalis seperti Express.js.

## Technical Summary
Pada lingkungan produksi, tetap lakukan validasi data saat runtime (karena tipe TypeScript hilang setelah kompilasi), kunci versi dependensi plugin ESLint serta pre-commit hook untuk mencegah risiko supply-chain attack, dan tambahkan middleware keamanan pada framework minimalis seperti Express.js.

## Spesifications
Dokumentasi ini mengacu pada ekosistem Node.js dengan dukungan TypeScript (`events, `fetch`), berkas konfigurasi standar proyek (`.eslintrc.json`, `.prettierrc`, `.editorconfig`, dan `package.json`), serta pola server HTTP menggunakan CommonJS (`require`) maupun ES Modules (`import`) pada \*port\* lokal `8080`.

## Compability

| Lingkungan / Versi | Status Kompatibilitas | Catatan |
| :--- | :--- | :--- |
| Node.js 18 / 20 / 22 (LTS) | Didukung penuh | API dasar berjalan konsisten di rilis LTS |
| CommonJS (`require`) | Didukung penuh | Cocok untuk skrip bawaan tanpa *bundler* |
| ES Modules (`import`) | Perlu penyesuaian | Gunakan ekstensi `.mjs` atau `"type": "module"` di `package.json` |

## Reference
W3Schools. (n.d.). Node.js Advanced TypeScript. W3Schools.

W3Schools. (n.d.). Node.js Linting and Formatting. W3Schools.

W3Schools. (n.d.). Node.js Frameworks. W3Schools.
