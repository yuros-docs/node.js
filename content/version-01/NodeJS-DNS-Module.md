---
date: 2026-12-28T12:40:00+07:00
title: "DNS MODULE"
group: "NODE.JS"
sorts: 32
terms: "programing, NODE.JS, DNS module"
owner: Habil Aditya Darmawan
description: "Dokumentasi mengenai NODE.JS DNS module"
---

## General
DNS (Domain Name System) menerjemahkan nama domain menjadi alamat IP. Modul `dns` menyediakan API berbasis callback dan Promise (`dns.promises`).
 
- `dns.lookup()` memakai fasilitas sistem operasi, termasuk konfigurasi lokal seperti file hosts.
- `dns.resolve*()` mengirim query langsung ke server DNS.
- `dns.reverse()` mencari nama host berdasarkan alamat IP.
 
Karena cara kerjanya berbeda, hasil `dns.lookup()` dan `dns.resolve*()` tidak selalu sama. Server DNS tertentu juga dapat dipilih dengan membuat objek `Resolver`.

## Attribute

| Modul | Method | Fungsi |
|----|----|----|
| DNS | `lookup()` | Mencari alamat IP melalui sistem operasi. |
| DNS | `resolve4()` / `resolve6()` | Mengambil record A (IPv4) atau AAAA (IPv6). |
| DNS | `resolveMx()` | Mengambil record server email. |
| DNS | `resolveTxt()` | Mengambil record teks. |
| DNS | `reverse()` | Mencari nama host dari alamat IP. |

Kode error DNS yang umumadalah `ENOTFOUND` (domain tidak ditemukan), `ENODATA` (tidak ada data untuk jenis record yang diminta), `ETIMEDOUT` (waktu habis), dan `ESERVFAIL` (server DNS gagal memproses).

## Example

### Contoh 1: Mencari alamat IP dan server email sebuah domain

```
const dns = require('dns').promises;
 
async function cekDomain(domain) {
  try {
    const { address, family } = await dns.lookup(domain);
    console.log(`IP: ${address} (IPv${family})`);
 
    const mx = await dns.resolveMx(domain);
    console.log(mx);
  } catch (err) {
    console.error('Gagal:', err.code);
  }
}
 
cekDomain('google.com');
```

### Contoh 2: Lookup dengan callback

```
const dns = require('dns');

dns.lookup('example.com', (err, address, family) => {
  if (err) return console.error('Gagal:', err.code);
  console.log(`IP: ${address} (IPv${family})`);
});
```

### Contoh 3: Mengambil record IPv4 lalu reverse lookup

```
const dns = require('dns').promises;

async function main() {
  try {
    const [ip] = await dns.resolve4('google.com');
    console.log('IPv4:', ip);
    console.log('Host:', await dns.reverse(ip));
  } catch (err) {
    console.error('Gagal:', err.code);
  }
}

main();
```

### Contoh 4: Memakai server DNS tertentu dengan `Resolver`

```
const { Resolver } = require('dns').promises;

const resolver = new Resolver();
resolver.setServers(['8.8.8.8', '1.1.1.1']);

resolver.resolve4('example.com')
  .then(console.log)
  .catch((err) => console.error('Gagal:', err.code));
```

### Contoh 5: Beberapa lookup secara paralel

```
const dns = require('dns').promises;

const domains = ['google.com', 'github.com'];

Promise.all(domains.map((d) => dns.lookup(d)))
  .then((hasil) => hasil.forEach((h, i) => console.log(domains[i], h.address)))
  .catch((err) => console.error('Gagal:', err.code));
```

## Security and Privacy
Nama domain yang dicari dapat terlihat oleh penyedia server DNS, termasuk server publik yang dipilih lewat `Resolver`. Hasil DNS juga tidak sebaiknya dijadikan satu-satunya dasar kepercayaan karena dapat dipalsukan.

## Technical Summary
Gunakan `lookup()` jika hasilnya perlu mengikuti konfigurasi sistem, dan `resolve*()` jika membutuhkan record tertentu. Hasil pencarian dapat disimpan dalam cache, tetapi perlu diberi masa berlaku.

## Specifications
Tidak ada spesifikasi khusus yang diberikan oleh sumber dokumentasi

## Compatibility

| Teknologi | Kompatibilitas | Keterangan |
|----|----|----|
| CommonJS | Didukung | Modul dipanggil dengan `require()`. |
| ES Modules | Didukung | Modul dipanggil dengan `import`. |
| TypeScript | Didukung | Memerlukan tipe dari paket `@types/node`. |
| Express.js | Didukung | Dapat digunakan di dalam route maupun middleware. |
| Peramban | Tidak didukung | Modul `dns` tidak tersedia di peramban. |

## Reference

- W3Schools. (n.d.). *Node.js DNS module*. https://www.w3schools.com/nodejs/nodejs_dns.asp
