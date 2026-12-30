---
date: 2026-12-27 00:28:00 +0700
title: Node.js RasPi Get Started
group: Node.js
sorts: 32
terms: programming
owner: Tazkiya Laila Ramadhani
description: Penjelasan Node.js RasPi Get Started
---

## General
Raspberry Pi adalah komputer mini yang bisa menjalankan Node.js.

## Attribute
- Raspberry Pi dan microSD
- Raspberry Pi OS
- Node.js dan npm
  
## Example
### Code Snippet 1
```bash
sudo apt update
sudo apt upgrade
```

### Code Snippet 2
```bash
sudo apt install nodejs npm
```

### Code Snippet 3
```bash
node -v
npm -v
```

### Code Snippet 4
```bash
mkdir proyek && cd proyek
npm init -y
```

### Code Snippet 5
```bash
echo "console.log('Halo')" > app.js
node app.js
```

## Security and Privacy
Ganti password bawaan, rutin update, batasi SSH, dan jangan beri 5V ke pin GPIO.

## Technical Summary
Langkah awal menyiapkan Node.js di Raspberry Pi.

## Specifications
Raspberry Pi, catu daya, microSD.

## Compatibility
| Tekmologi | Status |
| --- | --- |
| Raspberry Pi OS | Didukung |
| Windows/macOS | Tidak ada pin GPIO |

## Reference
https://www.w3schools.com/nodejs/nodejs_raspberrypi.asp
