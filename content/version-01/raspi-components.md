---
date: 2026-12-28T09:00:00+07:00
title: "raspi components"
group: "node.js"
sorts: 106
terms: "runtime"
owner: Laras Kinanthi Annanto
description: "komponen elektronik untuk raspberry pi"
---

## General
Components adalah bagian-bagian dari sesuatu yang lebih besar. Di bab ini dijelaskan komponen yang dipakai dalam tutorial.

#### Raspberry Pi dan Pin GPIO yang sama di posisi yang sama. Pin GPIO ada dua baris di sisi kanan board, bentuknya pin logamkecil.
- **Input pin**, saklar yang dinyalakan atau dimatikan dari luar
- **Output pin**, saklar yang dinyalakan atau dimatikanole Raspberry Pi, misalnya untuk LED.

Raspberry Pi punya 26 pin GPIO, sisanya pin power, ground, atau lainnya.

Susunan pin Raspberry Pi B+, 2, 3, 4, 5, dan Zero:
| Fungsi | Pin | Pin | Fungsi |
| --- | --- | --- | --- |
| 3v3 | 1 | 2 | 5v |
| GPIO 2 | 3 | 4 | 5V |
| GPIO 3 | 5 | 6 | GND |
| GPIO 4 | 7 | 8 | GPIO 14 |
| GND | 9 | 10 | GPIO 15 |
| GPIO 17 | 11 | 12 | GPIO 18 |
| GPIO 27 | 13 | 14 | GND |
| GPIO 22 | 15 | 16 | GPIO 23 |
| 3V3 | 17 | 18 | GPIO 24 |
| GPIO 10 | 19 | 20 | GND
| GPIO 9 | 21 | 22 | GPIO 25 | 
| GPIO 11 | 23 | 24 | GPIO 8 |
| GND | 25 | 26 | GPIO 7 |
| DNC | 27 | 28 | DNC |
| GPIO 5 | 29 | 30 | GND |
| GPIO 6 | 31 | 32 | GPIO 12 |
| GPIO 13 | 33 | 34 | GND | 
| GPIO 19 | 35 | 36 | GPIO 16 |
| GPIO 26 | 37 | 38 | GPIO 20 |
| GPIO 36 | 37 | 38 | GPIO 20 |
| GND 39 | 40 | GPIO 21 |
`DNC` artinya *Do Not Connect* (jangan disambungkan).

#### Breadboard
Breadboard dipakai untuk membuat rangkaian elektronik percobaan tanpa menyolder. Bentuknya papan plastik berlubanf (tie-points), didalamnya ada strip logam yang menghubungkan lubang - lubang tersebut.
- Di sisi kiri dan kanan ada 2 kolom, semua lubang dalam satu kolom saling terhubung.
- **Power Bus** (merah): biasanya untuk menyambungkan power
- **Ground Bus** (biru): biasanya untuk menyambungkan ground.
- **Baris** (hijau): terhubung per sisi, A-B-C-D-E di kiri dan F-H-G-H-I-J di kanan
- **Trench**: celah di tengah yang memisahkan baris kiri dan kanan, lebarnya pas untuk hanya IC (Integrated Cicuit).

#### Another Components 
- **Through Hole LED**: diode yang memacarkan cahaya saat diberi tegangan. punya pin positif (anode) dan negatif (cathode). Kaki yang lebih panjang menandakan positif.
- **TRGB LED** : dipakai untuk menambpilkan warna ungu (magenta) dari merah dan biru.
- **Push Button**: dipakai untuk menyalakan LED saat ditekan.
- **Resistor**: dipasang pada LED supaya arusnya tidak terlalu besar.
- **Breadboard**: dipakai untuk merangkai LED dan resistor tanpa solder.

## Attribute
- Breadboard
- Through Hole LED
- RGB LED
- Push Button
- Resistor

## Example
### code snipet 1
LED sebagai output
```js
let LED = new RIO(4, 'output', { unsupportedPin: true });
```
###  code snipet 2
menyalakan LED
```js
LED.writed(1);
```
###  code snipet 3
mematikan LED
```js
LED.write(0);
```
###  code snipet 4
push button sebagai input
```js
let pushButton = new RIO(17, 'input');
```
###  code snipet 5
membaca push button
```js
console.log(pushButton.read());
```
## Security and Privacy
matikan Raspberry Pi sebelum merakit rangkaian, dan pakai resistor pada LED supaya komponen tidak rusak.

## Technical Summary
pin GPIO menghubungkan raspberry pi dengan komponen elektronik. LED dipakai sebagai output, sedangkan push button dipakai sebagai input. resistor membatasi arus, dan breadboard memudahkan perakitan tanpa solder.

## Spesifications
Header GPIO pada model yang dibahas memiliki 40 pin yang tersusun dalam dua baris. sebanyak 26 pin dipakai sebagai gpio umum, sisanya untuk power, ground, dan fungsi khusus. Pin GPIO bekerja pada tegangan 3,3V dan tidak tahan terhadap input 5V.

## Compability
| Komponen | Dukungan |
| --- | --- |
Perangkat dengan header 40 pin | raspberry pi b+ 2, 3, 4, 5, dan zero |
| Tegangan logika GPIO | 3,3V |
| Runtime | Node.js |
| Library | `rpi-io` |

## Reference
- ref 1: W3Schools. (n.d.). *Node.js Raspberry Pi components*. https://www.w3schools.com/nodejs/nodejs_raspberrypi_components.asp


