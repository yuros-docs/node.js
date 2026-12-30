---
date: 2026-12-24T09:00:00+07:00.
title: "Node.js Playwright"
group: "Node.js"
sorts: 77
terms: "programing"
owner: Mutia Irzaini Rahma
description: "Mengenal Playwright untuk mengetes web menggunakan Node.js"
---

## General

Playwright adalah library Node.js untuk mengetes aplikasi web langsung di browser. Jadi browsernya dibuka, diklik, diketik, mirip seperti kita pakai sendiri, lalu dicek hasilnya sesuai atau tidak. Istilahnya end-to-end test. Bedanya dengan unit test, unit test hanya ngecek satu fungsi.

## Attribute

| Nama | Fungsi |
|---|---|
| `test` | membuat satu kasus tes |
| `page` | tab browser baru untuk tiap tes |
| `expect` | mengecek hasil |
| locator | mencari elemen, misalnya `getByRole` |
| `await` | menunggu aksinya selesai, hampir selalu dipakai |

## Example

Pasang dulu:

```bash
npm init playwright@latest
```

Semua contoh di bawah membutuhkan baris ini di paling atas file (misalnya `tests/coba.spec.js`):

```js
import { test, expect } from '@playwright/test';
```

Jalankan menggunakan `npx playwright test`. Jika ingin melihat browsernya, tambahkan `--headed`.

### code snipet 1

Cek judul halaman.

```js
test('cek judul', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
```

### code snipet 2

Klik link, lalu pastikan pindah halaman.

```js
test('buka get started', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(page).toHaveURL(/intro/);
});
```

### code snipet 3

Isi todo list.

```js
test('tambah todo', async ({ page }) => {
  await page.goto('https://www.w3schools.com/playwright/practice/todo.html');
  await page.getByPlaceholder('What needs to be done?').fill('Beli kopi');
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByTestId('todo-count')).toHaveText('1 item left');
});
```

### code snipet 4

Ambil screenshot, untuk bukti.

```js
test('screenshot', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.screenshot({ path: 'beranda.png', fullPage: true });
});
```

### code snipet 5

mengetes API, tidak perlu buka halaman.

```js
test('cek api', async ({ request }) => {
  const res = await request.get('https://jsonplaceholder.typicode.com/posts/1');
  expect(res.ok()).toBeTruthy();
  const data = await res.json();
  expect(data.id).toBe(1);
});
```

## Security and Privacy

- Jangan tulis password atau token langsung di kode tes. Pakai environment variable.
- Screenshot, video, dan trace bisa ikut merekam data pribadi, jadi jangan asal dibagikan.
- File sesi login jangan sampai ke-commit ke Git.
- Tes hanya web milik sendiri atau yang memang sudah diizinkan.

## Technical Summary

Secara default browser jalan tanpa jendela (headless). Config bawaan menjalankan tes di Chromium, Firefox, dan WebKit, jadi satu tes bisa terhitung tiga. Jika ada yang gagal, cek pakai Trace Viewer. `expect` untuk halaman juga otomatis nunggu, jadi jarang perlu kasih delay manual.

## Spesifications

| Item | Keterangan |
|---|---|
| Runtime | Node.js (gunakan versi LTS yang masih didukung) |
| Package | `@playwright/test` |
| Browser | Chromium, Firefox, WebKit |
| Tambah ke proyek lama | `npm install --save-dev @playwright/test` lalu `npx playwright install` |

## Compability

| Teknologi | Bisa? | Catatan |
|---|---|---|
| JavaScript / TypeScript | Ya | bawaan `@playwright/test` |
| Python, Java, .NET | Ya | ada library Playwright masing-masing |
| Windows, macOS, Linux | Ya | cek versi OS yang didukung |
| CI (misalnya GitHub Actions) | Ya | browser perlu dipasang dulu di runner |

## Reference

- Microsoft. (n.d.). *Installation*. Playwright documentation. https://playwright.dev/docs/intro
- Microsoft. (n.d.). *Writing tests*. Playwright documentation. https://playwright.dev/docs/writing-tests
- W3Schools. (n.d.). *Node.js testing with Playwright*. Retrieved December 29, 2026, from https://www.w3schools.com/nodejs/nodejs_playwright.asp
