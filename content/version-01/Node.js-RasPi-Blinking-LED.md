---
date: 2026-12-27 01:17:00 +0700
title: Node.js RasPi Blinking LED
group: Node.js
sorts: 32
terms: Programming
owner: Tazkiya Laila Ramadhani
description: Penjelasan Node.js RasPi Blinking LED
---

## General
Latihan membuat LED berkedip, GPIO 4 ke resistor, lalu kaki panjang LED, kaki pendek ke GND.

## Attribute
- seInterval(): mengulang
- writeSync(): menyalakan/mematikan
- clearInterval(): berhenti
  
## Example
### Code Snippet 1
```javascript
const Gpio = require('onoff'),Gpio;
const led = new Gpio(4, 'out');
led.writeSync(1);
```

### Code Snippet 2
```javascript
const Gpio = require('onoff'),Gpio;
const led = new Gpio(4, 'out');
seInterval(() => {
  led.writeSync(led.readSync() ^ 1);
}, 500);
```

### Code Snippet 3
```javascript
const Gpio = require('onoff'),Gpio;
const led = new Gpio(4, 'out');
seInterval(() => led.writeSync(led.readSync() ^ 1), 100);
```

### Code Snippet 4
```javascript
const Gpio = require('onoff').Gpio;
const led = new Gpio(4, 'out');
const t = setInterval(() => led.writeSync(led.readSync() ^ 1), 250);
setTimeout(() => {
  clearInterval(t);
  led.writeSync(0);
  led.unexport();
}, 5000);
```

### Code Snippet 5
```javascript
const Gpio = require('onoff').Gpio;
const led = new Gpio(4, 'out');
process.on('SIGINT', () => {
  led.writeSync(0);
  led.unexport();
  process.exit();
});
```

## Security and Privacy
Ganti password bawaan, rutin update, batasi SSH, dan jangan beri 5V ke pin GPIO.

## Technical Summary
LED dinyalakan dan dimatikan bergantian. Pada kernel baru, nomor GPIO di onoff bisa bergeser (GPIO 4 bisa jadi 516). Cek dengan cat/sys/kernel/debug/gpio.

## Specifications
LED, resistor 220-330 ohm, breadboard, kabel jumper.

## Compatibility
| Teknologi | Status |
| --- | --- |
| Raspberry Pi OS | Didukung |
| Windows/macOS | Tidak ada pin GPIO |

## Reference
https://www.w3schools.com/nodejs/nodejs_raspberrypi_blinking_led.asp
