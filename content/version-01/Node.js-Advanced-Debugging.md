---
date: 2026-12-24T09:00:00+07:00
title: "Node.js Advanced Debugging"
group: "Node.js"
sorts: 1
terms: "runtime"
owner: Salsabila Lutfiyah Azizah (1251170094-3C)
description: "Transliterasi dan 5 contoh teknik debugging lanjutan pada Node.js."
---

## General
console.log() cukup untuk masalah sederhana. Untuk kebocoran memori, performa lambat, atau bug asinkron, gunakan inspector (Chrome DevTools atau VS Code), modul debug, pemantauan memori, profiling CPU, serta analisis stack trace.

## Attribute
- `node --inspect`
- `node --inspect-brk`
- `debugger;`
- `console.trace()`
- `console.time()` / `console.timeEnd()`

## Example
Berikut 5 contoh teknik *debugging* lanjutan Node.js.
###  code snipet 1
Menjalankan file dengan inspector aktif
```
node --inspect app.js
```
###  code snipet 2
Berhenti di baris pertama saat debugging dimulai
```
node --inspect-brk server.js
```
###  code snipet 3
Menyisipkan breakpoint di dalam kode
```
function hitungTotal(harga, qty) {
  debugger;
  return harga * qty;
}
```
###  code snipet 4
Menampilkan stack trace lengkap saat debugging
```
function a() { b(); }
function b() { console.trace('Posisi saat ini'); }
a();
```
###  code snipet 5
Mengukur waktu eksekusi suatu blok kode
```
console.time('proses');
for (let i = 0; i < 1e6; i++) {}
console.timeEnd('proses');
```
## Security and Privacy
Jangan biarkan port `--inspect` terbuka ke rangkaian awam atau aktif dalam persekitaran produksi kerana ia membenarkan akses debugger jarak jauh.

## Technical Summary
Node.js menyediakan protokol inspector terbina dalam dan API konsol diagnostik untuk menjejak call stack, breakpoint, serta masa pelaksanaan blok kod.

## Spesifications
- Runtime: Node.js
- Mod: CLI / Inspector / Console

## Compability
| Ciri / Perintah | Node.js LTS | Chrome DevTools / VS Code | Catatan |
| :--- | :--- | :--- | :--- |
| `--inspect` & `--inspect-brk` | Disokong | Disokong | Sambung melalui protokol V8 Inspector |
| `debugger;` | Disokong | Disokong | Berhenti apabila *debugger* bersambung |
| `console.trace()` & `console.time()` | Disokong | Disokong | Output terus ke konsol |

## Reference
Node.js Advanced Debugging. (t.t.). W3Schools. Diambil 26 Desember 2026, dari https://www.w3schools.com/nodejs/nodejs_debugging_advanced.asp
