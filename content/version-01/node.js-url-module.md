---
date: 2026-12-27 18:09:00 +0700
title: node.js-url-module
group: node.js
sorts: 26
terms: programming
owner: Anggita Nur Azzahra
description: Dokumentasi node js modul url untuk membaca dan menyusun alamat web
---
 
## General
 
URL module dipakai buat memecah alamat web jadi bagian-bagian, menyusun URL, dan mengolah *query string*. Modul bawaan Node.js, jadi tidak perlu di-install. Untuk kode baru pakai class `URL`, karena `url.parse()` adalah cara lama yang sudah tidak disarankan.
 
Contohnya di `https://toko.com:8080/buku?judul=java#ulasan`, ada protokol `https:`, host `toko.com:8080`, path `/buku`, query `?judul=java`, dan hash `#ulasan`.
 
Ada dua cara pakainya, yaitu class `URL` yang modern dan `url.parse()` yang lama. Setelah URL dipecah, tiap bagiannya bisa diambil sebagai properti. Parameter di *query string* bisa dibaca, ditambah, dan dihapus lewat `URLSearchParams`. Modul ini juga bisa dipakai di server file untuk menentukan file mana yang diminta.
 
## Attribute
 
| Properti | Isi |
|---|---|
| `href` | URL lengkap |
| `protocol` | Misalnya `https:` |
| `host`, `hostname`, `port` | Nama domain dan port |
| `pathname` | Bagian path |
| `search`, `searchParams` | Query string dan isinya |
| `hash` | Bagian setelah `#` |
 
## Example
 
### Code snippet 1
 
Memecah URL.
 
```javascript
const myURL = new URL('https://example.org:8080/p/a/t/h?query=string#hash');
 
console.log(myURL.hostname); // example.org
console.log(myURL.host);     // example.org:8080
console.log(myURL.pathname); // /p/a/t/h
console.log(myURL.hash);     // #hash
```
 
### Code snippet 2
 
Mengambil isi query string.
 
```javascript
const myURL = new URL('http://localhost:8080/default.htm?year=2017&month=february');
 
console.log(myURL.searchParams.get('month')); // february
console.log(myURL.searchParams.has('year'));  // true
```
 
### Code snippet 3
 
Menambah dan menghapus parameter.
 
```javascript
const params = new URLSearchParams('name=Kai&age=30');
params.append('city', 'Stavanger');
params.delete('age');
console.log(params.toString()); // name=Kai&city=Stavanger
```
 
### Code snippet 4
 
Mengecek apakah URL valid dan pakai HTTP atau HTTPS.
 
```javascript
function isValidHttpUrl(text) {
  try {
    const url = new URL(text);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (err) {
    return false;
  }
}
 
console.log(isValidHttpUrl('https://example.com')); // true
console.log(isValidHttpUrl('ftp://example.com'));   // false
```
 
### Code snippet 5
 
Menyusun URL dengan aman.
 
```javascript
const nama = encodeURIComponent('john doe');
const url = new URL(`/users/${nama}`, 'https://example.com');
console.log(url.href); // https://example.com/users/john%20doe
```
 
## Security and Privacy
 
URL dari user harus divalidasi. Jangan taruh password atau token di query string, karena bisa tercatat di riwayat atau log. Hati-hati juga kalau membuka file berdasarkan `pathname`.
 
## Technical Summary
 
`new URL()` akan error kalau alamatnya tidak valid. `host` sudah termasuk port, sedangkan `hostname` tidak.
 
## Specifications
 
Class `URL` mengikuti WHATWG URL Standard.
 
## Compatibility
 
| Sistem operasi | Mendukung | Catatan |
|---|---|---|
| Windows | Ya | Perilaku sama |
| Linux | Ya | Perilaku sama |
| macOS | Ya | Perilaku sama |
 
## Reference
 
- OpenJS Foundation. (n.d.). *URL*. Node.js. https://nodejs.org/api/url.html
- W3Schools. (n.d.). *Node.js URL module*. https://www.w3schools.com/nodejs/nodejs_url.asp
 
