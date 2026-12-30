---
date: 2026-12-28 00:51:00 +0700
title: Node.js RasPi GPIO Introduction
group: Node.js
sorts: 32
terms: Programming
owner: Tazkiya Laila Ramadhani
description: Penjelasan Node.js RasPi GPIO Introduction
---

## General
GPIO adalah pin menghubungkan Raspberry Pi ke LED, tombol, atau sensor.

## Attribute
- new Gpio(pin, arah): menyiapkan pin
- readSync(): membaca
- writeSync(): menulis
- unexport(): melepas pin
  
## Example
### Code Snippet 1
```javascript
const Gpio = require('onoff').Gpio;
const led = new Gpio(4, 'out');
led.writeSync(1);
```

### Code Snippet 2
```javascript
const Gpio = require('onoff').Gpio;
const led = new Gpio(4, 'out');
led.writeSync(0);
```
### Code Snippet 3
```javascript
const Gpio = require('onoff').Gpio;
const led = new Gpio(4, 'out');
console.log(led.readSync());
```
### Code Snippet 4
```javascript
const Gpio = require('onoff').Gpio;
const tombol = new Gpio(17, 'in');
console.log(tombol.readSync());
```
### Code Snippet 5
```javascript
const Gpio = require('onoff').Gpio;
const led = new Gpio(4, 'out');
led.unexport();
```

## Security and Privacy
Ganti password bawaan, rutin update, batasi SSH, dan jangan beri 5V ke pin GPIO.

## Technical Summary
Modul onoff mengatur GPIO dari Node.js pada kernel baru, nomor GPIO di onoff bisa bergeser (GPIO 4 bisa jadi 516). Cek dengan cat /sys/kernel/debug/gpio.

## Specifications
Modul onoff (npm install onoff)

## Compatibility
| Teknologi | Status |
| --- | --- |
| Raspberry Pi OS | Didukung |
| Windows/macOS | Tidak ada pin GPIO |

## Reference
https://www.w3schools.com/nodejs/nodejs_raspberrypi_gpio_intro.asp
