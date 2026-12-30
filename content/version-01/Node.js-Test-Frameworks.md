---
date: 2026-12-24T09:00:00+07:00
title: "Node.js Test Frameworks"
group: "Node.js"
sorts: 3
terms: "runtime"
owner: Salsabila Lutfiyah Azizah (1251170094-3C)
description: "Transliterasi dan 5 contoh rangka kerja pengujian Node.js seperti Jest"
---

## General
Framework testing menyediakan struktur test, assertion, mock, dan laporan. Kerangka kerja populer seperti Jest, Mocha, Chai, dan Jasmine mempermudah penulisan, pengelompokan, dan pelaporan tes.

## Attribute
- `test()` / `expect()`
- `toBe()` / `toEqual()`
- `beforeEach()`
- `jest.fn()` / `toHaveBeenCalledWith()`
- `npx jest --coverage`

## Example
###  code snipet 1
Jest, file jumlah.test.js(npx jest)
```
test('penjumlahan', () => {
  expect(1 + 2).toBe(3);
 });
```
###  code snipet 2
Menggunakan matcher objek (toEqual di Jest)
```
test('data user cocok', () => {
  expect({ nama: 'Budi' }).toEqual({ nama: 'Budi' });
 });
```
###  code snipet 3
Menggunakan hook beforeEach
```
let data;
beforeEach(() => { data = [1, 2, 3]; });
test('panjang array', () => { expect(data.length).toBe(3); });
```
###  code snipet 4
Mocking fungsi dengan jest.fn()
```
const mockCb = jest.fn(x => x * 2);
mockCb(5);
expect(mockCb).toHaveBeenCalledWith(5);
```
###  code snipet 5
Menjalankan perintah tes dari terminal
```
npx jest --coverage
```
## Security and Privacy
Pastikan laporan liputan (coverage) dan snapshot ujian tidak menyimpan rahsia persekitaran atau dump respons API yang mengandungi data sensitif.

## Technical Summary
Rangka kerja seperti Jest menyatukan runner, matcher, hook kitaran hayat, dan mocking dalam satu ekosistem CLI.

## Spesifications
- Ekosistem: Node.js Test Frameworks
- Contoh: Jest, Mocha, Chai, Jasmine

## Compability
| Rangka Kerja | Unit Test | Mocking Bawaan | Laporan Coverage |
| :--- | :--- | :--- | :--- |
| Jest | Disokong | `jest.fn()` | Terbina dalam (`--coverage`) |
| Mocha + Chai | Disokong | Perlu pustaka (cth. Sinon) | Perlu alat (cth. nyc/c8) |
| Jasmine | Disokong | `spyOn()` | Bergantung pada *runner*/plugin |

## Reference
Node.js Testing Frameworks. (t.t.). W3Schools. Diambil 26 Desember 2026, dari https://www.w3schools.com/nodejs/nodejs_testing_frameworks.asp
